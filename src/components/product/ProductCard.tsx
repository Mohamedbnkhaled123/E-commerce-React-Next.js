'use client';

import Image from 'next/image';
import { Star, ShoppingCart, Info } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/ui/Toast';
import { useState } from 'react';
import ProductModal from './ProductModal';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { dispatch } = useCart();
    const { showToast } = useToast();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddToCart = () => {
        dispatch({ type: 'ADD_ITEM', payload: product });
        showToast(`Added ${product.title} to cart`, 'success');
    };

    return (
        <>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 relative group">
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>

                <div className="p-4">
                    <h3 className="text-lg font-semibold text-center mb-1 truncate">{product.title}</h3>
                    <p className="text-xs text-gray-400 text-center mb-3 uppercase tracking-wider">{product.category}</p>

                    {/* Star Rating */}
                    <div className="flex justify-center gap-1 mb-4">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={`w-3 h-3 ${i < product.rating ? 'fill-accent text-accent' : 'text-gray-200'}`}
                            />
                        ))}
                    </div>

                    {/* Price and Actions */}
                    <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-primary">${product.price}</span>
                        <div className="flex gap-2">
                            <button
                                onClick={handleAddToCart}
                                className="p-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-all transform active:scale-90 shadow-md"
                                aria-label="Add to cart"
                            >
                                <ShoppingCart className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="p-2 bg-accent text-white rounded-full hover:bg-accent-hover transition-all transform active:scale-90 shadow-md"
                                aria-label="Product info"
                            >
                                <Info className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <ProductModal
                product={product}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
