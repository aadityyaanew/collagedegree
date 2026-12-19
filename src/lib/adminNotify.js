/**
 * Sends a clean HTML notification email to the main admin address via Resend.
 * Non-blocking and safe: never throws or breaks user-facing API responses.
 */
export async function notifyAdmin({ subject, title, source, details = {} }) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.ADMIN_NOTIFY_EMAIL || 'growhysinnovations@gmail.com';
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || 'Compare Degree <no-reply@auth.comparedegree.com>';

    if (!apiKey || !toEmail) return;

    const timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const rows = Object.entries(details)
      .filter(([, val]) => val !== undefined && val !== null && String(val).trim() !== '')
      .map(
        ([key, val]) => `
        <tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#475569;font-size:13px;font-weight:600;width:36%;vertical-align:top;">${escapeHtml(key)}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e2e8f0;color:#0f172a;font-size:13px;vertical-align:top;">${escapeHtml(
            Array.isArray(val) ? val.join(', ') : typeof val === 'object' ? JSON.stringify(val) : String(val)
          )}</td>
        </tr>`
      )
      .join('');

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;background:#ffffff;">
        <div style="border-bottom:2px solid #9E0927;padding-bottom:12px;margin-bottom:16px;">
          <p style="margin:0;color:#9E0927;font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;">Compare Degree Alert</p>
          <h2 style="margin:4px 0 0;color:#0f172a;font-size:19px;">${escapeHtml(title || subject)}</h2>
        </div>
        <p style="margin:0 0 14px;color:#64748b;font-size:12px;">
          <strong>Source:</strong> ${escapeHtml(source || 'Website')} &nbsp;|&nbsp; <strong>Time:</strong> ${escapeHtml(timestamp)} IST
        </p>
        <table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
          ${rows}
        </table>
      </div>
    `;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [toEmail],
        subject: subject || `[Compare Degree] ${title}`,
        html,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      console.error('Admin notify email failed:', err);
    }
  } catch (error) {
    console.error('Admin notify exception:', error);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
