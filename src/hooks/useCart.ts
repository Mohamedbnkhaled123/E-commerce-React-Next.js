import { useCart } from '@/context/CartContext';
import { CartItem } from '@/types';

export function useCartCount() {
    const { state } = useCart();
    return state.items.reduce((sum: number, item: CartItem) => sum + item.quantity, 0);
}

export function useCartTotal() {
    const { state } = useCart();
    return state.items.reduce((sum: number, item: CartItem) => sum + item.price * item.quantity, 0);
}
