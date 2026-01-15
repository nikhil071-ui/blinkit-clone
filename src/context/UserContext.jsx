import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
    const [addresses, setAddresses] = useState([]);
    const [orders, setOrders] = useState([]);
    const [walletBalance, setWalletBalance] = useState(0);
    const [transactions, setTransactions] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    // Load data from local storage on mount
    useEffect(() => {
        const savedAddresses = localStorage.getItem('blinkit_addresses');
        const savedOrders = localStorage.getItem('blinkit_orders');
        const savedWallet = localStorage.getItem('blinkit_wallet_balance');
        const savedTxns = localStorage.getItem('blinkit_transactions');
        const savedWishlist = localStorage.getItem('blinkit_wishlist');

        if (savedAddresses) setAddresses(JSON.parse(savedAddresses));
        else {
            // seed a default address
            const defaultAddress = {
                id: 1,
                type: 'Home',
                houseNo: '101',
                area: 'Galaxy Apartments, Sector 14',
                city: 'Bangalore',
                pincode: '560102'
            };
            setAddresses([defaultAddress]);
        }

        if (savedOrders) setOrders(JSON.parse(savedOrders));
        if (savedWallet) setWalletBalance(Number(savedWallet));
        if (savedTxns) setTransactions(JSON.parse(savedTxns));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

        setLoading(false);
    }, []);

    // Save data whenever it changes
    useEffect(() => {
        if (!loading) {
            localStorage.setItem('blinkit_addresses', JSON.stringify(addresses));
            localStorage.setItem('blinkit_orders', JSON.stringify(orders));
            localStorage.setItem('blinkit_wallet_balance', walletBalance.toString());
            localStorage.setItem('blinkit_transactions', JSON.stringify(transactions));
            localStorage.setItem('blinkit_wishlist', JSON.stringify(wishlist));
        }
    }, [addresses, orders, walletBalance, transactions, wishlist, loading]);

    const addAddress = (newAddress) => {
        const address = { ...newAddress, id: Date.now() };
        setAddresses(prev => [...prev, address]);
    };

    const removeAddress = (id) => {
        setAddresses(prev => prev.filter(addr => addr.id !== id));
    };

    const placeOrder = (cartItems, total, address) => {
        const newOrder = {
            id: `ORD-${Date.now()}`,
            date: new Date().toISOString(),
            items: cartItems,
            total,
            address,
            status: 'Delivered', // For demo purposes, instant delivery!
            rating: 0
        };
        setOrders(prev => [newOrder, ...prev]);
        return newOrder.id; // Return ID for navigation
    };

    // Wallet Methods
    const addMoney = (amount) => {
        setWalletBalance(prev => prev + amount);
        const txn = {
            id: `TXN-${Date.now()}`,
            date: new Date().toISOString(),
            amount: amount,
            type: 'CREDIT',
            description: 'Money added to wallet'
        };
        setTransactions(prev => [txn, ...prev]);
    };

    const payFromWallet = (amount) => {
        if (walletBalance >= amount) {
            setWalletBalance(prev => prev - amount);
            const txn = {
                id: `TXN-${Date.now()}`,
                date: new Date().toISOString(),
                amount: amount,
                type: 'DEBIT',
                description: 'Payment for order'
            };
            setTransactions(prev => [txn, ...prev]);
            return true;
        }
        return false;
    };

    // Wishlist Methods
    const toggleWishlist = (product) => {
        setWishlist(prev => {
            const exists = prev.find(p => p.id === product.id);
            if (exists) return prev.filter(p => p.id !== product.id);
            return [...prev, product];
        });
    };

    const isInWishlist = (productId) => {
        return wishlist.some(p => p.id === productId);
    };

    return (
        <UserContext.Provider value={{
            addresses, orders, walletBalance, transactions, wishlist,
            addAddress, removeAddress, placeOrder,
            addMoney, payFromWallet,
            toggleWishlist, isInWishlist
        }}>
            {children}
        </UserContext.Provider>
    );
};
