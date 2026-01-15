import { useUser } from '../context/UserContext';
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, History } from 'lucide-react';
import { useState } from 'react';

const WalletPage = () => {
    const { walletBalance, transactions, addMoney } = useUser();
    const [amount, setAmount] = useState('');

    const handleAddMoney = () => {
        if (!amount || isNaN(amount) || Number(amount) <= 0) return;
        addMoney(Number(amount));
        setAmount('');
    };

    return (
        <div className="max-w-[1000px] mx-auto pt-8 px-4 md:px-6 lg:px-8">
            <h1 className="text-2xl font-bold text-gray-800 mb-8">Blinkit Wallet</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Balance Card */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-gradient-to-br from-[#0C831F] to-[#0B6E19] rounded-2xl p-8 text-white shadow-lg shadow-green-900/20 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <div className="relative z-10">
                            <p className="text-green-100 text-sm font-medium mb-1">Total Balance</p>
                            <h2 className="text-5xl font-extrabold mb-6">₹{walletBalance.toFixed(2)}</h2>

                            <div className="flex gap-4">
                                <div className="flex-1 bg-white/20 backdrop-blur-md rounded-xl p-3 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                        <Wallet className="w-5 h-5" />
                                    </div>
                                    <div className="leading-tight">
                                        <div className="text-xs text-green-100">Status</div>
                                        <div className="font-bold">Active</div>
                                    </div>
                                </div>
                                <div className="flex-1 bg-white/20 backdrop-blur-md rounded-xl p-3 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                        <History className="w-5 h-5" />
                                    </div>
                                    <div className="leading-tight">
                                        <div className="text-xs text-green-100">Transactions</div>
                                        <div className="font-bold">{transactions.length}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Add Money Section */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <Plus className="w-5 h-5 text-gray-400" /> Add Money to Wallet
                        </h3>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-1 relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</span>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="Enter Amount"
                                    className="w-full pl-8 pr-4 py-3 bg-gray-50 rounded-xl border border-transparent focus:border-blinkit-green outline-none font-bold text-gray-800"
                                />
                            </div>
                            <button
                                onClick={handleAddMoney}
                                disabled={!amount}
                                className={`px-8 py-3 rounded-xl font-bold text-white transition-all ${amount ? 'bg-black hover:bg-gray-800 shadow-md' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                            >
                                Add Money
                            </button>
                        </div>
                        <div className="flex gap-3 mt-4 overflow-x-auto no-scrollbar">
                            {[100, 200, 500, 2000].map(val => (
                                <button
                                    key={val}
                                    onClick={() => setAmount(val.toString())}
                                    className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 font-medium hover:border-blinkit-green hover:bg-green-50 hover:text-blinkit-green transition-colors text-sm whitespace-nowrap"
                                >
                                    + ₹{val}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Transaction History */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 max-h-[500px] overflow-y-auto">
                    <h3 className="font-bold text-gray-800 mb-6 flex items-center justify-between">
                        Recent Transactions
                        <span className="text-xs text-gray-400 font-normal">Last 30 days</span>
                    </h3>

                    {transactions.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-40 text-gray-400">
                            <History className="w-8 h-8 mb-2 opacity-50" />
                            <p className="text-sm">No transactions yet</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {transactions.map(txn => (
                                <div key={txn.id} className="flex items-center justify-between group">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${txn.type === 'CREDIT' ? 'bg-green-100 text-[#0C831F]' : 'bg-red-100 text-red-500'}`}>
                                            {txn.type === 'CREDIT' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-800 text-sm">{txn.description}</p>
                                            <p className="text-xs text-gray-500">{new Date(txn.date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className={`font-bold ${txn.type === 'CREDIT' ? 'text-[#0C831F]' : 'text-gray-800'}`}>
                                        {txn.type === 'CREDIT' ? '+' : '-'} ₹{txn.amount}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default WalletPage;
