
import type { Metadata } from 'next';
import Image from 'next/image';
import './globals.css';
import { UserProvider } from '@/context/UserContext';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';


export const metadata: Metadata = {
  title: 'BorderlandCoder',
  description: 'A web-based coding platform for the "Code in Borderland" event.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&family=Source+Code+Pro:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased min-h-screen bg-background')}>
        <Image
            src="https://picsum.photos/800/1200"
            alt="Deadpool"
            width={800}
            height={1200}
            className="fixed -bottom-1/4 -left-48 w-[40rem] h-auto opacity-20 -z-10"
            data-ai-hint="Deadpool character"
        />
        <Image
            src="https://picsum.photos/800/1200"
            alt="Wolverine"
            width={800}
            height={1200}
            className="fixed -bottom-1/4 -right-48 w-[40rem] h-auto opacity-20 -z-10"
            data-ai-hint="Wolverine character"
        />
        <UserProvider>
            <main className="relative z-10">{children}</main>
            <Toaster />
        </UserProvider>
      </body>
    </html>
  );
}
