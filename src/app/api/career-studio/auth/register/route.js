import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Direct password-only registration is disabled so all new accounts verify via Email OTP.
export async function POST() {
  return NextResponse.json(
    { error: 'Email OTP verification is required to create a new account.' },
    { status: 403 }
  );
}
