import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '당근 - 당신 근처의 마켓',
  description: '중고 거래부터 동네 정보까지, 이웃과 함께해요.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
