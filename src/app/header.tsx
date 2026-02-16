'use client';

import { signOut, useSession } from 'next-auth/react';

export default function Header() {
  // data ==> session
  const { data: session } = useSession();
  return (
    <div>{session && <button onClick={() => signOut()}>Logout</button>}</div>
  );
}
