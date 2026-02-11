import ProductList from '@/components/product/ProductList';
import Features from '@/components/layout/Features';
import AboutSection from '@/components/layout/AboutSection';
import ContactSection from '@/components/layout/ContactSection';
import Newsletter from '@/components/layout/Newsletter';
import Image from 'next/image';

export default function HomePage() {
    return (
        <>
            {/* Hero Section */}
            <section className="bg-gray-100 py-12 md:py-20 overflow-hidden">
                <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
                    <div className="flex-1 text-center md:text-left animate-slide-in">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-primary mb-4 leading-tight">
                            Electronic <span className="text-accent">Products</span>
                            <br className="hidden md:block" />
                            Up To <span className="bg-accent text-white px-2 rounded-lg">50%</span> Off
                        </h1>
                        <p className="text-gray-600 mb-8 text-lg md:text-xl font-medium max-w-lg mx-auto md:mx-0">
                            Discover the future of tech with our premium electronic collection. Quality products and unbeatable prices.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <button className="px-10 py-4 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all duration-300 font-bold shadow-xl shadow-primary/20 transform hover:-translate-y-1 active:scale-95">
                                Shop Now
                            </button>
                            <button className="px-10 py-4 border-2 border-primary text-primary rounded-xl hover:bg-primary hover:text-white transition-all duration-300 font-bold">
                                View Deals
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 relative h-[300px] sm:h-[400px] md:h-[500px] w-full animate-fade-in">
                        <div className="absolute inset-0 bg-accent/10 rounded-full blur-3xl -z-10 transform scale-75"></div>
                        <Image
                            src="/images/background.png"
                            alt="Electronics Banner"
                            fill
                            priority
                            className="object-contain transform hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <Features />

            {/* Products Section */}
            <div className="bg-white">
                <ProductList />
            </div>

            {/* About Section */}
            <AboutSection />

            {/* Contact Section */}
            <ContactSection />

            {/* Newsletter Section */}
            <Newsletter />
        </>
    );
}
