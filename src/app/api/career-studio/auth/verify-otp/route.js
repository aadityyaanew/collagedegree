import crypto from 'crypto';
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import EmailOtp from '@/models/EmailOtp';
import Student from '@/models/Student';
import {
  hashPassword,
  signStudentToken,
  STUDENT_COOKIE_NAME,
} from '@/lib/studentAuth';
import { notifyAdmin } from '@/lib/adminNotify';
import { syncLeadToCms } from '@/lib/cmsSync';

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
    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();
    const code = String(body.code || '').replace(/\D/g, '');
    const purpose = body.purpose === 'signup' ? 'signup' : 'login';

    if (!email || code.length !== 6) {
      return NextResponse.json(
        { error: 'Please enter a valid email and 6-digit OTP code.' },
        { status: 400 }
      );
    }

    await dbConnect();
    const record = await EmailOtp.findOne({ email }).sort({ createdAt: -1 });

    if (!record || record.expiresAt < new Date()) {
      return NextResponse.json(
        { error: 'OTP expired or not found. Please request a new code.' },
        { status: 400 }
      );
    }

    if (record.attempts >= 5) {
      await EmailOtp.deleteMany({ email });
      return NextResponse.json(
        { error: 'Too many invalid attempts. Please request a new OTP.' },
        { status: 429 }
      );
    }

    const expectedHash = hashOtp(email, code);
    const match = crypto.timingSafeEqual(
      Buffer.from(expectedHash, 'hex'),
      Buffer.from(record.codeHash, 'hex')
    );

    if (!match) {
      record.attempts += 1;
      await record.save();
      return NextResponse.json(
        { error: 'Invalid verification code. Please check and try again.' },
        { status: 401 }
      );
    }

    let student = await Student.findOne({ email });

    if (purpose === 'signup') {
      if (student) {
        await EmailOtp.deleteMany({ email });
        return NextResponse.json(
          { error: 'An account with this email already exists. Please sign in.' },
          { status: 409 }
        );
      }

      const name = String(body.name || '').trim();
      const phone = String(body.phone || '').trim();
      const password = String(body.password || '');
      if (!name || password.length < 6) {
        return NextResponse.json(
          { error: 'Full name and password (min 6 characters) are required to complete sign-up.' },
          { status: 400 }
        );
      }
      if (phone.replace(/\D/g, '').length < 10) {
        return NextResponse.json(
          { error: 'Please enter a valid 10-digit phone number.' },
          { status: 400 }
        );
      }

      await EmailOtp.deleteMany({ email });
      student = await Student.create({
        name,
        email,
        phone,
        passwordHash: hashPassword(password),
        currentQualification: String(body.currentQualification || 'Graduate'),
        targetRole: String(body.targetRole || 'Data Analyst'),
        emailVerified: true,
        consentGiven: Boolean(body.consentGiven !== false),
        lastActiveAt: new Date(),
      });

      await syncLeadToCms(student);

      await notifyAdmin({
        subject: `[Career Studio Signup] ${student.name}`,
        title: 'New Career Studio Student Signup',
        source: 'Career Studio (Email OTP Signup)',
        details: {
          Name: student.name,
          Email: student.email,
          Phone: student.phone || 'Not provided',
          Qualification: student.currentQualification,
          'Target Role': student.targetRole,
        },
      });
    } else {
      await EmailOtp.deleteMany({ email });
      if (!student) {
        return NextResponse.json(
          { error: 'No account found for this email. Please create an account first.' },
          { status: 404 }
        );
      }
      student.emailVerified = true;
      student.lastActiveAt = new Date();
      await student.save();
    }

    const token = await signStudentToken({
      studentId: student._id.toString(),
      email: student.email,
      name: student.name,
      role: 'student',
    });

    const res = NextResponse.json({
      success: true,
      student: {
        _id: student._id.toString(),
        name: student.name,
        email: student.email,
        targetRole: student.targetRole,
        currentQualification: student.currentQualification,
      },
    });

    res.cookies.set(STUDENT_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (error) {
    console.error('Verify OTP error:', error);
    return NextResponse.json({ error: 'Verification failed. Please try again.' }, { status: 500 });
  }
}
