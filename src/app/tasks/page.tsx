import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import { logoutAction } from '@/actions/authActions';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import type { Task } from '@/types/task';

export const metadata: Metadata = {
  title: 'Minhas Tarefas',
  description: 'Painel protegido com suas tarefas cadastradas na API.',
};

export const dynamic = 'force-dynamic';

const API_URL = process.env.API_URL || 'http://localhost:3000';

async function fetchTasks(token: string): Promise<Task[]> {
  const res = await fetch(`${API_URL}/tasks`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: 'no-store',
  });

  if (res.status === 401) {
    redirect('/api/auth/logout');
  }

  if (!res.ok) {
    throw new Error('Não foi possível carregar as tarefas.');
  }

  return res.json();
}

export default async function TasksPage() {
  const session = await getSession();

  if (!session?.token) {
    redirect('/login');
  }

  const tasks = await fetchTasks(session.token);
  const completedCount = tasks.filter((t) => t.isCompleted).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Minhas Tarefas</h1>
          <p className="text-sm text-slate-600">
            Total: {tasks.length} | Concluídas: {completedCount}
          </p>
        </div>

        <div className="flex items-center gap-4">
          {session.user?.name && (
            <span className="text-sm font-medium text-slate-700">
              Olá, {session.user.name}
            </span>
          )}

          <form action={logoutAction}>
            <button
              type="submit"
              className="cursor-pointer rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100"
            >
              Sair
            </button>
          </form>
        </div>
      </div>

      <TaskForm />
      <TaskList tasks={tasks} />
    </div>
  );
}