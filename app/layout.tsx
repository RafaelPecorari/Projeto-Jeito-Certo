import './globals.css';
import { Irish_Grover } from 'next/font/google';

// Configurar a fonte
const irishGrover = Irish_Grover({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={irishGrover.className}>
      <body>{children}</body>
    </html>
  );
}