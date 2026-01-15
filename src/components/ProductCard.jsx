import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { Timer, Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
    const { addToCart, removeFromCart, getItemCount, openProduct } = useCart();
    const { toggleWishlist, isInWishlist } = useUser();
    const count = getItemCount(product.id);
    const isWishlisted = isInWishlist(product.id);

    return (
        <div className="bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 p-3.5 flex flex-col h-full min-w-[170px] max-w-[190px] relative group hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:border-gray-200 transition-all duration-300">
            <div
                className="relative mb-3 flex items-center justify-center bg-[#F4F6FB] rounded-xl p-4 group-hover:bg-[#ebf0f9] transition-colors cursor-pointer"
                onClick={() => openProduct(product)}
            >
                {/* Heart Icon */}
                <button
                    onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                    className="absolute top-2 right-2 z-10 p-1 rounded-full hover:bg-white/50 transition-colors"
                >
                    <Heart className={`w-4 h-4 transition-colors ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'}`} />
                </button>

                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-28 object-contain mix-blend-multiply filter group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm rounded-[6px] px-1.5 py-0.5 flex items-center gap-1 shadow-sm">
                    <Timer className="w-2.5 h-2.5 text-gray-500" />
                    <span className="text-[9px] font-bold text-gray-700 tracking-wide uppercase">{product.time}</span>
                </div>
            </div>

            <h3 className="text-[13px] font-bold text-gray-800 leading-[1.35] mb-1 line-clamp-2 min-h-[36px] tracking-tight group-hover:text-black transition-colors">
                {product.name}
            </h3>

            <p className="text-xs font-medium text-gray-400 mb-4">{product.weight}</p>

            <div className="mt-auto flex items-center justify-between">
                <div className="flex flex-col">
                    <span className="text-[13px] font-bold text-black">₹{product.price}</span>
                    {product.discountPrice < product.price && (
                        <span className="text-[11px] text-gray-400 line-through">₹{product.discountPrice}</span>
                    )}
                </div>

                {count === 0 ? (
                    <button
                        onClick={() => addToCart(product)}
                        className="px-5 py-1.5 border border-[#0C831F] text-[#0C831F] text-xs font-bold rounded-lg bg-[#F7FFF9] uppercase hover:bg-[#0C831F] hover:text-white transition-all shadow-sm active:scale-95"
                    >
                        ADD
                    </button>
                ) : (
                    <div className="flex items-center bg-[#0C831F] rounded-lg text-white text-xs font-bold shadow-md shadow-green-900/20">
                        <button
                            onClick={() => removeFromCart(product.id)}
                            className="px-3 py-1.5 hover:bg-[#0B6E19] rounded-l-lg transition-colors active:bg-[#085213]"
                        >
                            -
                        </button>
                        <span className="px-1 min-w-[20px] text-center">{count}</span>
                        <button
                            onClick={() => addToCart(product)}
                            className="px-3 py-1.5 hover:bg-[#0B6E19] rounded-r-lg transition-colors active:bg-[#085213]"
                        >
                            +
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductCard;
