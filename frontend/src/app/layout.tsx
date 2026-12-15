import type { Metadata, Viewport } from 'next';
import { Montserrat, Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import { UnitProvider } from '@/lib/unit-context';
import { AppShell } from '@/components/app-shell';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Tô no Preto Bar - Eu estou aqui. Você está aqui.',
  description:
    'Rede social exclusiva conectada à experiência física do Preto Bar na Pituba, Salvador - BA. Descubra quem está aqui agora, participe do mural da paquera, encontros, telão e promoções.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/pretobar-favicon.ico',
    shortcut: '/pretobar-favicon.ico',
    apple: '/LogoPretoBarSemFundo.png',
  },
  keywords: ['bar', 'preto bar', 'salvador', 'pituba', 'guillard muniz', 'rede social', 'paquera', 'chopp', 'drinks', 'ao vivo'],
  authors: [{ name: 'Equipe Tô no Preto Bar' }],
  openGraph: {
    title: 'Tô no Preto Bar - O que está rolando agora?',
    description: 'A rede social exclusiva do Preto Bar na Pituba, Salvador. Chopes, drinques, petiscos e resenha desde 2010.',
    url: process.env.NEXT_PUBLIC_APP_URL || undefined,
    siteName: 'Tô no Preto Bar',
    locale: 'pt_BR',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#080706',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="bg-[#080807] text-[#FFFFFF] min-h-screen selection:bg-[#FFB800]/30 selection:text-[#FFB800]">
        <AuthProvider>
          <UnitProvider>
            <AppShell>{children}</AppShell>
          </UnitProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
