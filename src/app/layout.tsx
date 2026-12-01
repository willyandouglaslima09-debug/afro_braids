import type { Metadata } from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://afrobraids-green.vercel.app'),
  title: 'Karleane Bezerra Braids Afro • MIRACEMA/TO',
  description: 'Tranças que valorizam sua beleza e sua história.',
  openGraph: {
    title: 'Karleane Bezerra Braids Afro • MIRACEMA/TO',
    description: 'Tranças que valorizam sua beleza e sua história.',
    url: 'https://afrobraids-green.vercel.app',
    siteName: 'Karleane Bezerra Braids Afro',
    images: [
      {
        url: '/capa-link.jpg',
        width: 1200,
        height: 630,
        alt: 'Karleane Bezerra Braids Afro • MIRACEMA/TO',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Karleane Bezerra Braids Afro • Palmas/TO',
    description: 'Tranças que valorizam sua beleza e sua história.',
    images: ['/capa-link.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="bg-terra-fundo text-areia font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
