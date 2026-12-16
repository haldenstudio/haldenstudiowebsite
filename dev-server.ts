import { createServer } from 'http';
import next from 'next';
import { parse } from 'url';
import { handleContactRequest } from './src/lib/contact-service';
import { FIELD_LIMITS } from './src/lib/validation';

const dev = process.env.NODE_ENV !== 'production';
const hostname = '0.0.0.0';
const port = Number(process.env.PORT) || 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

async function readRequestBody(
  req: import('http').IncomingMessage,
  maxBytes: number,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > maxBytes + 1024) {
        req.destroy();
        reject(new Error('PAYLOAD_TOO_LARGE'));
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf-8'));
    });

    req.on('error', (err) => {
      reject(err);
    });
  });
}

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url || '/', true);

      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
      res.setHeader(
        'Permissions-Policy',
        'camera=(), microphone=(), geolocation=(), interest-cohort=()',
      );

      if (parsedUrl.pathname === '/api/contact') {
        let rawBody = '';
        if (req.method === 'POST') {
          try {
            rawBody = await readRequestBody(req, FIELD_LIMITS.maxRequestBodyBytes);
          } catch {
            res.writeHead(413, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({ ok: false, message: 'Request payload is too large.' }));
            return;
          }
        }

        const forwardedFor = req.headers['x-forwarded-for'];
        const clientIp =
          (typeof forwardedFor === 'string'
            ? forwardedFor.split(',')[0]?.trim()
            : undefined) ||
          req.socket.remoteAddress ||
          'unknown';

        const result = await handleContactRequest({
          method: req.method || 'GET',
          contentType:
            typeof req.headers['content-type'] === 'string'
              ? req.headers['content-type']
              : null,
          rawBody,
          clientIp,
          env: {
            TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
            RESEND_API_KEY: process.env.RESEND_API_KEY,
            CONTACT_DESTINATION_EMAIL: process.env.CONTACT_DESTINATION_EMAIL,
            CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
          },
        });

        res.writeHead(result.status, result.headers);
        res.end(JSON.stringify(result.body));
        return;
      }

      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('Internal server error');
    }
  }).listen(port, hostname, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
