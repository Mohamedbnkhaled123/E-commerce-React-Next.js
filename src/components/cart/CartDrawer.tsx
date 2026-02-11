'use client';

import Image from 'next/image';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useCartTotal } from '@/hooks/useCart';

export default function CartDrawer() {
    const { state, dispatch } = useCart();
    const total = useCartTotal();

    if (!state.isOpen) return null;

    const handleIncreaseQty = (id: number, currentQty: number) => {
        dispatch({
            type: 'UPDATE_QUANTITY',
            payload: { id, quantity: currentQty + 1 },
        });
    };

    const handleDecreaseQty = (id: number, currentQty: number) => {
        if (currentQty > 1) {
            dispatch({
                type: 'UPDATE_QUANTITY',
                payload: { id, quantity: currentQty - 1 },
            });
        }
    };

    const handleRemove = (id: number) => {
        dispatch({ type: 'REMOVE_ITEM', payload: id });
    };

    const freeShippingThreshold = 1000;
    const progress = Math.min((total / freeShippingThreshold) * 100, 100);

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300"
                onClick={() => dispatch({ type: 'TOGGLE_CART' })}
            />

            {/* Cart Drawer */}
            <div className={`fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-out ${state.isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="h-full flex flex-col">
                    {/* Header */}
                    <div className="px-6 py-6 border-b flex justify-between items-center bg-gray-50/50">
                        <div className="flex items-center gap-2">
                            <ShoppingBag className="w-5 h-5 text-primary" />
                            <h2 className="text-xl font-bold text-gray-800">Your Cart</h2>
                            <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
                                {state.items.length}
                            </span>
                        </div>
                        <button
                            onClick={() => dispatch({ type: 'TOGGLE_CART' })}
                            className="p-2 hover:bg-gray-200 rounded-full transition-colors group"
                        >
                            <X className="w-6 h-6 text-gray-500 group-hover:text-primary transition-colors" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar">
                        {state.items.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <ShoppingBag className="w-10 h-10 text-gray-300" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-800 mb-2">Your cart is empty</h3>
                                <p className="text-gray-500 mb-8 max-w-[200px]">
                                    Looks like you haven't added anything to your cart yet.
                                </p>
                                <button
                                    onClick={() => dispatch({ type: 'TOGGLE_CART' })}
                                    className="px-8 py-3 bg-primary text-white font-bold rounded-full hover:bg-primary-dark transition-all transform active:scale-95 shadow-lg shadow-primary/20"
                                >
                                    Start Shopping
                                </button>
                            </div>
                        ) : (
                            <div className="p-6 space-y-6">
                                {/* Shipping Progress Bar */}
                                <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                                    <div className="flex justify-between text-xs font-bold mb-2">
                                        <span className="text-primary uppercase tracking-wider">Free Shipping</span>
                                        <span className="text-gray-500">
                                            {total >= freeShippingThreshold ? 'Qualified!' : `$${(freeShippingThreshold - total).toFixed(2)} away`}
                                        </span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-accent transition-all duration-1000 ease-out"
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {state.items.map((item) => (
                                        <div
                                            key={item.id}
                                            className={`relative group bg-white border border-gray-100 rounded-2xl p-4 transition-all hover:shadow-md ${item.isOrdered ? 'opacity-50 ring-1 ring-green-500/50 bg-green-50/10' : ''}`}
                                        >
                                            <div className="flex gap-4">
                                                <div className="relative w-20 h-20 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 group-hover:scale-105 transition-transform">
                                                    <Image
                                                        src={item.image}
                                                        alt={item.title}
                                                        fill
                                                        className="object-contain p-2"
                                                        sizes="80px"
                                                    />
                                                </div>

                                                <div className="flex-1 flex flex-col justify-between">
                                                    <div>
                                                        <div className="flex justify-between items-start gap-2">
                                                            <h4 className="font-bold text-gray-800 text-sm leading-tight line-clamp-2">
                                                                {item.title}
                                                            </h4>
                                                            <button
                                                                onClick={() => handleRemove(item.id)}
                                                                className="text-gray-300 hover:text-red-500 transition-colors"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest mt-1">
                                                            {item.category}
                                                        </p>
                                                    </div>

                                                    <div className="flex items-center justify-between mt-2">
                                                        <p className="font-extrabold text-primary text-base">
                                                            ${item.price}
                                                        </p>

                                                        {item.isOrdered ? (
                                                            <span className="text-[10px] font-black text-green-600 bg-green-100 px-2 py-1 rounded-full animate-pulse">
                                                                ORDERED
                                                            </span>
                                                        ) : (
                                                            <div className="flex items-center bg-gray-100 rounded-lg p-1">
                                                                <button
                                                                    onClick={() => handleDecreaseQty(item.id, item.quantity)}
                                                                    disabled={item.quantity === 1}
                                                                    className="w-6 h-6 rounded-md hover:bg-white text-gray-500 disabled:opacity-30 transition-all flex items-center justify-center"
                                                                >
                                                                    <Minus className="w-3 h-3" />
                                                                </button>
                                                                <span className="text-xs font-bold w-6 text-center text-gray-700">
                                                                    {item.quantity}
                                                                </span>
                                                                <button
                                                                    onClick={() => handleIncreaseQty(item.id, item.quantity)}
                                                                    className="w-6 h-6 rounded-md hover:bg-white text-gray-500 transition-all flex items-center justify-center"
                                                                >
                                                                    <Plus className="w-3 h-3" />
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {!item.isOrdered && (
                                                <button
                                                    onClick={() => dispatch({ type: 'MARK_AS_ORDERED', payload: item.id })}
                                                    className="w-full mt-4 py-2 border-2 border-accent text-accent hover:bg-accent hover:text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all"
                                                >
                                                    Confirm Order
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer Section */}
                    {state.items.length > 0 && (
                        <div className="p-6 bg-gray-50 border-t space-y-4">
                            <div className="space-y-2">
                                <div className="flex justify-between text-gray-500 text-sm">
                                    <span>Subtotal</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-500 text-sm">
                                    <span>Shipping</span>
                                    <span>{total >= freeShippingThreshold ? 'FREE' : '$20.00'}</span>
                                </div>
                                <div className="flex justify-between items-center pt-2">
                                    <span className="text-lg font-bold text-gray-800">Total</span>
                                    <span className="text-2xl font-black text-primary">
                                        ${(total >= freeShippingThreshold ? total : total + 20).toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            <button className="w-full bg-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary-dark transition-all transform active:scale-95 shadow-xl shadow-primary/20 group">
                                Proceed to Checkout
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>

                            <p className="text-[10px] text-center text-gray-400 font-medium">
                                Fast & Secure Checkout • 30 Day Returns
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
