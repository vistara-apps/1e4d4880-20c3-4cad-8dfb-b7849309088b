import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'SecureBet Connect',
  description: 'Fair Draws, Private Bets. Connect your community on-chain.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1e293b',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg text-textPrimary min-h-screen">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
