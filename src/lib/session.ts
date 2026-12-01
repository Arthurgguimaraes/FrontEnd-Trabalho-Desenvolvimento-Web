import { cookies } from 'next/headers';
import type { User } from '@/types/task';

const TOKEN_COOKIE = 'taskflow_token';
const USER_COOKIE = 'taskflow_user';

export async function setSession(token: string, user: User) {
  const cookieStore = await cookies();
  const isProd = process.env.NODE_ENV === 'production';

  cookieStore.set(TOKEN_COOKIE, token, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24, // 1 dia (mesmo tempo do JWT da API)
  });

  cookieStore.set(USER_COOKIE, JSON.stringify(user), {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  });
}

export async function getSession(): Promise<{ token: string; user: User | null } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_COOKIE)?.value;

  if (!token) return null;

  const userRaw = cookieStore.get(USER_COOKIE)?.value;
  let user: User | null = null;

  if (userRaw) {
    try {
      user = JSON.parse(userRaw) as User;
    } catch {
      user = null;
    }
  }

  return { token, user };
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_COOKIE);
  cookieStore.delete(USER_COOKIE);
}