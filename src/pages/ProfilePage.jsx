import { useAuth } from '../context/AuthContext';
import { useUser } from '../context/UserContext';
import { User, MapPin, ShoppingBag, Wallet, Heart, LogOut, ChevronRight, Phone, Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ProfilePage = () => {
    const { user, logout } = useAuth();
    const { walletBalance, orders, wishlist, addresses } = useUser();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                    <User className="w-12 h-12 text-gray-400" />
                </div>
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Not Logged In</h2>
                    <p className="text-gray-500">Please login to view your profile and manage updated.</p>
                </div>
                <Link to="/login" className="px-8 py-3 bg-blinkit-green text-white rounded-xl font-bold hover:bg-green-700 transition-colors">
                    Login Now
                </Link>
            </div>
        );
    }

    const menuItems = [
        { icon: ShoppingBag, label: 'My Orders', value: `${orders.length} orders`, link: '/orders' },
        { icon: Wallet, label: 'Wallet', value: `₹${walletBalance.toFixed(2)}`, link: '/wallet' },
        { icon: MapPin, label: 'Saved Addresses', value: `${addresses.length} saved`, link: '/addresses' },
        { icon: Heart, label: 'My Wishlist', value: `${wishlist.length} items`, link: '/wishlist' },
    ];

    return (
        <div className="max-w-4xl mx-auto pt-8 px-4 md:px-8 pb-12">
            <h1 className="text-2xl font-bold text-gray-800 mb-8">My Profile</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: User Info */}
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-blinkit-green mb-4 text-3xl font-bold">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                        <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                            <Mail size={14} /> {user.email}
                        </div>
                        {/* Mock mobile number since we don't capture it yet */}
                        <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                            <Phone size={14} /> +91 98765 43210
                        </div>

                        <button
                            onClick={handleLogout}
                            className="mt-6 flex items-center gap-2 text-red-500 font-bold bg-red-50 px-6 py-2 rounded-lg hover:bg-red-100 transition-colors w-full justify-center"
                        >
                            <LogOut size={16} /> Logout
                        </button>
                    </div>
                </div>

                {/* Right Column: Menu Grid */}
                <div className="md:col-span-2">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        {menuItems.map((item, index) => (
                            <Link
                                key={item.label}
                                to={item.link}
                                className={`flex items-center justify-between p-6 hover:bg-gray-50 transition-colors cursor-pointer ${index !== menuItems.length - 1 ? 'border-b border-gray-50' : ''}`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600">
                                        <item.icon size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800">{item.label}</h3>
                                        <p className="text-xs text-gray-500 font-medium">{item.value}</p>
                                    </div>
                                </div>
                                <ChevronRight className="text-gray-400" size={20} />
                            </Link>
                        ))}
                    </div>

                    <div className="mt-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white flex items-center justify-between shadow-lg shadow-indigo-200">
                        <div>
                            <h3 className="font-bold text-lg mb-1">Join Blinkit Gold</h3>
                            <p className="text-indigo-100 text-sm opacity-90">Free delivery on all orders above ₹99</p>
                        </div>
                        <button className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-bold hover:bg-indigo-50 transition-colors">
                            Explore
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
