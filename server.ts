import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ContactPayload {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  locale?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{6,25}$/;

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const body = (req.body || {}) as ContactPayload;

    const name = sanitizeText(body.name, 120);
    const phone = sanitizeText(body.phone, 40);
    const email = sanitizeText(body.email, 160);
    const subject = sanitizeText(body.subject, 160);
    const message = sanitizeText(body.message, 2500);

    const errors: Record<string, string> = {};

    if (name.length < 2) {
      errors.name = 'invalid_name';
    }
    if (!PHONE_REGEX.test(phone)) {
      errors.phone = 'invalid_phone';
    }
    if (!EMAIL_REGEX.test(email)) {
      errors.email = 'invalid_email';
    }
    if (subject.length < 2) {
      errors.subject = 'invalid_subject';
    }
    if (message.length < 10) {
      errors.message = 'invalid_message';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        errors,
      });
      return;
    }

    const referenceId = `AROC-${Date.now().toString(36).toUpperCase()}`;

    res.status(200).json({
      ok: true,
      referenceId,
      receivedAt: new Date().toISOString(),
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AROC AGRI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
