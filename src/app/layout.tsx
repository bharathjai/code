import type { Metadata } from 'next';
import './globals.css';
import { UserProvider } from '@/context/UserContext';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import Image from 'next/image';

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
        <div className="relative h-full w-full">
            <Image
              src="https://picsum.photos/1920/1080"
              alt="Hero Background"
              fill
              className="object-cover -z-10"
              data-ai-hint="deadpool wolverine"
            />
            <div className="absolute inset-0 bg-black/60 -z-10" />
            <div className="relative z-10">
                <UserProvider>
                    {children}
                    <Toaster />
                </UserProvider>
            </div>
        </div>
      </body>
    </html>
  );
}
