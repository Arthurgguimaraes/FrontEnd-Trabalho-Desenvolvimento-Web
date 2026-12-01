import Image from 'next/image';
import Link from 'next/link';
import { getSession } from '@/lib/session';
import { logoutAction } from '@/actions/authActions';

export default async function Navbar() {
  const session = await getSession();

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-slate-900">
          <Image
            src="/logo.svg"
            alt="Logo TaskFlow"
            width={32}
            height={32}
            priority
            unoptimized
          />
          <span className="text-lg tracking-tight">TaskFlow</span>
        </Link>

        <div className="flex items-center gap-4 text-sm font-medium">
          {session?.token ? (
            <>
              <Link href="/tasks" className="text-slate-600 hover:text-blue-600">
                Minhas Tarefas
              </Link>
              {session.user?.name && (
                <span className="hidden text-slate-500 sm:inline">
                  Olá, {session.user.name}
                </span>
              )}
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 transition hover:bg-slate-100 cursor-pointer"
                >
                  Sair
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="text-slate-600 hover:text-blue-600">
                Entrar
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-white transition hover:bg-blue-700"
              >
                Criar conta
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}