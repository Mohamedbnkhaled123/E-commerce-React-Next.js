'use client';

import Image from 'next/image';
import { X, ShoppingCart, Star } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/ui/Toast';

interface ProductModalProps {
    product: Product;
    isOpen: boolean;
    onClose: () => void;
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
    const { dispatch } = useCart();
    const { showToast } = useToast();

    if (!isOpen) return null;

    const handleAddToCart = () => {
        dispatch({ type: 'ADD_ITEM', payload: product });
        showToast(`Added ${product.title} to cart`, 'success');
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div
                className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-10"
                >
                    <X className="w-5 h-5 text-gray-600" />
                </button>

                <div className="flex flex-col md:flex-row h-full max-h-[90vh] overflow-y-auto">
                    {/* Product Image */}
                    <div className="relative w-full md:w-1/2 h-64 md:h-auto bg-gray-50 flex items-center justify-center p-8">
                        <div className="relative w-full h-full">
                            <Image
                                src={product.image}
                                alt={product.title}
                                fill
                                className="object-contain"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                priority
                            />
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
                        <div className="mb-4">
                            <span className="inline-block px-3 py-1 bg-accent/20 text-accent font-bold text-xs rounded-full uppercase tracking-wider mb-2">
                                {product.category}
                            </span>
                            <h2 className="text-2xl font-bold text-primary mb-2 leading-tight">
                                {product.title}
                            </h2>
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-4 h-4 ${i < product.rating ? 'fill-accent text-accent' : 'text-gray-300'}`}
                                    />
                                ))}
                            </div>
                        </div>

                        <p className="text-gray-600 mb-6 leading-relaxed">
                            {product.description}
                            <br /><br />
                            This high-quality electronic product is designed for efficiency and style. Perfect for modern living and tech enthusiasts.
                        </p>

                        <div className="flex items-center justify-between mt-auto pt-6 border-t">
                            <span className="text-3xl font-bold text-primary">${product.price}</span>
                            <button
                                onClick={handleAddToCart}
                                className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary-dark transition-all transform active:scale-95 shadow-lg shadow-primary/20"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
