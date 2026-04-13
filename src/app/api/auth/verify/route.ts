import { NextResponse } from 'next/server';
import { getServerSession } from '@/lib/session';

export async function GET() {
  const session = await getServerSession();

  if (!session) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 }
    );
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      userId: session.userId,
      email: session.email,
      role: session.role,
    },
  });
}
