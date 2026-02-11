'use client';

import Link from 'next/link';
import { ShoppingBag, User, ArrowUp, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useCartCount } from '@/hooks/useCart';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const { dispatch } = useCart();
    const cartCount = useCartCount();
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowScrollTop(true);
            } else {
                setShowScrollTop(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            {/* Top Navbar */}
            <div className="flex justify-between items-center px-4 py-2 sm:py-3 border-b">
                <p className="text-xs sm:text-sm font-medium hidden min-[500px]:block">WELCOME TO OUR SHOP</p>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => dispatch({ type: 'TOGGLE_CART' })}
                        className="relative p-2 bg-primary rounded-full hover:bg-primary-light transition-colors"
                    >
                        <ShoppingBag className="w-5 h-5 text-white" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary-dark text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </button>
                    <Link
                        href="/login"
                        className="hidden sm:flex items-center gap-1 text-sm hover:text-primary transition-colors"
                    >
                        <User className="w-4 h-4" />
                        Login
                    </Link>
                    <Link
                        href="/register"
                        className="hidden sm:flex items-center gap-1 text-sm hover:text-primary transition-colors"
                    >
                        <User className="w-4 h-4" />
                        Register
                    </Link>
                    {/* Simple User Icon for Mobile only */}
                    <Link href="/login" className="sm:hidden text-gray-700 p-1">
                        <User className="w-5 h-5" />
                    </Link>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className="bg-primary px-4 py-4 sticky top-0 z-50 shadow-md">
                <div className="container mx-auto flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold text-white">
                        <span className="text-accent text-3xl">E</span>
                        Lectronic <span className="text-accent">Shop</span>
                    </Link>

                    <div className="hidden md:flex gap-6 items-center">
                        <Link href="/" className="text-white hover:text-accent transition-colors">
                            Home
                        </Link>
                        <Link href="/about" className="text-white hover:text-accent transition-colors">
                            About
                        </Link>
                        <Link href="/contact" className="text-white hover:text-accent transition-colors">
                            Contact
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden pt-4 pb-2 border-t border-white/10 mt-4 animate-slide-down">
                        <div className="flex flex-col gap-4">
                            <Link
                                href="/"
                                className="text-white hover:text-accent font-medium px-2 py-1"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                href="/about"
                                className="text-white hover:text-accent font-medium px-2 py-1"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                About
                            </Link>
                            <Link
                                href="/contact"
                                className="text-white hover:text-accent font-medium px-2 py-1"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Contact
                            </Link>
                            <div className="h-px bg-white/10 my-2"></div>
                            <Link
                                href="/login"
                                className="text-white hover:text-accent font-medium px-2 py-1 flex items-center gap-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <User className="w-4 h-4" /> Login
                            </Link>
                            <Link
                                href="/register"
                                className="text-white hover:text-accent font-medium px-2 py-1 flex items-center gap-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <User className="w-4 h-4" /> Register
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* Scroll to Top Button */}
            {showScrollTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 p-3 bg-primary text-white rounded-full shadow-lg hover:bg-primary-dark transition-all duration-300 z-50 animate-fade-in"
                    aria-label="Scroll to top"
                >
                    <ArrowUp className="w-6 h-6" />
                </button>
            )}
        </>
    );
}
