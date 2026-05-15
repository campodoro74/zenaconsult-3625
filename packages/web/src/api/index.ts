import { Hono } from 'hono';
import { cors } from "hono/cors"
import { Resend } from 'resend';

const app = new Hono()
  .basePath('api')
  .use(async (c, next) => {
    const proto = c.req.header('x-forwarded-proto');
    if (proto === 'http') {
      const url = c.req.url.replace(/^http:\/\//i, 'https://');
      return c.redirect(url, 301);
    }
    await next();
  })
  .use(cors({ origin: (origin) => origin ?? "*", credentials: true }))
  .get('/ping', (c) => c.json({ message: `Pong! ${Date.now()}` }))
  .get('/health', (c) => c.json({ status: 'ok' }))
  .post('/contact', async (c) => {
    const { name, email, message } = await c.req.json();

    if (!name || !email || !message) {
      return c.json({ error: 'Missing fields' }, 400);
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: 'ZenaConsult Contact <noreply@zenaconsult.com>',
      to: 'info@zenaconsult.com',
      replyTo: email,
      subject: `ZenaConsult inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p><hr/><p>${message.replace(/\n/g, '<br/>')}</p>`,
    });

    if (error) {
      console.error('Resend error:', error);
      return c.json({ error: 'Failed to send' }, 500);
    }

    return c.json({ ok: true });
  });

export type AppType = typeof app;
export default app;