'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { setSession, clearSession } from '@/lib/session';
import type { ActionState } from '@/types/task';

const API_URL = process.env.API_URL || 'http://localhost:3000';

export async function loginAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');

  if (!email || !password) {
    return { error: 'Preencha o e-mail e a senha.' };
  }

  let shouldRedirect = false;

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      cache: 'no-store',
    });

    const data = await res.json();

    if (!res.ok) {
      return { error: data.error || 'Erro ao fazer login.' };
    }

    await setSession(data.token, data.user);
    shouldRedirect = true;
  } catch {
    return { error: 'Não foi possível conectar ao servidor da API.' };
  }

  if (shouldRedirect) {
    revalidatePath('/', 'layout');
    redirect('/tasks');
  }

  return {};
}

export async function registerAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const password = String(formData.get('password') || '');

  if (!name || !email || !password) {
    return { error: 'Preencha todos os campos obrigatórios.' };
  }

  let shouldRedirect = false;

  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
      cache: 'no-store',
    });

    const data = await res.json();

    if (!res.ok) {
      return { error: data.error || 'Erro ao cadastrar usuário.' };
    }

    shouldRedirect = true;
  } catch {
    return { error: 'Não foi possível conectar ao servidor da API.' };
  }

  if (shouldRedirect) {
    redirect('/login?registered=1');
  }

  return {};
}

export async function logoutAction() {
  await clearSession();
  revalidatePath('/', 'layout');
  redirect('/');
}