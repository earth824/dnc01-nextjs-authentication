'use server';

import { LoginInput } from '@/app/login/page';
import { signIn } from '@/lib/auth';

export const login = async (data: LoginInput) => {
  // second params: Record<string, unknown> & { redirect: boolean, redirectTo: string }
  // default value: { redirect: true, redirectTo: current pathname }
  await signIn('credentials', data);
};
