import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';

const nunito = Nunito({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: 'Library',
  description: 'Your personal library — books you own, love and want to read.',
};

const RootLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
      <body className="bg-bg font-sans text-ink min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
