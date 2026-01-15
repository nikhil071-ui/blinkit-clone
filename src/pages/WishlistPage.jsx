import { useUser } from '../context/UserContext';
import ProductCard from '../components/ProductCard';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
    const { wishlist } = useUser();

    if (wishlist.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                    <Heart className="w-10 h-10 text-gray-400 fill-gray-200" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">Your wishlist is empty</h2>
                <p className="text-gray-500 max-w-xs text-center">Tap the heart icon on products to save them for later.</p>
                <Link to="/" className="px-6 py-2 bg-blinkit-green text-white rounded-lg font-bold mt-4">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="max-w-[1400px] mx-auto pt-8 px-4 md:px-8 pb-12">
            <h1 className="text-2xl font-bold text-gray-800 mb-8">My Wishlist ({wishlist.length})</h1>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {wishlist.map(product => (
                    <div key={product.id} className="h-full">
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WishlistPage;
