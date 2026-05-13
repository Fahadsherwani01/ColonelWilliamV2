import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

type Body = Record<string, string | undefined> & { kind?: string };

function escape(s: unknown) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderRows(data: Body) {
  const labels: Record<string, string> = {
    kind: 'Form Type',
    guest_name: 'Full Name',
    email: 'Email',
    phone: 'Phone',
    country: 'Country',
    check_in: 'Check-In',
    check_out: 'Check-Out',
    room_type: 'Room Type',
    adults: 'Adults',
    children: 'Children',
    rooms: 'Rooms',
    subject: 'Subject',
    requests: 'Message / Special Requests',
    agree: 'Agreed to Contact',
  };
  const order = [
    'guest_name','email','phone','country',
    'check_in','check_out','room_type','adults','children','rooms',
    'subject','requests','agree',
  ];
  const rows = order
    .filter((k) => data[k] !== undefined && data[k] !== '')
    .map((k) => `
      <tr>
        <td style="padding:8px 12px;background:#f6f7fa;font-weight:600;width:200px;border-bottom:1px solid #eee">${labels[k] ?? k}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #eee">${escape(data[k])}</td>
      </tr>`)
    .join('');
  return rows;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // Honeypot / minimal validation
  if (!body.email || !body.guest_name) {
    return NextResponse.json(
      { error: 'Missing required fields (name and email).' },
      { status: 400 }
    );
  }

  const {
    SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE,
    MAIL_TO, MAIL_FROM,
  } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    return NextResponse.json(
      { error: 'Email service is not configured. Please contact us by phone.' },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const isContact = body.kind === 'contact';
  const subject = isContact
    ? `New Contact Message — ${body.guest_name}`
    : `New Reservation Request — ${body.guest_name}`;

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#222;max-width:640px">
      <h2 style="color:#1e3a5f;margin:0 0 8px">${isContact ? 'New Contact Message' : 'New Reservation Request'}</h2>
      <p style="color:#5b6776;margin:0 0 18px">Submitted via colonelwilliamsresort.com</p>
      <table style="border-collapse:collapse;width:100%;border:1px solid #eee">${renderRows(body)}</table>
      <p style="margin:24px 0 0;color:#5b6776;font-size:12px">Reply directly to this email to respond to the guest.</p>
    </div>
  `;

  const text = Object.entries(body)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');

  try {
    await transporter.sendMail({
      from: MAIL_FROM || `Reservations <${SMTP_USER}>`,
      to: MAIL_TO,
      replyTo: body.email,
      subject,
      text,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[reservation] sendMail failed:', err);
    return NextResponse.json(
      { error: 'Could not send email at this time. Please try again or call us.' },
      { status: 500 }
    );
  }
}
