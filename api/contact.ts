/**
 * Optional Vercel Serverless Function (/api/contact)
 * Set RESEND_API_KEY in Vercel Project Settings -> Environment Variables
 * to send emails directly from the portfolio without any third-party form activation.
 */
interface ContactBody {
  name?: string;
  email?: string;
  message?: string;
}

export default async function handler(
  req: { method?: string; body?: ContactBody },
  res: {
    status: (code: number) => { json: (data: unknown) => void };
  }
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return res.status(200).json({ ok: false, configured: false });
  }

  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim();
  const message = String(req.body?.message || '').trim();

  if (name.length < 2 || !email.includes('@') || message.length < 10) {
    return res.status(400).json({ error: 'Invalid input fields' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: ['ganeshkoilada1247@gmail.com'],
        reply_to: email,
        subject: `Portfolio Inquiry from ${name}`,
        text: `From: ${name} (${email})\nSource: https://portfolio-three-wheat-xzjg709he2.vercel.app/\n\n${message}`,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(502).json({ error: errText });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
}
