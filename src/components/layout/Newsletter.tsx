'use client';

import { useState } from 'react';
import { Mail, CheckCircle, AlertCircle, Send, Sparkles, Lock, Gift, Zap, Smartphone } from 'lucide-react';

export default function Newsletter() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubscribe = () => {
        const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

        if (!email.trim()) {
            setMessage({ text: 'Please enter your email address', type: 'error' });
            return;
        }

        if (!emailPattern.test(email.trim())) {
            setMessage({ text: 'Please enter a valid @gmail.com email address', type: 'error' });
            return;
        }

        // Simulate loading
        setIsLoading(true);
        setMessage(null);

        setTimeout(() => {
            setIsLoading(false);
            setIsSubscribed(true);
            setMessage({ text: 'Successfully subscribed! Check your inbox for exclusive deals.', type: 'success' });
            setEmail('');
        }, 1500);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !isSubscribed) {
            handleSubscribe();
        }
    };

    return (
        <div className="relative bg-gradient-to-br from-primary via-primary-dark to-primary py-20 overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-accent/10 rounded-full -translate-x-32 -translate-y-32 blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full translate-x-48 translate-y-48 blur-3xl"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    {/* Icon */}
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-accent rounded-full mb-6 shadow-2xl animate-bounce">
                        <Sparkles className="w-10 h-10 text-white" />
                    </div>

                    {/* Heading */}
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                        Stay Updated!
                    </h2>
                    <p className="text-xl text-white/80 mb-8">
                        Subscribe to get exclusive deals, new arrivals, and tech news delivered straight to your inbox.
                    </p>

                    {/* Message Display */}
                    {message && (
                        <div
                            className={`inline-flex items-center gap-3 px-6 py-3 rounded-xl mb-6 font-medium animate-scale-in ${message.type === 'error'
                                ? 'bg-red-500 text-white'
                                : 'bg-green-500 text-white'
                                }`}
                        >
                            {message.type === 'error' ? (
                                <AlertCircle className="w-5 h-5" />
                            ) : (
                                <CheckCircle className="w-5 h-5" />
                            )}
                            <span>{message.text}</span>
                        </div>
                    )}

                    {/* Subscribe Form */}
                    {!isSubscribed ? (
                        <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                            <div className="relative flex-1">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="email"
                                    placeholder="Enter your email (e.g., john@gmail.com)"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder:text-white/60 focus:outline-none focus:border-accent focus:bg-white/20 transition-all backdrop-blur-sm"
                                    disabled={isLoading}
                                />
                            </div>
                            <button
                                onClick={handleSubscribe}
                                disabled={isLoading}
                                className="px-8 py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent-hover transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-accent/30 whitespace-nowrap flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Subscribing...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5" />
                                        Subscribe
                                    </>
                                )}
                            </button>
                        </div>
                    ) : (
                        <div className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 text-white font-bold rounded-xl shadow-2xl animate-scale-in">
                            <CheckCircle className="w-6 h-6" />
                            <span>You're Subscribed!</span>
                            <Sparkles className="w-5 h-5" />
                        </div>
                    )}

                    {/* Privacy Note */}
                    <p className="text-white/60 text-sm mt-6 flex items-center justify-center gap-2">
                        <Lock className="w-4 h-4" />
                        We respect your privacy. Unsubscribe anytime.
                    </p>

                    {/* Benefits */}
                    {!isSubscribed && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
                            {[
                                { icon: Gift, text: 'Exclusive Deals' },
                                { icon: Zap, text: 'Early Access' },
                                { icon: Smartphone, text: 'Tech Updates' }
                            ].map((benefit, idx) => (
                                <div key={idx} className="flex items-center justify-center gap-2 text-white/80">
                                    <benefit.icon className="w-6 h-6" />
                                    <span className="font-medium">{benefit.text}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
