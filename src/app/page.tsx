import { auth } from '@/lib/auth';
import Image from 'next/image';
import { redirect } from 'next/navigation';

export default async function Home() {
  // const session = await auth();

  // if (!session) {
  //   redirect('/login');
  // }

  return (
    <>
      {/* <h1>Welcome, {session.user?.email}</h1>
      <button>Logout</button> */}
    </>
  );
}
