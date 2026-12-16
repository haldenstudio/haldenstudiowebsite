import assert from 'node:assert/strict';
import { beforeEach, describe, it } from 'node:test';
import {
  handleContactRequest,
  resetRateLimiterForTests,
} from '../src/lib/contact-service';
import {
  escapeHtml,
  isValidEmail,
  sanitizeHeaderValue,
  validateContactPayload,
} from '../src/lib/validation';

describe('Contact validation & sanitization', () => {
  it('accepts a valid contact payload and trims fields', () => {
    const result = validateContactPayload({
      name: '  Alex Lindqvist  ',
      email: 'alex@example.com',
      company: 'Nordic Works',
      serviceInterest: 'Website Development',
      budgetRange: '$2,500 - $5,000',
      timeline: '4 weeks',
      message: 'We need a clean business website with managed Cloudflare hosting.',
      website: '',
    });

    assert.equal(result.valid, true);
    assert.equal(result.isSpam, false);
    assert.equal(result.sanitized?.name, 'Alex Lindqvist');
    assert.equal(result.sanitized?.company, 'Nordic Works');
  });

  it('flags honeypot submissions as spam', () => {
    const result = validateContactPayload({
      name: 'Bot User',
      email: 'bot@example.com',
      serviceInterest: 'General Inquiry',
      message: 'Automated spam message content exceeding minimum length.',
      website: 'https://spam-site.example',
    });

    assert.equal(result.valid, false);
    assert.equal(result.isSpam, true);
  });

  it('blocks email header injection attempts', () => {
    assert.equal(isValidEmail('user@example.com\r\nBcc: evil@example.com'), false);
    assert.equal(isValidEmail('user@example.com%0abcc:evil@example.com'), false);
    assert.equal(isValidEmail('a@example.com,b@example.com'), false);
    assert.equal(sanitizeHeaderValue('Hello\r\nBcc: attacker'), 'Hello Bcc: attacker');
  });

  it('escapes HTML characters safely', () => {
    assert.equal(
      escapeHtml('<script>alert("xss")</script>'),
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;',
    );
  });

  it('rejects short messages and invalid service options', () => {
    const result = validateContactPayload({
      name: 'Sam',
      email: 'sam@example.com',
      serviceInterest: 'Invalid Service',
      message: 'Too short',
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.serviceInterest);
    assert.ok(result.errors.message);
  });
});

describe('Contact API handler security & delivery', () => {
  beforeEach(() => {
    resetRateLimiterForTests();
  });

  it('rejects non-POST methods with 405', async () => {
    const res = await handleContactRequest({
      method: 'GET',
      contentType: 'application/json',
      rawBody: '',
      clientIp: '198.51.100.1',
      env: {},
    });
    assert.equal(res.status, 405);
    assert.equal(res.headers.Allow, 'POST');
  });

  it('rejects non-JSON content-type with 415', async () => {
    const res = await handleContactRequest({
      method: 'POST',
      contentType: 'text/plain',
      rawBody: '{}',
      clientIp: '198.51.100.2',
      env: {},
    });
    assert.equal(res.status, 415);
  });

  it('verifies Turnstile and sends via Resend with Reply-To set to visitor email', async () => {
    const calls: Array<{ url: string; init?: RequestInit }> = [];
    const mockFetch: typeof fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString();
      calls.push({ url, init });
      if (url.includes('turnstile')) {
        return new Response(JSON.stringify({ success: true }), { status: 200 });
      }
      return new Response(JSON.stringify({ id: 'email_123' }), { status: 200 });
    };

    const res = await handleContactRequest({
      method: 'POST',
      contentType: 'application/json',
      rawBody: JSON.stringify({
        name: 'Clara Berg',
        email: 'clara@berg-arch.com',
        company: 'Berg Architecture',
        serviceInterest: 'Website Customization',
        budgetRange: '$5,000 - $10,000',
        timeline: 'Q1',
        message: 'Looking to redesign our corporate portfolio and deploy to Cloudflare.',
        turnstileToken: 'valid-token',
      }),
      clientIp: '198.51.100.3',
      env: {
        TURNSTILE_SECRET_KEY: 'test-turnstile-secret',
        RESEND_API_KEY: 'test-resend-key',
        CONTACT_DESTINATION_EMAIL: 'haldenstudio.akh@gmail.com',
        CONTACT_FROM_EMAIL: 'inquiries@haldenstudio.com',
      },
      fetchImpl: mockFetch,
    });

    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
    assert.equal(calls.length, 2);

    const resendPayload = JSON.parse(String(calls[1]?.init?.body));
    assert.equal(resendPayload.from, 'inquiries@haldenstudio.com');
    assert.deepEqual(resendPayload.to, ['haldenstudio.akh@gmail.com']);
    assert.equal(resendPayload.reply_to, 'clara@berg-arch.com');
  });

  it('enforces per-IP rate limiting after 5 attempts', async () => {
    for (let i = 0; i < 5; i += 1) {
      await handleContactRequest({
        method: 'POST',
        contentType: 'application/json',
        rawBody: '{}',
        clientIp: '198.51.100.99',
        env: {},
      });
    }
    const blocked = await handleContactRequest({
      method: 'POST',
      contentType: 'application/json',
      rawBody: '{}',
      clientIp: '198.51.100.99',
      env: {},
    });
    assert.equal(blocked.status, 429);
  });
});
