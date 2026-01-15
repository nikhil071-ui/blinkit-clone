import { useState, useEffect } from 'react';
import { CheckCircle, Clock, MapPin, Phone, MessageSquare, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderTrackingPage = () => {
    const [statusStep, setStatusStep] = useState(0);
    const [timeLeft, setTimeLeft] = useState(8 * 60); // 8 minutes in seconds

    // Simulation of Tracking Steps
    const steps = [
        { label: 'Order Placed', time: '10:00 AM' },
        { label: 'Packing Order', time: '10:02 AM' },
        { label: 'Out for Delivery', time: '10:04 AM' },
        { label: 'Arrived at Location', time: 'Pending' }
    ];

    useEffect(() => {
        // Step Simulation
        const timer = setInterval(() => {
            setStatusStep(prev => (prev < 3 ? prev + 1 : prev));
        }, 5000); // Advance step every 5 seconds for demo

        // Countdown Timer
        const countdown = setInterval(() => {
            setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => {
            clearInterval(timer);
            clearInterval(countdown);
        };
    }, []);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}m ${s < 10 ? '0' : ''}${s}s`;
    };

    return (
        <div className="max-w-[1280px] mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Column: Map & Status */}
            <div className="lg:col-span-2 space-y-6">
                {/* Live Map Simulation */}
                <div className="relative w-full h-[400px] bg-gray-100 rounded-3xl overflow-hidden border border-gray-200 shadow-sm group">
                    {/* Google Maps Placeholder Image */}
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/e/ec/OpenStreetMap_Standard_Map.png" // Using OSM static image as generic placeholder
                        alt="Map"
                        className="w-full h-full object-cover opacity-60"
                    />

                    {/* Pulsing Dot (Rider) */}
                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ease-in-out ${statusStep === 2 ? 'translate-x-10 translate-y-10' : ''}`}>
                        <div className="w-4 h-4 bg-blinkit-green rounded-full border-2 border-white shadow-lg relative z-10 animate-pulse"></div>
                        <div className="w-12 h-12 bg-green-500/20 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping"></div>
                        {/* Rider Icon Tooltip */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-lg text-xs font-bold shadow-md whitespace-nowrap">
                            Rider: Ramesh
                        </div>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl flex items-center justify-between shadow-lg">
                        <div>
                            <h3 className="font-bold text-2xl text-gray-800">{formatTime(timeLeft)}</h3>
                            <p className="text-sm text-gray-500">Arriving in</p>
                        </div>
                        <div className="text-right">
                            <div className="font-bold text-gray-800">On Time</div>
                            <p className="text-sm text-gray-500">Fast Delivery</p>
                        </div>
                    </div>
                </div>

                {/* Tracking Steps */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="font-bold text-lg mb-6">Order Status</h2>
                    <div className="relative space-y-8 pl-4 border-l-2 border-gray-100">
                        {steps.map((step, index) => (
                            <div key={index} className="relative">
                                {/* Dot */}
                                <div className={`absolute -left-[21px] top-1 w-4 h-4 rounded-full border-2 ${index <= statusStep ? 'bg-blinkit-green border-blinkit-green' : 'bg-white border-gray-300'}`}></div>

                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className={`font-bold ${index <= statusStep ? 'text-gray-800' : 'text-gray-400'}`}>{step.label}</h4>
                                        <p className="text-xs text-gray-400">{step.time}</p>
                                    </div>
                                    {index === statusStep && <span className="text-xs font-bold text-blinkit-green bg-green-50 px-2 py-1 rounded-md animate-pulse">Current</span>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Column: Rider & Order Info */}
            <div className="space-y-6">

                {/* Rider Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-800 mb-4">Delivery Partner</h3>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                            <img src="https://placehold.co/100x100?text=Rider" alt="Rider" className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg">Ramesh Kumar</h4>
                            <div className="flex items-center gap-1 text-sm text-gray-500">
                                <span className="text-yellow-500 font-bold">★ 4.8</span>
                                <span>• Vaccine Fully Done</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="flex-1 py-2 border border-gray-200 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 font-bold text-gray-700">
                            <Phone size={18} /> Call
                        </button>
                        <button className="flex-1 py-2 border border-gray-200 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 font-bold text-gray-700">
                            <MessageSquare size={18} /> Chat
                        </button>
                    </div>
                </div>

                {/* Safety Info */}
                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                    <h3 className="font-bold text-blue-800 mb-2">Safety First</h3>
                    <p className="text-sm text-blue-600 leading-relaxed">
                        Ramesh is wearing a mask and will sanitize his hands before delivery.
                        <br /><span className="font-bold">Temperature: 98.4°F</span>
                    </p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer hover:bg-gray-50">
                    <span className="font-bold text-gray-700">View Order Items</span>
                    <ChevronRight className="text-gray-400" />
                </div>

                <Link to="/" className="block w-full text-center py-3 text-blinkit-green font-bold hover:underline">
                    Go to Home
                </Link>

            </div>
        </div>
    );
};

export default OrderTrackingPage;
