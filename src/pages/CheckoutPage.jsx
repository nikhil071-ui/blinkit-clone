import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, Banknote, CheckCircle, Plus } from 'lucide-react';

const CheckoutPage = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const { addresses, placeOrder } = useUser();
    const navigate = useNavigate();

    const [selectedAddressId, setSelectedAddressId] = useState(addresses[0]?.id);
    const [paymentMethod, setPaymentMethod] = useState('upi');
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState('');

    const { walletBalance, payFromWallet } = useUser();

    // Constants
    const DELIVERY_CHARGE = cartTotal >= 199 ? 0 : 25;
    const HANDLING_CHARGE = 5;
    const GRAND_TOTAL = cartTotal + DELIVERY_CHARGE + HANDLING_CHARGE;

    if (cartItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <h2 className="text-xl font-bold text-gray-800">Your cart is empty</h2>
                <button onClick={() => navigate('/')} className="px-6 py-2 bg-blinkit-green text-white rounded-lg font-bold">Go to Home</button>
            </div>
        );
    }

    const handlePlaceOrder = () => {
        setIsProcessing(true);
        setError('');

        const address = addresses.find(a => a.id === selectedAddressId);

        // Validation for wallet balance
        if (paymentMethod === 'wallet') {
            const success = payFromWallet(GRAND_TOTAL);
            if (!success) {
                setError('Insufficient wallet balance. Please add money or choose another method.');
                setIsProcessing(false);
                return;
            }
        }

        setTimeout(() => {
            placeOrder(cartItems, GRAND_TOTAL, address);
            clearCart();
            navigate('/order-success');
        }, 2000); // 2 second mock delay
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 md:px-8">
            <h1 className="text-2xl font-bold mb-6">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Details */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Address Section */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-gray-600" /> Delivery Address
                            </h2>
                            <button className="text-blinkit-green font-bold text-sm flex items-center gap-1">
                                <Plus className="w-4 h-4" /> Add New
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {addresses.map(addr => (
                                <div
                                    key={addr.id}
                                    onClick={() => setSelectedAddressId(addr.id)}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedAddressId === addr.id ? 'border-blinkit-green bg-green-50/50' : 'border-gray-100 hover:border-gray-300'}`}
                                >
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-gray-800 text-sm uppercase mb-1">{addr.type}</h3>
                                        {selectedAddressId === addr.id && <CheckCircle className="w-5 h-5 text-blinkit-green fill-green-100" />}
                                    </div>
                                    <p className="text-sm text-gray-600 leading-snug">
                                        {addr.houseNo}, {addr.area}, {addr.city} - {addr.pincode}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Payment Section */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h2 className="text-lg font-bold flex items-center gap-2 mb-4">
                            <CreditCard className="w-5 h-5 text-gray-600" /> Payment Method
                        </h2>

                        {error && (
                            <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm font-bold rounded-lg border border-red-100 animate-in fade-in slide-in-from-top-2">
                                {error}
                            </div>
                        )}

                        <div className="space-y-3">
                            {/* Wallet Option */}
                            <div
                                onClick={() => setPaymentMethod('wallet')}
                                className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'wallet' ? 'border-blinkit-green bg-green-50/50' : 'border-gray-100 hover:border-gray-300'}`}
                            >
                                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 rounded-lg border border-green-600 flex items-center justify-center text-white">
                                    <Banknote className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                        Blinkit Wallet
                                        {walletBalance < GRAND_TOTAL && <span className="text-[10px] text-red-500 bg-red-50 px-2 py-0.5 rounded-full border border-red-100">Low Balance</span>}
                                    </h3>
                                    <p className="text-xs text-gray-500">Available Balance: <span className="font-bold text-gray-700">₹{walletBalance.toFixed(2)}</span></p>
                                </div>
                                {paymentMethod === 'wallet' && <div className="w-5 h-5 rounded-full border-[5px] border-blinkit-green"></div>}
                            </div>

                            <div
                                onClick={() => setPaymentMethod('upi')}
                                className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-blinkit-green bg-green-50/50' : 'border-gray-100 hover:border-gray-300'}`}
                            >
                                <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center p-1">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1280px-UPI-Logo-vector.svg.png" alt="UPI" className="w-full object-contain" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-800">UPI</h3>
                                    <p className="text-xs text-gray-500">Google Pay, PhonePe, Paytm</p>
                                </div>
                                {paymentMethod === 'upi' && <div className="w-5 h-5 rounded-full border-[5px] border-blinkit-green"></div>}
                            </div>

                            <div
                                onClick={() => setPaymentMethod('card')}
                                className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-blinkit-green bg-green-50/50' : 'border-gray-100 hover:border-gray-300'}`}
                            >
                                <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center text-gray-500">
                                    <CreditCard className="w-6 h-6" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-800">Credit / Debit Card</h3>
                                    <p className="text-xs text-gray-500">Visa, Mastercard, Rupay</p>
                                </div>
                                {paymentMethod === 'card' && <div className="w-5 h-5 rounded-full border-[5px] border-blinkit-green"></div>}
                            </div>

                            <div
                                onClick={() => setPaymentMethod('cod')}
                                className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-blinkit-green bg-green-50/50' : 'border-gray-100 hover:border-gray-300'}`}
                            >
                                <div className="w-10 h-10 bg-white rounded-lg border border-gray-200 flex items-center justify-center text-gray-500">
                                    <Banknote className="w-6 h-6" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-800">Cash on Delivery</h3>
                                    <p className="text-xs text-gray-500">Pay fast with cash</p>
                                </div>
                                {paymentMethod === 'cod' && <div className="w-5 h-5 rounded-full border-[5px] border-blinkit-green"></div>}
                            </div>
                        </div>
                    </div>

                </div>

                {/* Right Column: Bill Summary */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                        <h2 className="text-lg font-bold mb-4">Bill Details</h2>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Item Total</span>
                                <span>₹{cartTotal}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Delivery Charge</span>
                                <span>{DELIVERY_CHARGE === 0 ? <span className="text-blinkit-green font-bold">FREE</span> : `₹${DELIVERY_CHARGE}`}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Handling Charge</span>
                                <span>₹{HANDLING_CHARGE}</span>
                            </div>
                            <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-lg text-gray-900">
                                <span>To Pay</span>
                                <span>₹{GRAND_TOTAL}</span>
                            </div>
                        </div>

                        <button
                            onClick={handlePlaceOrder}
                            disabled={isProcessing}
                            className={`w-full mt-6 py-4 rounded-xl text-white font-bold text-lg shadow-lg shadow-green-900/20 transition-all ${isProcessing ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#0C831F] hover:bg-[#0B6E19] active:scale-[0.98]'}`}
                        >
                            {isProcessing ? 'Processing...' : 'Place Order'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
