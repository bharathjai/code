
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
        <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
            >
                <source src="https://cdn.pixabay.com/video/2024/05/23/212450-945952449_large.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div className="absolute top-0 left-0 w-full h-full bg-black/70"></div>
        </div>

        <UserProvider>
            <main className="relative z-10">{children}</main>
            <Toaster />
        </UserProvider>
      </body>
    </html>
  );
}
