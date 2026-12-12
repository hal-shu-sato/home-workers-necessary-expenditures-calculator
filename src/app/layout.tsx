import { CssBaseline } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title:
    '家内労働者等の事業所得等の所得計算の特例の適用を受ける場合の必要経費の額の計算ツール',
  description:
    '家内労働者等の事業所得等の所得計算の特例の適用を受ける場合の必要経費の額を計算するツールです。',
  metadataBase: new URL(
    'https://home-workers-necessary-expenditures.vercel.app',
  ),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    url: '/',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <AppRouterCacheProvider>
          <CssBaseline />
          {children}
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
