import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LocalRank Audit | Professional Local SEO Platform',
  description: 'Audit website, Google Business Profile, citations, reviews, local rankings, and technical SEO from one powerful platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#090d16] text-[#f8fafc] font-sans antialiased selection:bg-indigo-500 selection:text-white min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
