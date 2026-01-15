import { useUser } from '../context/UserContext';
import { MapPin, Plus, Trash2, Home, Briefcase } from 'lucide-react';
import { useState } from 'react';

const AddressesPage = () => {
    const { addresses, addAddress, removeAddress } = useUser();
    const [isAdding, setIsAdding] = useState(false);
    const [newAddress, setNewAddress] = useState({
        type: 'Home',
        houseNo: '',
        area: '',
        city: 'Bangalore',
        pincode: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addAddress(newAddress);
        setIsAdding(false);
        setNewAddress({ type: 'Home', houseNo: '', area: '', city: 'Bangalore', pincode: '' });
    };

    return (
        <div className="max-w-4xl mx-auto pt-8 px-4 md:px-6 lg:px-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-8">Saved Addresses</h1>

            {/* List of Addresses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {addresses.map(addr => (
                    <div key={addr.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-start group">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-600">
                                {addr.type === 'Home' ? <Home size={20} /> : <Briefcase size={20} />}
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800 uppercase text-sm mb-1">{addr.type}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed max-w-[200px]">
                                    {addr.houseNo}, {addr.area}, <br />
                                    {addr.city} - {addr.pincode}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => removeAddress(addr.id)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}

                {/* Add New Button */}
                <button
                    onClick={() => setIsAdding(true)}
                    className="flex flex-col items-center justify-center gap-2 h-full min-h-[140px] border-2 border-dashed border-gray-200 rounded-2xl hover:border-blinkit-green hover:bg-green-50/30 transition-all group"
                >
                    <div className="w-10 h-10 bg-green-50 text-blinkit-green rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Plus size={24} />
                    </div>
                    <span className="font-bold text-blinkit-green">Add New Address</span>
                </button>
            </div>

            {/* Add Address Modal */}
            {isAdding && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl w-full max-w-md p-8 animate-in zoom-in-95 duration-200">
                        <h2 className="text-xl font-bold mb-6">Add New Address</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="flex gap-4 mb-4">
                                {['Home', 'Work', 'Other'].map(type => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setNewAddress({ ...newAddress, type })}
                                        className={`flex-1 py-2 rounded-xl text-sm font-bold border ${newAddress.type === type ? 'bg-green-50 border-blinkit-green text-blinkit-green' : 'border-gray-200 text-gray-600'}`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>

                            <input
                                required
                                placeholder="House / Flat / Block No."
                                className="w-full p-3 bg-gray-50 rounded-xl border border-transparent focus:border-blinkit-green outline-none"
                                value={newAddress.houseNo}
                                onChange={e => setNewAddress({ ...newAddress, houseNo: e.target.value })}
                            />
                            <input
                                required
                                placeholder="Area / Road / Landmark"
                                className="w-full p-3 bg-gray-50 rounded-xl border border-transparent focus:border-blinkit-green outline-none"
                                value={newAddress.area}
                                onChange={e => setNewAddress({ ...newAddress, area: e.target.value })}
                            />
                            <div className="flex gap-4">
                                <input
                                    className="w-full p-3 bg-gray-100 rounded-xl text-gray-500 cursor-not-allowed"
                                    value={newAddress.city}
                                    readOnly
                                />
                                <input
                                    required
                                    placeholder="Pincode"
                                    className="w-full p-3 bg-gray-50 rounded-xl border border-transparent focus:border-blinkit-green outline-none"
                                    value={newAddress.pincode}
                                    onChange={e => setNewAddress({ ...newAddress, pincode: e.target.value })}
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button type="button" onClick={() => setIsAdding(false)} className="flex-1 py-3 text-gray-600 font-bold hover:bg-gray-100 rounded-xl">Cancel</button>
                                <button type="submit" className="flex-1 py-3 bg-[#0C831F] text-white font-bold rounded-xl hover:bg-[#0B6E19] shadow-lg shadow-green-900/20">Save Address</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AddressesPage;
