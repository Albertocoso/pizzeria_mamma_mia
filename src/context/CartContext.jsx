import { createContext, useMemo, useState } from "react";
import { pizzaCart } from "../pizzas.js";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(pizzaCart);

    const addToCart = (pizza) => {
        setCart((prev) => {
            const found = prev.find((p) => p.id === pizza.id);

            if (found) {
                return prev.map((p) =>
                    p.id === pizza.id ? { ...p, count: p.count + 1 } : p
                );
            }

            return [...prev, { ...pizza, count: 1 }];
        });
    };

    const increase = (id) => {
        setCart((prev) =>
            prev.map((p) => (p.id === id ? { ...p, count: p.count + 1 } : p))
        );
    };

    const decrease = (id) => {
        setCart((prev) =>
            prev
                .map((p) => (p.id === id ? { ...p, count: p.count - 1 } : p))
                .filter((p) => p.count > 0)
        );
    };

    const total = useMemo(() => {
        return cart.reduce((acc, p) => acc + p.price * p.count, 0);
    }, [cart]);

    return (
        <CartContext.Provider value={{ cart, addToCart, increase, decrease, total }}>
            {children}
        </CartContext.Provider>
    );
};
