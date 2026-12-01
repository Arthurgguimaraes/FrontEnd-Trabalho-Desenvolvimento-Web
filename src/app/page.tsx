import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getSession } from '@/lib/session';

export const metadata: Metadata = {
  title: 'Início',
  description: 'Organize suas tarefas diárias com segurança usando JWT e Next.js.',
};

export default async function HomePage() {
  const session = await getSession();

  return (
    <section className="mx-auto max-w-2xl py-16 text-center">
      <div className="mx-auto mb-6 flex justify-center">
        <Image
          src="/logo.svg"
          alt="TaskFlow"
          width={64}
          height={64}
          priority
          unoptimized
        />
      </div>

      <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        Gerencie suas tarefas com simplicidade
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Crie, edite, filtre e acompanhe suas tarefas em tempo real com autenticação segura via JWT.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {session?.token ? (
          <Link
            href="/tasks"
            className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            Ir para Minhas Tarefas
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700"
            >
              Entrar na conta
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-100"
            >
              Criar nova conta
            </Link>
          </>
        )}
      </div>
    </section>
  );
}