import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Student from '@/models/Student';
import {
  verifyPassword,
  signStudentToken,
  STUDENT_COOKIE_NAME,
} from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const student = await Student.findOne({ email });
    if (!student || !verifyPassword(password, student.passwordHash)) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    student.lastActiveAt = new Date();
    await student.save();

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
        phone: student.phone,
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
    console.error('Student login error:', error);
    return NextResponse.json({ error: 'Login failed. Please try again.' }, { status: 500 });
  }
}
