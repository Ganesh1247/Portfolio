/**
 * Vercel Serverless Function (/api/contact)
 * Uses RESEND_API_KEY configured in Vercel Environment Variables.
 * Note: Intentionally omits external `reply_to` header when sending via Resend's shared
 * `onboarding@resend.dev` sender so Gmail does not flag domain mismatch as spam;
 * instead includes a clickable Reply mailto button directly inside the email body.
 */
interface ContactBody {
  name?: string;
  email?: string;
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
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

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');
  const mailtoReply = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    `Re: Portfolio Inquiry from ${name}`
  )}`;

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
        subject: `New Portfolio Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nSource: https://portfolio-three-wheat-xzjg709he2.vercel.app/\n\nMessage:\n${message}`,
        html: `
          <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#fcfbf9;border:1px solid #e6e4dd;border-radius:12px;color:#171717;">
            <p style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#71717a;margin:0 0 8px;">Portfolio Contact</p>
            <h2 style="margin:0 0 16px;font-size:20px;">New inquiry from ${safeName}</h2>
            <p style="margin:0 0 6px;font-size:14px;"><strong>From:</strong> ${safeName}</p>
            <p style="margin:0 0 18px;font-size:14px;"><strong>Visitor Email:</strong> <a href="mailto:${safeEmail}" style="color:#171717;">${safeEmail}</a></p>
            <div style="padding:16px;background:#ffffff;border:1px solid #e6e4dd;border-radius:8px;font-size:14px;line-height:1.6;">
              ${safeMessage}
            </div>
            <p style="margin:20px 0 0;">
              <a href="${mailtoReply}" style="display:inline-block;padding:10px 18px;background:#171717;color:#ffffff;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600;">
                Reply to ${safeName}
              </a>
            </p>
          </div>
        `,
      }),
    });

    const data = (await response.json().catch(() => ({}))) as { id?: string; message?: string };

    if (!response.ok) {
      return res.status(502).json({ error: data.message || 'Resend rejected request' });
    }

    return res.status(200).json({ ok: true, id: data.id });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
}
