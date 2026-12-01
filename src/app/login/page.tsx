import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Login',
  description: 'Entre na sua conta do TaskFlow para acessar suas tarefas.',
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string; expired?: string }>;
}) {
  const params = await searchParams;
  const session = await getSession();

  if (session?.token && !params.expired) {
    redirect('/tasks');
  }

  return (
    <LoginForm
      registered={params.registered === '1'}
      expired={params.expired === '1'}
    />
  );
}