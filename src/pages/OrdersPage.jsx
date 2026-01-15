import { useUser } from '../context/UserContext';
import { Package, Clock, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrdersPage = () => {
    const { orders } = useUser();

    if (orders.length === 0) {
        return (
            <div className="max-w-[1280px] mx-auto pt-8 px-4 md:px-6 lg:px-8 min-h-[60vh] flex flex-col items-center justify-center">
                <ShoppingBag className="w-24 h-24 text-gray-200 mb-6" />
                <h2 className="text-2xl font-bold text-gray-800">No orders yet</h2>
                <p className="text-gray-500 mb-8">It seems you haven't placed an order yet.</p>
                <Link to="/" className="bg-[#0C831F] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#0B6E19] transition-colors">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-[1280px] mx-auto pt-8 px-4 md:px-6 lg:px-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-8">My Orders</h1>

            <div className="space-y-6 pb-12">
                {orders.map((order) => (
                    <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                        {/* Order Header */}
                        <div className="bg-gray-50 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200 text-blinkit-green">
                                    <Package className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800 text-sm">Order #{order.id}</h3>
                                    <p className="text-xs text-gray-500 flex items-center gap-1">
                                        Placed on {new Date(order.date).toLocaleDateString()} at {new Date(order.date).toLocaleTimeString()}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="px-3 py-1 bg-green-100 text-green-700 font-bold text-xs rounded-full flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> {order.status}
                                </span>
                                <span className="font-bold text-gray-900 text-lg">₹{order.total}</span>
                            </div>
                        </div>

                        {/* Order Items - Show first 4 items */}
                        <div className="p-6">
                            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                                {order.items.map((item) => (
                                    <div key={item.id} className="min-w-[80px] w-20 space-y-2">
                                        <div className="w-20 h-20 border border-gray-100 rounded-lg p-1 bg-white">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="text-[10px] text-gray-500 font-medium truncate text-center leading-tight">
                                            {item.name}
                                        </div>
                                        <div className="text-xs text-center font-bold text-gray-800">x{item.quantity}</div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
                                <p className="text-xs text-gray-500">Delivered to: <span className="font-medium text-gray-700">{order.address.type} ({order.address.city})</span></p>
                                <button className="text-[#0C831F] font-bold text-sm hover:underline">View Details</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrdersPage;
