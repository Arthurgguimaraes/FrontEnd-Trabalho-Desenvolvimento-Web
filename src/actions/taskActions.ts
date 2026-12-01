'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getSession, clearSession } from '@/lib/session';
import type { ActionState } from '@/types/task';

const API_URL = process.env.API_URL || 'http://localhost:3000';

async function getAuthHeader(): Promise<string> {
  const session = await getSession();
  if (!session?.token) {
    redirect('/login');
  }
  return `Bearer ${session.token}`;
}

export async function createTaskAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const title = String(formData.get('title') || '').trim();
  const description = String(formData.get('description') || '').trim();

  if (title.length < 3) {
    return { error: 'O título precisa ter pelo menos 3 caracteres.' };
  }

  const authHeader = await getAuthHeader();

  try {
    const res = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authHeader,
      },
      body: JSON.stringify({
        title,
        description: description || undefined,
      }),
      cache: 'no-store',
    });

    if (res.status === 401) {
      await clearSession();
      redirect('/login?expired=1');
    }

    const data = await res.json();

    if (!res.ok) {
      return { error: data.error || 'Erro ao criar tarefa.' };
    }

    revalidatePath('/tasks');
    return { success: 'Tarefa criada com sucesso!' };
  } catch (err) {
    if (err instanceof Error && err.message.includes('NEXT_REDIRECT')) {
      throw err;
    }
    return { error: 'Falha de comunicação com a API.' };
  }
}

export async function updateTaskAction(
  id: string,
  payload: { title?: string; description?: string; isCompleted?: boolean }
): Promise<ActionState> {
  const authHeader = await getAuthHeader();

  try {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authHeader,
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });

    if (res.status === 401) {
      await clearSession();
      redirect('/login?expired=1');
    }

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { error: data.error || 'Erro ao atualizar tarefa.' };
    }

    revalidatePath('/tasks');
    return { success: 'Tarefa atualizada!' };
  } catch (err) {
    if (err instanceof Error && err.message.includes('NEXT_REDIRECT')) {
      throw err;
    }
    return { error: 'Falha de comunicação com a API.' };
  }
}

export async function deleteTaskAction(id: string): Promise<ActionState> {
  const authHeader = await getAuthHeader();

  try {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: authHeader,
      },
      cache: 'no-store',
    });

    if (res.status === 401) {
      await clearSession();
      redirect('/login?expired=1');
    }

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { error: data.error || 'Erro ao excluir tarefa.' };
    }

    revalidatePath('/tasks');
    return { success: 'Tarefa removida.' };
  } catch (err) {
    if (err instanceof Error && err.message.includes('NEXT_REDIRECT')) {
      throw err;
    }
    return { error: 'Falha de comunicação com a API.' };
  }
}