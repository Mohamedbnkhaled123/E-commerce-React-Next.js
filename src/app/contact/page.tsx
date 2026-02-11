'use client';

import { useState } from 'react';
import Newsletter from '@/components/layout/Newsletter';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const [errors, setErrors] = useState({
        email: false,
        phone: false
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = () => {
        setErrors({ email: false, phone: false });
        let hasError = false;
        const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

        if (!formData.name || !formData.email || !formData.phone || !formData.message) {
            alert('Please fill all required fields');
            return;
        }

        if (!emailPattern.test(formData.email.trim())) {
            setErrors(prev => ({ ...prev, email: true }));
            hasError = true;
        }

        if (formData.phone.length < 6) {
            setErrors(prev => ({ ...prev, phone: true }));
            hasError = true;
        }

        if (hasError) return;

        setIsSubmitted(true);
        setTimeout(() => {
            setFormData({ name: '', email: '', phone: '', message: '' });
            setIsSubmitted(false);
        }, 3000);
    };

    const contactInfo = [
        {
            icon: Phone,
            title: 'Phone',
            value: '+92 300 1234567',
            color: 'from-blue-500 to-blue-600'
        },
        {
            icon: Mail,
            title: 'Email',
            value: 'support@electronicshop.com',
            color: 'from-purple-500 to-purple-600'
        },
        {
            icon: MapPin,
            title: 'Address',
            value: 'Karachi, Sindh, Pakistan',
            color: 'from-pink-500 to-pink-600'
        }
    ];

    return (
        <>
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-6xl font-black text-primary mb-4 animate-fade-in">
                        Get In <span className="text-accent">Touch</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-16">
                {/* Contact Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {contactInfo.map((info, index) => {
                        const Icon = info.icon;
                        return (
                            <div
                                key={index}
                                className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
                            >
                                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${info.color} rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500`}></div>

                                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${info.color} rounded-xl mb-4 shadow-lg`}>
                                    <Icon className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{info.title}</h3>
                                <p className="text-gray-600">{info.value}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Contact Form */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full -translate-y-32 translate-x-32"></div>
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-full translate-y-24 -translate-x-24"></div>

                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold text-center text-primary mb-2">Send us a Message</h2>
                            <div className="w-20 h-1 bg-accent mx-auto mb-8"></div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Your Name *</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        placeholder="john@gmail.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className={`w-full px-4 py-3 rounded-xl border-2 ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:border-primary focus:outline-none transition-colors`}
                                    />
                                    {errors.email && (
                                        <div className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" /> Please use a valid @gmail.com address
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
                                    <input
                                        type="tel"
                                        placeholder="+92 300 1234567"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className={`w-full px-4 py-3 rounded-xl border-2 ${errors.phone ? 'border-red-500' : 'border-gray-200'} focus:border-primary focus:outline-none transition-colors`}
                                    />
                                    {errors.phone && (
                                        <div className="text-red-500 text-xs mt-1 flex items-center gap-1">
                                            <AlertCircle className="w-3 h-3" /> Phone number must be at least 6 digits
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Your Message *</label>
                                <textarea
                                    rows={5}
                                    placeholder="Tell us how we can help you..."
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors resize-none"
                                ></textarea>
                            </div>

                            <div className="text-center">
                                {isSubmitted ? (
                                    <div className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 text-white font-bold rounded-xl shadow-lg animate-scale-in">
                                        <CheckCircle className="w-6 h-6" />
                                        Message Sent Successfully!
                                    </div>
                                ) : (
                                    <button
                                        onClick={handleSubmit}
                                        className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all transform active:scale-95 shadow-xl shadow-primary/30"
                                    >
                                        <Send className="w-5 h-5" />
                                        Send Message
                                    </button>
                                )}
                            </div>

                            <p className="text-center text-gray-500 text-sm mt-6">
                                We typically respond within 24 hours
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Newsletter />
        </>
    );
}
