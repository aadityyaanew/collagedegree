import { NextResponse } from 'next/server';
import { STUDENT_COOKIE_NAME } from '@/lib/studentAuth';

export async function POST() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete(STUDENT_COOKIE_NAME);
  return res;
}
