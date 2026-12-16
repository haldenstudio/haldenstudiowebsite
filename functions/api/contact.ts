import {
  handleContactRequest,
  type D1DatabaseLike,
} from '../../src/lib/contact-service';

interface CloudflareEnv {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_DESTINATION_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  DB?: D1DatabaseLike;
}

interface PagesContext {
  request: Request;
  env: CloudflareEnv;
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  const clientIp =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';

  const rawBody = request.method === 'POST' ? await request.text() : '';

  const result = await handleContactRequest({
    method: request.method,
    contentType: request.headers.get('Content-Type'),
    rawBody,
    clientIp,
    env,
  });

  return new Response(JSON.stringify(result.body), {
    status: result.status,
    headers: result.headers,
  });
}
