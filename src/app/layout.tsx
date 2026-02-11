import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import { ToastProvider } from '@/components/ui/Toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Electronic Shop - Best Electronics Online',
    description: 'Shop the latest electronics with up to 50% off',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <CartProvider>
                    <ToastProvider>
                        <Navbar />
                        <CartDrawer />
                        <main className="min-h-screen">
                            {children}
                        </main>
                        <Footer />
                    </ToastProvider>
                </CartProvider>
            </body>
        </html>
    );
}
