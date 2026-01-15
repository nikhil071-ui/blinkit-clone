import { X, Minus, Plus, ShoppingBag, Bike, Ticket, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { coupons } from '../data/mockData';

const CartDrawer = () => {
    const { isCartOpen, closeCart, cartItems, addToCart, removeFromCart, cartTotal, totalItems, applyCoupon, removeCoupon, coupon, discountAmount } = useCart();
    const [tip, setTip] = useState(0);
    const navigate = useNavigate();

    // Constants
    const FREE_DELIVERY_THRESHOLD = 199;
    const isFreeDelivery = cartTotal >= FREE_DELIVERY_THRESHOLD;
    const DELIVERY_CHARGE = isFreeDelivery ? 0 : 25;
    const HANDLING_CHARGE = 5;
    const finalTotal = cartTotal + DELIVERY_CHARGE + HANDLING_CHARGE + tip - discountAmount;

    // Prevent body scroll when cart is open
    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isCartOpen]);

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={closeCart}
            ></div>

            {/* Drawer */}
            <div className="relative w-full max-w-md bg-[#F4F6FB] h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">

                {/* Header */}
                <div className="bg-white p-4 flex items-center justify-between shadow-sm z-10 sticky top-0">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        My Cart <span className="text-sm font-medium text-gray-500">({totalItems} items)</span>
                    </h2>
                    <button
                        onClick={closeCart}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-600" />
                    </button>
                </div>

                {/* Cart Items Scroll Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cartItems.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-4">
                            <ShoppingBag className="w-16 h-16 opacity-20" />
                            <p className="font-semibold">Your cart is empty</p>
                            <button onClick={closeCart} className="text-blinkit-green font-bold text-sm">Start Shopping</button>
                        </div>
                    ) : (
                        <>
                            {/* Free Delivery / Info Bar */}
                            <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
                                <div className="p-2 bg-blue-50 rounded-lg">
                                    <Bike className="w-5 h-5 text-blue-500" />
                                </div>
                                <div className="flex-1">
                                    {isFreeDelivery ? (
                                        <p className="text-sm font-bold text-gray-700">Free delivery unlocked! 🎉</p>
                                    ) : (
                                        <p className="text-sm font-medium text-gray-700">
                                            Add items worth <span className="font-bold text-black">₹{FREE_DELIVERY_THRESHOLD - cartTotal}</span> for free delivery
                                        </p>
                                    )}
                                    {/* Progress Bar */}
                                    <div className="h-1.5 w-full bg-gray-100 rounded-full mt-2 overflow-hidden">
                                        <div
                                            className="h-full bg-blinkit-green rounded-full transition-all duration-500"
                                            style={{ width: `${Math.min((cartTotal / FREE_DELIVERY_THRESHOLD) * 100, 100)}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>

                            {/* Items List */}
                            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex gap-4 p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                                        <div className="w-16 h-16 border border-gray-100 rounded-lg p-1 bg-white shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="text-sm font-medium text-gray-800 line-clamp-2">{item.name}</h3>
                                                <p className="text-xs text-gray-500">{item.weight}</p>
                                            </div>
                                            <div className="flex items-center justify-between mt-2">
                                                <span className="text-sm font-bold">₹{item.price}</span>

                                                {/* Counter */}
                                                <div className="flex items-center bg-[#0C831F] rounded-lg text-white text-xs font-bold h-7 shadow-sm">
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="px-2.5 h-full hover:bg-[#0B6E19] rounded-l-lg transition-colors flex items-center"
                                                    >
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="px-1 min-w-[20px] text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => addToCart(item)}
                                                        className="px-2.5 h-full hover:bg-[#0B6E19] rounded-r-lg transition-colors flex items-center"
                                                    >
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Coupons Section */}
                            <div className="bg-white rounded-xl shadow-sm p-4 overflow-hidden">
                                <div className="font-bold text-gray-800 mb-3 text-sm flex items-center gap-2">
                                    <Ticket className="w-4 h-4 text-blue-600" /> Coupons & Offers
                                </div>

                                {!coupon ? (
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            placeholder="Enter code"
                                            className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blinkit-green uppercase"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    try {
                                                        applyCoupon(e.target.value, coupons);
                                                        e.target.value = '';
                                                    } catch (err) {
                                                        alert(err.message);
                                                    }
                                                }
                                            }}
                                        />
                                        <button className="text-blinkit-green font-bold text-sm">Valid</button>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between bg-green-50 border border-green-100 p-3 rounded-lg">
                                        <div>
                                            <div className="font-bold text-green-700 text-sm">'{coupon.code}' applied</div>
                                            <div className="text-xs text-green-600">{coupon.description}</div>
                                        </div>
                                        <button onClick={removeCoupon} className="text-red-500 font-bold text-xs hover:underline">Remove</button>
                                    </div>
                                )}

                                {/* Available Coupons Hint */}
                                {!coupon && (
                                    <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar">
                                        {coupons.map(c => (
                                            <button
                                                key={c.code}
                                                onClick={() => {
                                                    try { applyCoupon(c.code, coupons); } catch (e) { alert(e.message); }
                                                }}
                                                className="whitespace-nowrap px-3 py-1 border border-dotted border-gray-300 rounded-full text-xs text-gray-500 hover:border-gray-400 hover:bg-gray-50"
                                            >
                                                {c.code}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Tip Section */}
                            <div className="bg-white rounded-xl shadow-sm p-4 space-y-3">
                                <div className="flex items-center gap-2">
                                    <Heart className="w-4 h-4 text-gray-400" />
                                    <h3 className="font-bold text-sm text-gray-700">Tip your delivery partner</h3>
                                </div>
                                <p className="text-xs text-gray-500">Your kindness means a lot! 100% of your tip goes directly to your delivery partner.</p>
                                <div className="flex gap-3">
                                    {[10, 20, 30, 50].map((amount) => (
                                        <button
                                            key={amount}
                                            onClick={() => setTip(tip === amount ? 0 : amount)}
                                            className={`flex-1 py-1.5 rounded-lg text-sm font-bold border transition-all ${tip === amount ? 'bg-green-50 border-blinkit-green text-blinkit-green' : 'bg-white border-gray-200 text-gray-700 hover:border-blinkit-green'}`}
                                        >
                                            ₹{amount}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Bill Details */}
                            <div className="bg-white rounded-xl shadow-sm p-4 space-y-3">
                                <h3 className="font-bold text-sm text-gray-700">Bill Details</h3>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>Item Total</span>
                                    <span>₹{cartTotal}</span>
                                </div>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span className="flex items-center gap-1"><Bike size={12} /> Delivery Charge</span>
                                    <span>{DELIVERY_CHARGE === 0 ? <span className="text-blinkit-green">FREE</span> : `₹${DELIVERY_CHARGE}`}</span>
                                </div>
                                <div className="flex justify-between text-xs text-gray-500">
                                    <span>Handling Charge</span>
                                    <span>₹{HANDLING_CHARGE}</span>
                                </div>
                                {tip > 0 && (
                                    <div className="flex justify-between text-xs text-gray-500">
                                        <span>Delivery Tip</span>
                                        <span>₹{tip}</span>
                                    </div>
                                )}
                                {discountAmount > 0 && (
                                    <div className="flex justify-between text-blinkit-green font-bold text-sm">
                                        <span>Coupon Discount</span>
                                        <span>-₹{discountAmount}</span>
                                    </div>
                                )}
                                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-sm text-gray-800">
                                    <span>Grand Total</span>
                                    <span>₹{finalTotal}</span>
                                </div>
                            </div>

                            {/* Cancellation Policy */}
                            <div className="p-2">
                                <p className="text-[10px] text-gray-400 leading-relaxed text-center">
                                    Orders cannot be cancelled once packed for delivery. In case of unexpected delays, a refund will be provided, if applicable.
                                </p>
                            </div>
                        </>
                    )}
                </div>

                {/* Footer Actions */}
                {
                    cartItems.length > 0 && (
                        <div className="bg-white p-4 border-t border-gray-100 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
                            <div
                                onClick={() => {
                                    closeCart();
                                    navigate('/checkout');
                                }}
                                className="flex items-center justify-between bg-[#0C831F] text-white p-3 rounded-xl hover:bg-[#0B6E19] cursor-pointer transition-colors shadow-lg shadow-green-900/20 active:scale-[0.99]"
                            >
                                <div className="flex flex-col leading-none ml-1">
                                    <span className="text-xs font-medium opacity-90">Total</span>
                                    <span className="text-base font-bold">₹{finalTotal}</span>
                                </div>
                                <div className="flex items-center gap-1 font-bold text-sm mr-1">
                                    Proceed to Pay <span className="text-lg">›</span>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div >
        </div >
    );
};

export default CartDrawer;
