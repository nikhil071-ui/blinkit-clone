import { Link } from 'react-router-dom';
import { CheckCircle, Home, ShoppingBag, MapPin } from 'lucide-react';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';

const OrderSuccessPage = () => {

    useEffect(() => {
        // Trigger confetti
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-white text-center">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-in zoom-in duration-500">
                <CheckCircle className="w-12 h-12 text-[#0C831F]" />
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">Order Placed Successfully!</h1>
            <p className="text-gray-500 text-lg mb-8 max-w-md">
                Your order will be delivered in <span className="font-bold text-gray-800">8 minutes</span>. Hang tight!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
                <Link to="/track-order" className="flex-1 py-3 px-6 bg-gray-100 text-gray-800 font-bold rounded-xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                    <MapPin className="w-5 h-5" /> Track Live
                </Link>
                <Link to="/" className="flex-1 py-3 px-6 bg-[#0C831F] text-white font-bold rounded-xl hover:bg-[#0B6E19] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-900/20">
                    <Home className="w-5 h-5" /> Back Home
                </Link>
            </div>
        </div>
    );
};

export default OrderSuccessPage;
