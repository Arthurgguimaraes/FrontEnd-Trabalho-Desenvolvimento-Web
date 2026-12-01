'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { loginAction } from '@/actions/authActions';
import type { ActionState } from '@/types/task';

const initialState: ActionState = {};

export default function LoginForm({
  registered,
  expired,
}: {
  registered?: boolean;
  expired?: boolean;
}) {
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <div className="mx-auto mt-10 max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Entrar</h1>
      <p className="mt-1 text-sm text-slate-600">
        Acesse sua conta para gerenciar suas tarefas.
      </p>

      {registered && (
        <div className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
          Conta criada com sucesso! Faça login para continuar.
        </div>
      )}

      {expired && (
        <div className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
          Sua sessão expirou. Entre novamente para continuar.
        </div>
      )}

      {state.error && (
        <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <form action={formAction} className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="voce@exemplo.com"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-slate-700">
            Senha
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            placeholder="••••••••"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white transition hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
        >
          {isPending ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Ainda não tem conta?{' '}
        <Link href="/register" className="font-medium text-blue-600 hover:underline">
          Cadastre-se
        </Link>
      </p>
    </div>
  );
}