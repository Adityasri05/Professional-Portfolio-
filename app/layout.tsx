import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://adityasrivastav.dev'),
  title: 'Aditya Srivastav — Software Engineer | AI/ML & Full-Stack Developer',
  description:
    'Portfolio of Aditya Srivastav, a Computer Science student building AI-powered products, full-stack applications and practical software solutions.',
  keywords: [
    'Aditya Srivastav',
    'Software Engineer',
    'AI/ML',
    'Full-Stack Developer',
    'FastAPI',
    'Next.js',
    'Gemini AI',
    'Hirevium',
    'SRMCEM',
    'GDG on Campus',
    'LeetCode'
  ],
  authors: [{ name: 'Aditya Srivastav', url: 'https://github.com/Adityasri05' }],
  creator: 'Aditya Srivastav',
  openGraph: {
    title: 'Aditya Srivastav — Software Engineer | AI/ML & Full-Stack Developer',
    description:
      'Portfolio of Aditya Srivastav, a Computer Science student building AI-powered products, full-stack applications and practical software solutions.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Aditya Srivastav Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aditya Srivastav — Software Engineer | AI/ML & Full-Stack Developer',
    description:
      'Portfolio of Aditya Srivastav, a Computer Science student building AI-powered products, full-stack applications and practical software solutions.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.className} min-h-screen selection:bg-[#C7FF3D] selection:text-black`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
