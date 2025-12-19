import { createContext, useContext, useState } from "react";
import type { Product } from "../types/product";

interface CartItem {
    product: Product;
    quantity: number;
}

interface CartContextValue {
    items: CartItem[];
    addItem: (product: Product, qty: number) => void;
    increase: (id: number) => void;
    decrease: (id: number) => void;
    totalPrice: number;
    totalCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart должен использоваться внутри CartProvider")
    }
    return context;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);

    const addItem = (product: Product, qty: number) => {
        setItems((prev) => {
            const existing = prev.find((i) => i.product.id === product.id);

            if (existing) {
                return prev.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i)
            }

            return [...prev, { product, quantity: qty }];
        })
    }

    const increase = (id: number) => {
        setItems((prev) => prev.map((i) => i.product.id === id ? { ...i, quantity: i.quantity + 1 } : i))
    }

    const decrease = (id: number) => {
        setItems((prev) => prev.map((i) => i.product.id === id ? { ...i, quantity: i.quantity - 1 } : i).filter((i) => i.quantity > 0))
    }

    const totalPrice = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)

    const totalCount = items.reduce((sum, i) => sum + i.quantity, 0)

    return (
        <CartContext.Provider
        value={{ items, addItem, increase, decrease, totalCount, totalPrice }}>
            {children}
        </CartContext.Provider>
    )
}