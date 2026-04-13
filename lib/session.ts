import { cookies } from 'next/headers';
import { verifyToken } from './auth';

export async function getServerSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token')?.value;

  if (!token) {
    return null;
  }

  const session = verifyToken(token);
  return session;
}

export async function isAuthenticated() {
  const session = await getServerSession();
  return !!session;
}
