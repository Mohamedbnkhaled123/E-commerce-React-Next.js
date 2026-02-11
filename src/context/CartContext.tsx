'use client';

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { CartState, CartAction, Product, CartItem } from '@/types';

const CartContext = createContext<{
    state: CartState;
    dispatch: React.Dispatch<CartAction>;
} | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
        case 'ADD_ITEM': {
            const existingItem = state.items.find(item => item.id === action.payload.id);

            if (existingItem) {
                // Item exists, increase quantity (DRY principle - single source for quantity logic)
                return {
                    ...state,
                    items: state.items.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }

            // New item, add with quantity 1
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1, isOrdered: false }],
            };
        }

        case 'REMOVE_ITEM':
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload),
            };

        case 'UPDATE_QUANTITY': {
            const { id, quantity } = action.payload;
            if (quantity < 1) return state; // KISS principle - prevent invalid quantity

            return {
                ...state,
                items: state.items.map(item =>
                    item.id === id ? { ...item, quantity } : item
                ),
            };
        }

        case 'MARK_AS_ORDERED':
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload ? { ...item, isOrdered: true } : item
                ),
            };

        case 'TOGGLE_CART':
            return {
                ...state,
                isOpen: !state.isOpen,
            };

        case 'CLEAR_CART':
            return {
                ...state,
                items: [],
            };

        default:
            return state;
    }
};

const CART_STORAGE_KEY = 'cart_items';

export function CartProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(cartReducer, {
        items: [],
        isOpen: false,
    });

    // Load cart from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem(CART_STORAGE_KEY);
        if (stored) {
            try {
                const items = JSON.parse(stored);
                items.forEach((item: CartItem) => {
                    dispatch({ type: 'ADD_ITEM', payload: item });
                });
            } catch (e) {
                console.error('Failed to parse cart from localStorage');
            }
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    }, [state.items]);

    return (
        <CartContext.Provider value={{ state, dispatch }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
}
