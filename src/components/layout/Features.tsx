import { ShoppingBag, RotateCcw, Truck, ThumbsUp } from 'lucide-react';

export default function Features() {
    const features = [
        {
            icon: ShoppingBag,
            title: 'Free Shipping',
            desc: 'On order over $1000',
        },
        {
            icon: RotateCcw,
            title: 'Free Returns',
            desc: 'Within 30 days',
        },
        {
            icon: Truck,
            title: 'Fast Delivery',
            desc: 'World Wide',
        },
        {
            icon: ThumbsUp,
            title: 'Big Choice',
            desc: 'Of products',
        },
    ];

    return (
        <section className="container mx-auto px-4 py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {features.map((feature, idx) => (
                    <div key={idx} className="flex flex-col items-center group">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                            <feature.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="font-bold mb-2">{feature.title}</h3>
                        <p className="text-sm text-gray-600">{feature.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
