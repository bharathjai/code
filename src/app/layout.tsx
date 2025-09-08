
"use client";

import { useEffect } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import './globals.css';
import { UserProvider } from '@/context/UserContext';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  useEffect(() => {
    const handleContextmenu = (e: MouseEvent) => {
        e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
        // Block Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+U
        if (e.ctrlKey || e.metaKey) {
            switch (e.key.toLowerCase()) {
                case 'c':
                case 'v':
                case 'x':
                case 'u':
                    e.preventDefault();
                    break;
            }
        }
    };
    
    document.addEventListener('contextmenu', handleContextmenu);
    document.addEventListener('keydown', handleKeyDown);

    return function cleanup() {
        document.removeEventListener('contextmenu', handleContextmenu);
        document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <html lang="en" className="dark">
      <head>
        <title>BorderlandCoder</title>
        <meta name="description" content="A web-based coding platform for the 'Code in Borderland' event." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&family=Source+Code+Pro:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('font-body antialiased min-h-screen bg-background')}>
        <UserProvider>
            <main className="relative z-10">{children}</main>
            <Toaster />
        </UserProvider>
      </body>
    </html>
  );
}
