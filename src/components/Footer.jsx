import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white pt-16 pb-8 border-t border-gray-100 mt-12">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Column 1: Brand */}
                    <div className="space-y-4">
                        <h2 className="text-3xl font-extrabold text-blinkit-yellow tracking-tighter">
                            blink<span className="text-blinkit-green">it</span>
                        </h2>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                            India's last minute app. Count on us for your daily needs, delivered in minutes.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 cursor-pointer transition-colors">
                                <Instagram size={16} />
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 cursor-pointer transition-colors">
                                <Twitter size={16} />
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 cursor-pointer transition-colors">
                                <Facebook size={16} />
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 cursor-pointer transition-colors">
                                <Linkedin size={16} />
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Categories */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-6 text-lg">Categories</h3>
                        <ul className="space-y-3 text-sm text-gray-500">
                            {[
                                { name: 'Vegetables & Fruits', id: 1 },
                                { name: 'Dairy & Breakfast', id: 2 },
                                { name: 'Munchies', id: 3 },
                                { name: 'Cold Drinks & Juices', id: 4 },
                                { name: 'Instant & Frozen Food', id: 5 },
                                { name: 'Tea, Coffee & Health Drinks', id: 6 },
                                { name: 'Bakery & Biscuits', id: 7 },
                                { name: 'Atta, Rice & Dal', id: 8 }
                            ].map(item => (
                                <li key={item.id}>
                                    <Link to={`/category/${item.id}`} className="hover:text-blinkit-green cursor-pointer transition-colors">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Company */}
                    <div className="flex flex-col">
                        <h3 className="font-bold text-gray-800 mb-6 text-lg">Company</h3>
                        <ul className="space-y-3 text-sm text-gray-500">
                            <li><Link to="/about" className="hover:text-blinkit-green cursor-pointer transition-colors">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-blinkit-green cursor-pointer transition-colors">Careers</Link></li>
                            <li><Link to="/blog" className="hover:text-blinkit-green cursor-pointer transition-colors">Blog</Link></li>
                            <li><Link to="/press" className="hover:text-blinkit-green cursor-pointer transition-colors">Press</Link></li>
                            <li><Link to="/partner" className="hover:text-blinkit-green cursor-pointer transition-colors">Partner</Link></li>
                            <li><Link to="/privacy" className="hover:text-blinkit-green cursor-pointer transition-colors">Privacy</Link></li>
                            <li><Link to="/terms" className="hover:text-blinkit-green cursor-pointer transition-colors">Terms</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Download */}
                    <div>
                        <h3 className="font-bold text-gray-800 mb-6 text-lg">Download App</h3>
                        <div className="space-y-4">
                            <button className="w-full bg-black text-white px-4 py-3 rounded-xl flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
                                <div className="text-left leading-none">
                                    <div className="text-[10px] text-gray-400 uppercase font-semibold">Get it on</div>
                                    <div className="text-sm font-bold">Google Play</div>
                                </div>
                            </button>
                            <button className="w-full bg-black text-white px-4 py-3 rounded-xl flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
                                <div className="text-left leading-none">
                                    <div className="text-[10px] text-gray-400 uppercase font-semibold">Download on the</div>
                                    <div className="text-sm font-bold">App Store</div>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 text-center text-xs text-gray-400">
                    © 2026 Blinkit Commerce Private Limited (formerly Grofers India Private Limited), 2016-2026
                </div>
            </div>
        </footer>
    );
};

export default Footer;
