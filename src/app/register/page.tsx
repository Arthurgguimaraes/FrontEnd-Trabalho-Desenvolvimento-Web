import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import RegisterForm from '@/components/RegisterForm';

export const metadata: Metadata = {
  title: 'Cadastro',
  description: 'Crie uma conta gratuita no TaskFlow.',
};

export default async function RegisterPage() {
  const session = await getSession();

  if (session?.token) {
    redirect('/tasks');
  }

  return <RegisterForm />;
}