import { createContext, useContext, useState, useMemo, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const openCart = () => setIsCartOpen(true);
    const closeCart = () => setIsCartOpen(false);

    const [coupon, setCoupon] = useState(null);
    const [discountAmount, setDiscountAmount] = useState(0);

    const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    // Recalculate discount whenever cartTotal changes (if coupon exists)
    useEffect(() => {
        if (coupon) {
            validateAndApplyCoupon(coupon);
        }
    }, [cartTotal]);

    const validateAndApplyCoupon = (couponObj) => {
        if (cartTotal < couponObj.minOrder) {
            setCoupon(null);
            setDiscountAmount(0);
            return;
        }

        let discount = 0;
        if (couponObj.type === 'PERCENTAGE') {
            discount = Math.min((cartTotal * couponObj.value) / 100, couponObj.maxDiscount);
        } else if (couponObj.type === 'FLAT') {
            discount = couponObj.value;
        } else if (couponObj.type === 'DELIVERY') {
            discount = 0; // Handled nicely in UI usually, but lets simpler logic here
        }

        setDiscountAmount(Math.floor(discount));
        setCoupon(couponObj);
    };

    const applyCoupon = (code, allCoupons) => {
        const foundCoupon = allCoupons.find(c => c.code === code.toUpperCase());
        if (!foundCoupon) throw new Error('Invalid Coupon Code');
        if (cartTotal < foundCoupon.minOrder) throw new Error(`Add items worth ₹${foundCoupon.minOrder - cartTotal} more to apply`);

        validateAndApplyCoupon(foundCoupon);
        return foundCoupon;
    };

    const removeCoupon = () => {
        setCoupon(null);
        setDiscountAmount(0);
    };

    const addToCart = (product) => {
        setCartItems(prev => {
            const existingItem = prev.find(item => item.id === product.id);
            if (existingItem) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (productId) => {
        setCartItems(prev => prev.map(item => {
            if (item.id === productId) {
                return { ...item, quantity: item.quantity - 1 };
            }
            return item;
        }).filter(item => item.quantity > 0));
    };

    const clearCart = () => {
        setCartItems([]);
        setCoupon(null);
        setDiscountAmount(0);
    };

    const getItemCount = (productId) => {
        const item = cartItems.find(item => item.id === productId);
        return item ? item.quantity : 0;
    };

    return (
        <CartContext.Provider value={{
            isCartOpen,
            cartItems,
            cartTotal,
            totalItems,
            discountAmount,
            coupon,
            openCart: () => setIsCartOpen(true),
            closeCart: () => setIsCartOpen(false),
            addToCart,
            removeFromCart,
            getItemCount,
            clearCart,
            applyCoupon,
            removeCoupon
        }}>
            {children}
        </CartContext.Provider>
    );
};
