import Link from 'next/link';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactSection() {
    return (
        <section className="py-20 bg-gray-50" id="contact-section">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
                    <div className="flex flex-col md:flex-row">
                        {/* Info Sidebar */}
                        <div className="bg-primary p-10 text-white md:w-1/3">
                            <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
                            <p className="text-white/70 mb-8">Reach out to us for any inquiries or support.</p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                                        <Phone className="w-5 h-5 text-accent" />
                                    </div>
                                    <p className="text-sm font-medium">+92 300 1234567</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                                        <Mail className="w-5 h-5 text-accent" />
                                    </div>
                                    <p className="text-sm font-medium">support@eshop.com</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                                        <MapPin className="w-5 h-5 text-accent" />
                                    </div>
                                    <p className="text-sm font-medium">Karachi, Pakistan</p>
                                </div>
                            </div>
                        </div>

                        {/* Summary Content */}
                        <div className="p-10 flex-1 flex flex-col justify-center items-center text-center">
                            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                                <Send className="w-8 h-8 text-accent animate-pulse" />
                            </div>
                            <h3 className="text-2xl font-bold text-primary mb-4">Have a Question?</h3>
                            <p className="text-gray-500 mb-8">
                                Our team is ready to help you with any questions about our products or your orders. Click below to go to our full contact page and send us a message.
                            </p>
                            <Link
                                href="/contact"
                                className="px-10 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all transform hover:scale-105 shadow-xl shadow-primary/20"
                            >
                                Send Message
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
