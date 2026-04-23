import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dogfood Static Site',
  description: 'Varity regression test — static export',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
