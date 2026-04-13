import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/src/context/AuthContext';

export const metadata: Metadata = {
  title: 'Sanctuary SMS - School Management System',
  description: 'A prestigious, high-end School Management System designed with Empathetic Architecture to prioritize student dignity and educator efficiency.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
