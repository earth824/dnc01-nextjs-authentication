// 1. SERVER FUNCTION (SERVER)
// 2. signIn function from useSession(auth.js) (API)

'use client';

import { login } from '@/lib/action';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import z from 'zod';

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1)
});

export type LoginInput = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors }
  } = useForm<LoginInput>({
    defaultValues: { email: '', password: '' },
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginInput) => {
    const res = await login(data);
    if (!res?.success) {
      setError('password', { message: 'invalida credentials' });
    }
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="">Email</label>
          <input type="text" className="border" {...register('email')} />
        </div>
        <div>
          <label htmlFor="">Password</label>
          <input type="text" className="border" {...register('password')} />
          {errors.password && <p>{errors.password.message}</p>}
        </div>
        <button>Login</button>
      </form>
    </div>
  );
}
