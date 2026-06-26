import { Metadata } from 'next';
import { Open_Sans, Lato } from 'next/font/google';
import './globals.css';
import PlatformRoutingBar from '@/components/PlatformRoutingBar/PlatformRoutingBar';
import PlatformFooterDirectory from '@/components/PlatformFooterDirectory/PlatformFooterDirectory';

const openSans = Open_Sans({ subsets: ['latin'], variable: '--font-open-sans' });
const lato = Lato({ weight: ['400', '700', '900'], subsets: ['latin'], variable: '--font-lato' });

export const metadata: Metadata = {
  title: 'Melhores Casinos Online Portugal 2026 | Análises e Bónus | LusoJack',
  description:
    'Compare casinos online licenciados em Portugal com análises independentes, bónus de boas-vindas, levantamentos rápidos e verificação SRIJ. +18. Jogue com responsabilidade.',
  alternates: {
    canonical: 'https://lusojack.com',
  },
  openGraph: {
    title: 'Melhores Casinos Online Portugal 2026 | LusoJack',
    description:
      'Análises independentes de casinos online em Portugal, bónus e verificação de licença SRIJ. +18. Jogo responsável.',
    url: 'https://lusojack.com',
    siteName: 'LusoJack',
    images: [
      {
        url: 'https://lusojack.com/lusojack-logo.svg',
        width: 1200,
        height: 630,
        alt: 'LusoJack Análises de Casinos Online em Portugal',
      },
    ],
    locale: 'pt_PT',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT">
      <body className={`${openSans.variable} ${lato.variable} font-sans bg-[var(--light-gray)] text-[var(--foreground)] antialiased min-h-screen flex flex-col`}>
        <PlatformRoutingBar />
        <main className="flex-grow flex flex-col items-center w-full">
          {children}
        </main>
        <PlatformFooterDirectory />
      </body>
    </html>
  );
}
