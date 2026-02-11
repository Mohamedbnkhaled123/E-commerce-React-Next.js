import Image from 'next/image';
import Link from 'next/link';
import { Award, Target, Users, TrendingUp } from 'lucide-react';

export default function AboutSection() {
    const stats = [
        { icon: Users, value: '50K+', label: 'Happy Customers' },
        { icon: Award, value: '10+', label: 'Years Experience' },
        { icon: TrendingUp, value: '99%', label: 'Satisfaction Rate' },
        { icon: Target, value: '24/7', label: 'Support' },
    ];

    return (
        <section className="py-20 bg-white overflow-hidden" id="about-section">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image Side */}
                    <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl group">
                        <Image
                            src="/images/background.png"
                            alt="About Our Shop"
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-60"></div>
                    </div>

                    {/* Content Side */}
                    <div>
                        <h2 className="text-4xl font-bold text-primary mb-6">
                            Who We <span className="text-accent">Are</span>
                        </h2>
                        <div className="w-20 h-1 bg-accent mb-6"></div>
                        <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                            We are your trusted partner for premium electronics since 2014. Our mission is to make cutting-edge technology accessible to everyone without compromising on quality or service.
                        </p>

                        <div className="grid grid-cols-2 gap-6 mb-8">
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                    <div key={index} className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                            <Icon className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-primary">{stat.value}</h4>
                                            <p className="text-xs text-gray-500">{stat.label}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <Link
                            href="/about"
                            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary-dark transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
                        >
                            Read Full Story →
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
