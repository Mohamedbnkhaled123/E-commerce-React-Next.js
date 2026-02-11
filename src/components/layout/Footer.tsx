'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ChevronRight, Laptop, Smartphone, Gamepad2, Monitor } from 'lucide-react';

export default function Footer() {
    const preventDefault = (e: React.MouseEvent) => e.preventDefault();

    const services = [
        { name: 'PS5 Gaming', icon: Gamepad2 },
        { name: 'Computers', icon: Monitor },
        { name: 'Gaming Laptops', icon: Laptop },
        { name: 'Mobile Phones', icon: Smartphone }
    ];

    const socialLinks = [
        { icon: Facebook, color: 'hover:text-blue-600' },
        { icon: Twitter, color: 'hover:text-sky-400' },
        { icon: Instagram, color: 'hover:text-pink-600' },
        { icon: Linkedin, color: 'hover:text-blue-700' }
    ];

    return (
        <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <Link href="/" className="text-2xl font-bold text-primary">
                            <span className="text-accent text-3xl">E</span>
                            Lectronic <span className="text-accent">Shop</span>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                            Your premier destination for high-end electronics and gaming gear. We bring the future to your doorstep.
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social, idx) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={idx}
                                        href="#"
                                        onClick={preventDefault}
                                        className={`w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 transition-all duration-300 border border-gray-100 hover:bg-white hover:shadow-lg ${social.color}`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
                            Useful Links
                            <div className="w-8 h-0.5 bg-accent"></div>
                        </h4>
                        <ul className="space-y-4 text-sm">
                            {['Home', 'About Us', 'Contact Us'].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' us', '')}`}
                                        className="text-gray-500 hover:text-primary hover:translate-x-1 transition-all inline-flex items-center gap-2 group"
                                    >
                                        <ChevronRight className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-all" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services Section */}
                    <div>
                        <h4 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
                            Our Services
                            <div className="w-8 h-0.5 bg-accent"></div>
                        </h4>
                        <ul className="space-y-4 text-sm">
                            {services.map((service) => {
                                const Icon = service.icon;
                                return (
                                    <li key={service.name}>
                                        <a
                                            href="#"
                                            onClick={preventDefault}
                                            className="text-gray-500 hover:text-primary transition-all flex items-center gap-3 group"
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                                                <Icon className="w-4 h-4 text-primary" />
                                            </div>
                                            {service.name}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold text-primary mb-6 flex items-center gap-2">
                            Contact Info
                            <div className="w-8 h-0.5 bg-accent"></div>
                        </h4>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Location</p>
                                    <p className="text-sm text-gray-600">Karachi, Sindh, Pakistan</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center shrink-0">
                                    <Phone className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Phone</p>
                                    <p className="text-sm text-gray-600">+92 300 1234567</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center shrink-0">
                                    <Mail className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Email</p>
                                    <p className="text-sm text-gray-600">support@eshop.com</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} <span className="font-bold text-primary">Electronic Shop</span>. All Rights Reserved
                    </p>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                        Designed By <span className="font-bold text-primary">Mohamed K.A</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
