// 1. SERVER FUNCTION (SERVER)
// 2. signIn function from useSession(auth.js) (API)

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import z from 'zod';

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1)
});

export type LoginInput = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { register, handleSubmit } = useForm<LoginInput>({
    defaultValues: { email: '', password: '' },
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = (data: LoginInput) => {};

  return (
    <div>
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="">Email</label>
          <input type="text" className="border" />
        </div>
        <div>
          <label htmlFor="">Password</label>
          <input type="text" className="border" />
        </div>
        <button>Login</button>
      </form>
    </div>
  );
}
