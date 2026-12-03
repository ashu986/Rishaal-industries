import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-serif',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans',
});

export const metadata = {
  title: 'Rishaal Industries | Spirits Manufacturer & Export Partner',
  description:
    'Explore Rishaal Industries’ portfolio of whisky, rum, gin and liqueurs, supported by quality-focused manufacturing and export and distribution partnerships.',
  keywords:
    'spirits manufacturer, liquor manufacturer, whisky, rum, gin, liqueurs, spirits export, liquor distribution, beverage manufacturing',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-dark-luxury text-light">{children}</body>
    </html>
  );
}