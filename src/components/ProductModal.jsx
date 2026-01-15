import { X, Timer, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useEffect } from 'react';

const ProductModal = () => {
    const { selectedProduct, closeProduct, addToCart, removeFromCart, getItemCount } = useCart();

    useEffect(() => {
        if (selectedProduct) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            // Clean up style on unmount/close
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [selectedProduct]);

    if (!selectedProduct) return null;

    const count = getItemCount(selectedProduct.id);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
                onClick={closeProduct}
            ></div>

            {/* Modal Content */}
            <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden relative z-10 animate-in zoom-in-95 duration-200 flex flex-col md:flex-row max-h-[90vh] md:max-h-[600px]">
                <button
                    onClick={closeProduct}
                    className="absolute top-4 right-4 p-2 bg-gray-100/80 hover:bg-gray-200 rounded-full transition-colors z-20"
                >
                    <X className="w-5 h-5 text-gray-600" />
                </button>

                {/* Left Side: Image */}
                <div className="w-full md:w-1/2 bg-[#F4F6FB] flex items-center justify-center p-8 relative">
                    <img
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        className="w-full h-auto max-h-[300px] object-contain mix-blend-multiply"
                    />
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-sm border border-white/50">
                        <Timer className="w-4 h-4 text-gray-500" />
                        <span className="text-xs font-bold text-gray-700">8 mins delivery</span>
                    </div>
                </div>

                {/* Right Side: Details */}
                <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto">
                    <div className="mb-1 text-xs font-bold text-gray-500 tracking-wider uppercase">
                        {selectedProduct.weight}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800 leading-tight mb-2">
                        {selectedProduct.name}
                    </h2>

                    <div className="mt-4 mb-6">
                        <div className="flex items-baseline gap-3">
                            <span className="text-2xl font-bold text-black">₹{selectedProduct.price}</span>
                            {selectedProduct.discountPrice < selectedProduct.price && (
                                <span className="text-base text-gray-400 line-through">
                                    MRP ₹{selectedProduct.discountPrice}
                                </span>
                            )}
                        </div>
                        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-md mt-1 inline-block">
                            (Inclusive of all taxes)
                        </span>
                    </div>

                    <div className="space-y-4 mb-8">
                        <h3 className="font-bold text-gray-800 text-sm">Product Details</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            This is a premium quality product sourced directly from verified farms and partners.
                            Freshness and quality are guaranteed. Perfect for your daily needs.
                        </p>
                    </div>

                    <div className="mt-auto">
                        {count === 0 ? (
                            <button
                                onClick={() => addToCart(selectedProduct)}
                                className="w-full py-4 bg-[#0C831F] hover:bg-[#0B6E19] text-white text-base font-bold rounded-xl shadow-lg shadow-green-900/20 active:scale-[0.98] transition-all"
                            >
                                Add to Cart
                            </button>
                        ) : (
                            <div className="flex items-center justify-between bg-[#0C831F] rounded-xl text-white text-base font-bold shadow-lg shadow-green-900/20 p-1">
                                <button
                                    onClick={() => removeFromCart(selectedProduct.id)}
                                    className="px-6 py-3 hover:bg-[#0B6E19] rounded-lg transition-colors active:bg-[#085213]"
                                >
                                    <Minus className="w-5 h-5" />
                                </button>
                                <span className="px-4 text-lg">{count}</span>
                                <button
                                    onClick={() => addToCart(selectedProduct)}
                                    className="px-6 py-3 hover:bg-[#0B6E19] rounded-lg transition-colors active:bg-[#085213]"
                                >
                                    <Plus className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;
