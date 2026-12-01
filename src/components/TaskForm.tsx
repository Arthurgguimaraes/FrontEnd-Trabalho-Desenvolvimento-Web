'use client';

import { useActionState, useEffect, useRef } from 'react';
import { createTaskAction } from '@/actions/taskActions';
import type { ActionState } from '@/types/task';

const initialState: ActionState = {};

export default function TaskForm() {
  const [state, formAction, isPending] = useActionState(createTaskAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-slate-900">Nova tarefa</h2>

      {state.error && (
        <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </div>
      )}
      {state.success && (
        <div className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
          {state.success}
        </div>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-slate-700">
            Título *
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            minLength={3}
            placeholder="Ex: Estudar Next.js App Router"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-700">
            Descrição (opcional)
          </label>
          <input
            id="description"
            name="description"
            type="text"
            placeholder="Detalhes da tarefa..."
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
        >
          {isPending ? 'Salvando...' : 'Adicionar tarefa'}
        </button>
      </div>
    </form>
  );
}