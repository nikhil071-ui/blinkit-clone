import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import ProductSection from '../components/ProductSection';
import { Link } from 'react-router-dom';
import { User, Wallet, ShoppingBag, Heart, MapPin, Gift } from 'lucide-react';

const HomePage = () => {
    return (
        <div className="max-w-[1280px] mx-auto pt-6 px-4 md:px-6 lg:px-8 space-y-12 min-h-[calc(100vh-400px)]">
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                <Hero />
            </section>

            {/* Quick Links Section */}
            <section className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100/50">
                <h3 className="font-bold text-gray-800 mb-4 text-lg">Your Shortcuts</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    <Link to="/profile" className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                            <User size={20} />
                        </div>
                        <span className="text-sm font-bold text-gray-700">Profile</span>
                    </Link>
                    <Link to="/wallet" className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                        <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                            <Wallet size={20} />
                        </div>
                        <span className="text-sm font-bold text-gray-700">Wallet</span>
                    </Link>
                    <Link to="/orders" className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                        <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center">
                            <ShoppingBag size={20} />
                        </div>
                        <span className="text-sm font-bold text-gray-700">Orders</span>
                    </Link>
                    <Link to="/wishlist" className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                        <div className="w-10 h-10 bg-pink-50 text-pink-600 rounded-full flex items-center justify-center">
                            <Heart size={20} />
                        </div>
                        <span className="text-sm font-bold text-gray-700">Wishlist</span>
                    </Link>
                    <Link to="/addresses" className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                        <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center">
                            <MapPin size={20} />
                        </div>
                        <span className="text-sm font-bold text-gray-700">Saved Addresses</span>
                    </Link>
                    {/* Placeholder for Support or Offers */}
                    <Link to="/contact" className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                        <div className="w-10 h-10 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center">
                            <Gift size={20} />
                        </div>
                        <span className="text-sm font-bold text-gray-700">Offers</span>
                    </Link>
                </div>
            </section>

            <section className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100/50">
                <CategorySection />
            </section>

            <div className="space-y-8">
                <section className="bg-transparent">
                    <ProductSection title="Dairy, Bread & Eggs" categoryId="2" />
                </section>

                <section className="bg-transparent">
                    <ProductSection title="Snacks & Drinks" categoryId="3" />
                </section>

                <section className="bg-transparent">
                    <ProductSection title="Fruits & Vegetables" categoryId="1" />
                </section>

                <section className="bg-transparent">
                    <ProductSection title="Cold Drinks & Juices" categoryId="4" />
                </section>

                <section className="bg-transparent">
                    <ProductSection title="Instant & Frozen Food" categoryId="5" />
                </section>
            </div>
        </div>
    );
};

export default HomePage;
