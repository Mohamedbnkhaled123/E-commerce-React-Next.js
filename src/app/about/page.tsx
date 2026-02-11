'use client';

import Image from 'next/image';
import { useState } from 'react';
import Features from '@/components/layout/Features';
import Newsletter from '@/components/layout/Newsletter';
import { Award, Target, Users, TrendingUp, Sparkles, Heart, Rocket } from 'lucide-react';

export default function AboutPage() {
    const [isExpanded, setIsExpanded] = useState(false);

    const stats = [
        { icon: Users, value: '50K+', label: 'Happy Customers' },
        { icon: Award, value: '10+', label: 'Years Experience' },
        { icon: TrendingUp, value: '99%', label: 'Satisfaction Rate' },
        { icon: Target, value: '24/7', label: 'Customer Support' },
    ];

    return (
        <>
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-6xl font-black text-primary mb-4 animate-fade-in">
                        About <span className="text-accent">Electronic Shop</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Your trusted partner for premium electronics since 2014
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-16">
                {/* Story Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                    <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl group">
                        <Image
                            src="/images/background.png"
                            alt="About Us"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold text-primary mb-6">Our Story</h2>
                        <div className="w-20 h-1 bg-accent mb-6"></div>
                        <p className="text-gray-600 mb-4 leading-relaxed text-lg">
                            Welcome to <strong className="text-primary">Electronic Shop</strong>, where innovation meets excellence.
                            We've been revolutionizing the electronics industry by providing cutting-edge technology
                            solutions to customers worldwide.
                        </p>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Our mission is to make premium electronics accessible to everyone while maintaining
                            the highest standards of quality and customer service. From smartphones to smart homes,
                            we're here to power your digital lifestyle.
                            {isExpanded && (
                                <span className="block mt-4">
                                    We believe in building lasting relationships with our customers through
                                    transparency, reliability, and continuous innovation. Every product we offer
                                    is carefully selected to ensure it meets our rigorous quality standards.
                                </span>
                            )}
                        </p>
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-105"
                        >
                            {isExpanded ? 'Show Less ↑' : 'Read More →'}
                        </button>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-12 mb-20 shadow-2xl">
                    <h2 className="text-3xl font-bold text-white text-center mb-12">
                        Our Achievements
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <div
                                    key={index}
                                    className="text-center transform hover:scale-110 transition-transform duration-300"
                                >
                                    <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4 shadow-lg">
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-4xl font-black text-accent mb-2">{stat.value}</h3>
                                    <p className="text-white/80 font-medium">{stat.label}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Values Section */}
                <div className="mb-20">
                    <h2 className="text-4xl font-bold text-center text-primary mb-4">Our Core Values</h2>
                    <div className="w-24 h-1 bg-accent mx-auto mb-12"></div>


                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Quality First',
                                desc: 'Every product undergoes rigorous testing to ensure it meets international standards.',
                                icon: Sparkles,
                                color: 'text-yellow-500'
                            },
                            {
                                title: 'Customer Focus',
                                desc: 'Your satisfaction is our priority. We listen, adapt, and continuously improve.',
                                icon: Heart,
                                color: 'text-red-500'
                            },
                            {
                                title: 'Innovation',
                                desc: 'We stay ahead of technology trends to bring you the latest and greatest products.',
                                icon: Rocket,
                                color: 'text-blue-500'
                            }
                        ].map((value, idx) => {
                            const Icon = value.icon;
                            return (
                                <div
                                    key={idx}
                                    className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-accent group"
                                >
                                    <div className="mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">
                                        <Icon className={`w-12 h-12 ${value.color}`} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-primary mb-3">{value.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{value.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <Features />
            <Newsletter />
        </>
    );
}
