import { Search, ShoppingCart, MapPin, ChevronDown, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect, useRef } from 'react';
import { products, categories } from '../data/mockData';
import { Link } from 'react-router-dom';

const Header = () => {
    const { cartTotal, totalItems, openCart } = useCart();
    const { user, logout } = useAuth();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState({ products: [], categories: [] });
    const [isOpen, setIsOpen] = useState(false);
    const searchRef = useRef(null);

    // Search Logic
    useEffect(() => {
        if (query.trim().length === 0) {
            setResults({ products: [], categories: [] });
            setIsOpen(false);
            return;
        }

        const lowerQuery = query.toLowerCase();

        // Smart Filter: Search in Name, Category, or Keywords
        const filteredProducts = products.filter(p =>
            p.name.toLowerCase().includes(lowerQuery)
        ).slice(0, 5); // Limit to top 5

        const filteredCategories = categories.filter(c =>
            c.name.toLowerCase().includes(lowerQuery)
        ).slice(0, 3); // Limit to top 3

        setResults({ products: filteredProducts, categories: filteredCategories });
        setIsOpen(true);
    }, [query]);

    // Close on Click Outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const clearSearch = () => {
        setQuery('');
        setIsOpen(false);
    };

    return (
        <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.05)]">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-3.5 flex items-center gap-4 md:gap-8">
                {/* Logo */}
                <Link to="/" className="flex flex-col border-r-2 border-gray-100 pr-6 cursor-pointer hover:opacity-90 transition-opacity">
                    <h1 className="text-3xl lg:text-4xl font-extrabold text-[#F8CB46] tracking-tighter leading-none" style={{ textShadow: '0.5px 0.5px 0px rgba(0,0,0,0.05)' }}>
                        blink<span className="text-[#0C831F]">it</span>
                    </h1>
                </Link>

                {/* Location - Hidden on small mobile */}
                <div className="hidden md:flex flex-col min-w-[160px] cursor-pointer hover:bg-gray-50 p-2 rounded-xl -ml-2 transition-colors">
                    <h2 className="text-lg font-extrabold text-gray-800 flex items-center gap-1 leading-tight">
                        Delivery in 8 minutes
                    </h2>
                    <div className="text-sm font-medium text-gray-500 flex items-center gap-1 overflow-hidden whitespace-nowrap text-ellipsis max-w-[200px]">
                        Bangalore, India <ChevronDown className="w-4 h-4 text-gray-400" />
                    </div>
                </div>

                {/* Search Bar Container */}
                <div className="flex-1 max-w-[700px] relative" ref={searchRef}>
                    <div className="relative flex items-center bg-[#F8F8F8] border border-transparent rounded-xl overflow-hidden focus-within:bg-white focus-within:border-gray-200 focus-within:shadow-md transition-all duration-300 z-50">
                        <div className="pl-4">
                            <Search className="w-5 h-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => query.length > 0 && setIsOpen(true)}
                            placeholder="Search 'milk'"
                            className="w-full py-3.5 px-4 bg-transparent outline-none text-gray-700 placeholder:text-gray-400 font-medium"
                        />
                        {query && (
                            <button onClick={clearSearch} className="pr-4 hover:text-gray-600 text-gray-400 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    {/* Live Search Results Dropdown */}
                    {isOpen && (
                        <div className="absolute top-14 left-0 w-full bg-white rounded-2xl shadow-xl border border-gray-100 max-h-[70vh] overflow-y-auto overflow-x-hidden z-[60] animate-in fade-in slide-in-from-top-2 duration-200">
                            {results.categories.length === 0 && results.products.length === 0 ? (
                                <div className="p-8 text-center text-gray-500 flex flex-col items-center">
                                    <Search className="w-12 h-12 opacity-20 mb-3" />
                                    <p>No results found for "{query}"</p>
                                </div>
                            ) : (
                                <div className="py-2">
                                    {/* Categories Section */}
                                    {results.categories.length > 0 && (
                                        <div className="mb-2">
                                            <h3 className="text-xs font-bold text-gray-400 uppercase px-4 py-2">Categories</h3>
                                            {results.categories.map(cat => (
                                                <Link
                                                    to={`/category/${cat.id}`}
                                                    key={cat.id}
                                                    onClick={clearSearch}
                                                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                                                >
                                                    <img src={cat.image} alt={cat.name} className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                                                    <span className="font-medium text-gray-800">{cat.name}</span>
                                                </Link>
                                            ))}
                                        </div>
                                    )}

                                    {/* Products Section */}
                                    {results.products.length > 0 && (
                                        <div>
                                            <h3 className="text-xs font-bold text-gray-400 uppercase px-4 py-2">Products</h3>
                                            {results.products.map(prod => (
                                                <div
                                                    key={prod.id}
                                                    className="flex items-center gap-3 px-4 py-3 hover:bg-green-50/50 cursor-pointer transition-colors group"
                                                    onClick={() => {
                                                        // In a real app we might navigate to product details
                                                        // For now, we'll just log or could open modal
                                                        console.log("Navigating to product", prod.name);
                                                        // We could clear search, but maybe user wants to see more?
                                                        // Let's clear search to simulate navigation
                                                        // clearSearch(); 
                                                    }}
                                                >
                                                    <div className="w-12 h-12 border border-gray-100 rounded-lg p-1 bg-white shrink-0">
                                                        <img src={prod.image} alt={prod.name} className="w-full h-full object-contain" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="text-sm font-medium text-gray-800 group-hover:text-blinkit-green transition-colors">{prod.name}</h4>
                                                        <p className="text-xs text-gray-500">{prod.weight} • ₹{prod.price}</p>
                                                    </div>
                                                    <button className="text-xs font-bold text-blinkit-green border border-blinkit-green px-3 py-1 rounded-lg hover:bg-blinkit-green hover:text-white transition-colors">
                                                        ADD
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Login / User Menu */}
                {user ? (
                    <div className="hidden md:flex flex-col items-end text-sm leading-tight group relative">
                        <span className="font-bold text-gray-800">{user.name}</span>
                        <span className="text-gray-500 cursor-pointer hover:text-black hover:underline" onClick={logout}>Logout</span>
                    </div>
                ) : (
                    <Link to="/login" className="hidden md:block text-lg font-medium text-gray-700 cursor-pointer hover:text-gray-900 transition-colors">
                        Login
                    </Link>
                )}

                {/* Cart Button */}
                <div
                    onClick={openCart}
                    className={`${totalItems > 0 ? 'bg-[#0C831F] hover:bg-[#0B6E19]' : 'bg-[#0C831F]'} text-white rounded-xl flex items-center gap-2 px-4 py-3 cursor-pointer font-bold transition-all min-w-[110px] justify-center active:scale-95 shadow-lg shadow-green-900/10`}
                >
                    {totalItems > 0 ? (
                        <>
                            <div className="flex flex-col items-start leading-none gap-0.5">
                                <span className="text-[11px] font-bold uppercase tracking-wide opacity-90">{totalItems} items</span>
                                <span className="text-sm shadow-black">₹{cartTotal}</span>
                            </div>
                            <div className="flex items-center gap-1.5 ml-auto">
                                <span className="text-sm font-bold">View Cart</span>
                                <ShoppingCart className="w-4 h-4 fill-white" />
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-2">
                            <ShoppingCart className="w-5 h-5" />
                            <span>My Cart</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Header;
