import crypto from 'crypto';
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import EmailOtp from '@/models/EmailOtp';
import Student from '@/models/Student';

export const dynamic = 'force-dynamic';

function hashOtp(email, code) {
  const secret = process.env.JWT_SECRET || 'comparedegree-otp-secret';
  return crypto
    .createHmac('sha256', secret)
    .update(`${email.toLowerCase()}:${code}`)
    .digest('hex');
}

export async function POST(request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Email service is not configured (missing RESEND_API_KEY).' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const purpose = body.purpose === 'signup' ? 'signup' : 'login';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    if (purpose === 'signup' && phone.replace(/\D/g, '').length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit phone number.' },
        { status: 400 }
      );
    }

    await dbConnect();

    const existingStudent = await Student.findOne({ email }).select('_id').lean();
    if (purpose === 'signup' && existingStudent) {
      return NextResponse.json(
        { error: 'An account with this email already exists. Please sign in instead.' },
        { status: 409 }
      );
    }
    if (purpose === 'login' && !existingStudent) {
      return NextResponse.json(
        { error: 'No account found for this email. Please create an account first.' },
        { status: 404 }
      );
    }

    // Generate cryptographically random 6-digit OTP
    const code = String(crypto.randomInt(100000, 1000000));
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await EmailOtp.deleteMany({ email });
    await EmailOtp.create({
      email,
      codeHash: hashOtp(email, code),
      attempts: 0,
      expiresAt,
    });

    const fromAddress =
      process.env.RESEND_FROM_EMAIL || 'Compare Degree <onboarding@resend.dev>';

    const heading =
      purpose === 'signup'
        ? 'Verify your email to create your account'
        : 'Your Compare Degree sign-in code';

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;">
        <h2 style="margin:0 0 8px;color:#0f172a;font-size:20px;">${heading}</h2>
        <p style="margin:0 0 20px;color:#475569;font-size:14px;line-height:1.5;">
          Enter the 6-digit verification code below in Career Studio. This code expires in <strong>10 minutes</strong>.
        </p>
        <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:16px;text-align:center;margin-bottom:20px;">
          <span style="font-size:32px;font-weight:bold;letter-spacing:8px;color:#9E0927;">${code}</span>
        </div>
        <p style="margin:0;color:#64748b;font-size:12px;">
          If you didn't request this code, you can safely ignore this email.
        </p>
      </div>
    `;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [email],
        subject: `${code} is your Compare Degree verification code`,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errData = await resendRes.json().catch(() => ({}));
      console.error('Resend send OTP error:', errData);
      return NextResponse.json(
        {
          error:
            errData?.message ||
            'Could not send OTP email. Verify your sender domain in Resend.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `A 6-digit verification code was sent to ${email}.`,
    });
  } catch (error) {
    console.error('Send OTP error:', error);
    return NextResponse.json({ error: 'Failed to send verification code.' }, { status: 500 });
  }
}
