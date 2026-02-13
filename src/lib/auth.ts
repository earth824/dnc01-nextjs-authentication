import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import GitHub from 'next-auth/providers/github';
import Google from 'next-auth/providers/google';
import VK from 'next-auth/providers/vk';

export const { handlers, signIn } = NextAuth({
  providers: [
    Credentials({
      authorize(input) {
        // throw error or return null ==> login failed
        // return User type { id?: string; email?:string, image?:string, name?:string }
        return { email: 'a@mail.com' };
      }
    }),
    Google(),
    GitHub,
    VK
  ]
});
