'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const AuthSwitch = () => {
  const pathname = usePathname();

  const login = pathname === '/login';

  return (
    <div className="flex items-center gap-3 font-bold">
      <p className="hidden sm:block">
        {login ? 'New here?' : 'Have an account?'}
      </p>
      <Link
        href={login ? '/signup' : '/login'}
        className="flex h-11.5 items-center rounded-full bg-on-brand px-5 text-white whitespace-nowrap transition active:scale-97"
      >
        {login ? 'Create account' : 'Log in'}
      </Link>
    </div>
  );
};

export default AuthSwitch;
