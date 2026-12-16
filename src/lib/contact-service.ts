import {
  escapeHtml,
  FIELD_LIMITS,
  sanitizeHeaderValue,
  validateContactPayload,
} from '@/lib/validation';
import type { ContactApiResponse } from '@/types';

export interface D1DatabaseLike {
  prepare: (query: string) => {
    bind: (...values: unknown[]) => {
      run: () => Promise<unknown>;
    };
  };
}

export interface ContactRuntimeEnv {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_DESTINATION_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  DB?: D1DatabaseLike;
}

export interface ContactRequestInput {
  method: string;
  contentType: string | null;
  rawBody: string;
  clientIp: string;
  env: ContactRuntimeEnv;
  fetchImpl?: typeof fetch;
}

export interface ContactRequestOutput {
  status: number;
  headers: Record<string, string>;
  body: ContactApiResponse;
}

// Simple per-isolate rate limiter (5 requests per 10 minutes per IP)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

export function resetRateLimiterForTests(): void {
  rateLimitStore.clear();
}

function isRateLimited(clientIp: string, nowMs = Date.now()): boolean {
  const key = clientIp || 'unknown';
  const timestamps = rateLimitStore.get(key) ?? [];
  const recent = timestamps.filter((ts) => nowMs - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(key, recent);
    return true;
  }
  recent.push(nowMs);
  rateLimitStore.set(key, recent);
  return false;
}

const JSON_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

async function verifyTurnstileToken(
  token: string,
  secretKey: string,
  clientIp: string,
  fetchImpl: typeof fetch,
): Promise<boolean> {
  if (!token) return false;

  const formBody = new URLSearchParams({
    secret: secretKey,
    response: token,
  });
  if (clientIp && clientIp !== 'unknown') {
    formBody.set('remoteip', clientIp);
  }

  const response = await fetchImpl(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formBody.toString(),
    },
  );

  if (!response.ok) {
    return false;
  }

  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

export async function handleContactRequest(
  input: ContactRequestInput,
): Promise<ContactRequestOutput> {
  const fetchImpl = input.fetchImpl ?? fetch;

  if (input.method !== 'POST') {
    return {
      status: 405,
      headers: { ...JSON_HEADERS, Allow: 'POST' },
      body: {
        ok: false,
        message: 'Method not allowed.',
      },
    };
  }

  const contentType = (input.contentType ?? '').toLowerCase();
  if (!contentType.includes('application/json')) {
    return {
      status: 415,
      headers: JSON_HEADERS,
      body: {
        ok: false,
        message: 'Unsupported content type. Expected application/json.',
      },
    };
  }

  const byteLength = new TextEncoder().encode(input.rawBody).length;
  if (byteLength > FIELD_LIMITS.maxRequestBodyBytes) {
    return {
      status: 413,
      headers: JSON_HEADERS,
      body: {
        ok: false,
        message: 'Request payload is too large.',
      },
    };
  }

  if (isRateLimited(input.clientIp)) {
    return {
      status: 429,
      headers: JSON_HEADERS,
      body: {
        ok: false,
        message: 'Too many inquiries submitted recently. Please wait a few minutes and try again.',
      },
    };
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(input.rawBody);
  } catch {
    return {
      status: 400,
      headers: JSON_HEADERS,
      body: {
        ok: false,
        message: 'Malformed request body.',
      },
    };
  }

  const validation = validateContactPayload(parsedBody);
  if (validation.isSpam) {
    return {
      status: 200,
      headers: JSON_HEADERS,
      body: {
        ok: true,
        message: 'Your inquiry has been received.',
      },
    };
  }

  if (!validation.valid || !validation.sanitized) {
    return {
      status: 400,
      headers: JSON_HEADERS,
      body: {
        ok: false,
        message: 'Please correct the highlighted inquiry fields.',
        errors: validation.errors,
      },
    };
  }

  const { sanitized } = validation;

  // Verify Cloudflare Turnstile token if secret key is configured
  if (input.env.TURNSTILE_SECRET_KEY) {
    const turnstileOk = await verifyTurnstileToken(
      sanitized.turnstileToken,
      input.env.TURNSTILE_SECRET_KEY,
      input.clientIp,
      fetchImpl,
    );

    if (!turnstileOk) {
      return {
        status: 400,
        headers: JSON_HEADERS,
        body: {
          ok: false,
          message: 'Spam verification failed. Please retry the check and submit again.',
          errors: { turnstileToken: 'Verification failed.' },
        },
      };
    }
  }

  // Optional Cloudflare D1 lead persistence (isolated from email delivery)
  if (input.env.DB) {
    try {
      await input.env.DB.prepare(
        `INSERT INTO inquiries (name, email, company, service_interest, budget_range, timeline, message, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      )
        .bind(
          sanitized.name,
          sanitized.email,
          sanitized.company || null,
          sanitized.serviceInterest,
          sanitized.budgetRange,
          sanitized.timeline || null,
          sanitized.message,
          new Date().toISOString(),
        )
        .run();
    } catch (error) {
      console.error('[Halden Contact] D1 storage error:', error instanceof Error ? error.name : 'unknown');
    }
  }

  const resendApiKey = input.env.RESEND_API_KEY;
  const destinationEmail = input.env.CONTACT_DESTINATION_EMAIL;
  const fromEmail = input.env.CONTACT_FROM_EMAIL;

  if (!resendApiKey || !destinationEmail || !fromEmail) {
    return {
      status: 503,
      headers: JSON_HEADERS,
      body: {
        ok: false,
        message:
          'Automated email delivery is not configured in this environment yet. Please email haldenstudio.akh@gmail.com directly.',
      },
    };
  }

  const subject = sanitizeHeaderValue(
    `[Halden Studio Inquiry] ${sanitized.serviceInterest} — ${sanitized.name}`,
  );
  const replyTo = sanitizeHeaderValue(sanitized.email);

  const plainText = [
    'New Website Inquiry — Halden Studio',
    '-----------------------------------',
    `Name: ${sanitized.name}`,
    `Email: ${sanitized.email}`,
    `Company: ${sanitized.company || 'Not provided'}`,
    `Service Interest: ${sanitized.serviceInterest}`,
    `Budget Range: ${sanitized.budgetRange}`,
    `Target Timeline: ${sanitized.timeline || 'Not provided'}`,
    '',
    'Project Details:',
    sanitized.message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: system-ui, -apple-system, sans-serif; color: #0f172a; line-height: 1.6; max-width: 640px;">
      <h2 style="margin: 0 0 16px;">New Project Inquiry — Halden Studio</h2>
      <table style="border-collapse: collapse; width: 100%; margin-bottom: 20px;">
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Name</td><td style="padding: 6px 0;">${escapeHtml(sanitized.name)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Email</td><td style="padding: 6px 0;">${escapeHtml(sanitized.email)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Company</td><td style="padding: 6px 0;">${escapeHtml(sanitized.company || 'Not provided')}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Service</td><td style="padding: 6px 0;">${escapeHtml(sanitized.serviceInterest)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Budget</td><td style="padding: 6px 0;">${escapeHtml(sanitized.budgetRange)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Timeline</td><td style="padding: 6px 0;">${escapeHtml(sanitized.timeline || 'Not provided')}</td></tr>
      </table>
      <h3 style="margin: 0 0 8px; font-size: 15px;">Project Details</h3>
      <p style="white-space: pre-wrap; margin: 0; padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">${escapeHtml(sanitized.message)}</p>
    </div>
  `.trim();

  try {
    const resendResponse = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [destinationEmail],
        reply_to: replyTo,
        subject,
        text: plainText,
        html: htmlBody,
      }),
    });

    if (!resendResponse.ok) {
      return {
        status: 502,
        headers: JSON_HEADERS,
        body: {
          ok: false,
          message:
            'We could not deliver your inquiry right now. Please try again shortly or email haldenstudio.akh@gmail.com directly.',
        },
      };
    }

    return {
      status: 200,
      headers: JSON_HEADERS,
      body: {
        ok: true,
        message:
          'Thank you. Your project inquiry has been delivered to Halden Studio. We respond within 1 to 2 business days.',
      },
    };
  } catch {
    return {
      status: 502,
      headers: JSON_HEADERS,
      body: {
        ok: false,
        message:
          'We could not deliver your inquiry right now. Please try again shortly or email haldenstudio.akh@gmail.com directly.',
      },
    };
  }
}
