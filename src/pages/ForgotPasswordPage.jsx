import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setSubmitted(true);
            setIsLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-white">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-[#F8CB46] tracking-tighter leading-none mb-2" style={{ textShadow: '0.5px 0.5px 0px rgba(0,0,0,0.05)' }}>
                        blink<span className="text-[#0C831F]">it</span>
                    </h1>
                    <h2 className="text-2xl font-bold text-gray-900">Reset Password</h2>
                    <p className="mt-2 text-sm text-gray-600">Enter your email and we'll send you a link to reset your password</p>
                </div>

                {!submitted ? (
                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0C831F] focus:border-transparent transition-all"
                                placeholder="Enter your registered email"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-[#0C831F] hover:bg-[#0B6E19] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0C831F] disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-lg shadow-green-900/10"
                        >
                            {isLoading ? 'Sending...' : 'Send Reset Link'}
                        </button>

                        <div className="text-center mt-4">
                            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 flex items-center justify-center gap-1">
                                <ChevronLeft className="w-4 h-4" /> Back to Login
                            </Link>
                        </div>
                    </form>
                ) : (
                    <div className="mt-8 p-6 bg-green-50 rounded-2xl text-center space-y-4">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 text-2xl">
                            ✓
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">Check your email</h3>
                        <p className="text-sm text-gray-600">We have sent a password reset link to <span className="font-semibold">{email}</span></p>

                        <Link to="/login" className="block w-full py-3 px-4 bg-[#0C831F] text-white font-bold rounded-xl mt-4 hover:bg-[#0B6E19] transition-colors">
                            Back to Login
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
