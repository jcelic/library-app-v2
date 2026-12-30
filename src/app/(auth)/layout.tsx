import AuthBooks from '@/app/(auth)/AuthBooks';
import AuthSwitch from '@/app/(auth)/AuthSwitch';
import Logo from '@/components/Logo';

const AuthLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <div className="bg-brand text-on-brand flex flex-col flex-1 relative isolate overflow-hidden [--shelf:36px] lg:[--shelf:max(24px,calc((100vh-700px)*0.6))] before:absolute before:-z-10 before:bottom-(--shelf) before:left-1/2 before:aspect-square before:w-[max(74vw,560px)] before:-translate-x-1/2 before:translate-y-[46%] before:rounded-full before:bg-brand-soft">
      <header className="w-full max-w-7xl mx-auto px-4 md:px-12 h-21 flex items-center justify-between">
        <Logo />
        <AuthSwitch />
      </header>
      <main className="flex flex-1 flex-col">
        {children}
        <AuthBooks />
      </main>
    </div>
  );
};

export default AuthLayout;
