import { createContext, useContext, useState, useCallback } from 'react';
const CartContext = createContext(null);
export const CartProvider = ({ children }) => {
    const [cartCount, setCartCount] = useState(0);
    const updateCartCount = useCallback((count) => {
        setCartCount(count);

    }, []);
    const incrementCart = useCallback(() => {
        setCartCount(prev => prev + 1);

    }, []);
    const decrementCart = useCallback(() => {
        setCartCount(prev => Math.max(0, prev - 1));

    }, []);
    const resetCart = useCallback(() => {
        setCartCount(0);

    }, []);
    return (
        <CartContext.Provider value={{ cartCount, updateCartCount, incrementCart, decrementCart, resetCart }}>
            {children}
        </CartContext.Provider>

    );
};
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');

    }
    return context;
};
export default CartContext;