'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, ArrowUpRight, BarChart3, PieChart } from 'lucide-react';

const stats = [
    { label: 'Total Earnings', value: '$12,450', change: '+12.5%', icon: DollarSign, color: 'text-green-600 bg-green-50' },
    { label: 'Active Fans', value: '1,280', change: '+8.2%', icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: 'Conversion Rate', value: '4.8%', change: '+1.2%', icon: TrendingUp, color: 'text-pink-600 bg-pink-50' },
];

export default function Dashboard() {
    return (
        <main className="min-h-screen bg-gray-50/50 py-12 px-6 sm:px-10">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
                    <div>
                        <h1 className="text-3xl font-black tracking-tight mb-2">Creator Insights</h1>
                        <p className="text-gray-500 font-medium">Monitoring your trajectory in real-time.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-6 py-2 bg-white border border-gray-200 rounded-full text-sm font-bold shadow-sm hover:bg-gray-50 transition-all">Download Report</button>
                        <button className="px-6 py-2 bg-primary text-white rounded-full text-sm font-bold shadow-md hover:bg-opacity-90 transition-all">Withdraw Funds</button>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-[32px] bg-white border border-gray-100 shadow-sm"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center`}>
                                    <stat.icon size={24} />
                                </div>
                                <div className="flex items-center gap-1 text-green-600 font-bold text-sm bg-green-50 px-2 py-1 rounded-lg">
                                    <ArrowUpRight size={14} /> {stat.change}
                                </div>
                            </div>
                            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                            <h2 className="text-3xl font-black tracking-tight">{stat.value}</h2>
                        </motion.div>
                    ))}
                </div>

                {/* Charts & Table Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 p-10 rounded-[40px] bg-white border border-gray-100 shadow-sm min-h-[400px] flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold flex items-center gap-2">
                                <BarChart3 className="text-primary" size={20} /> Revenue Forecast
                            </h3>
                            <select className="text-sm font-bold bg-transparent outline-none">
                                <option>Last 30 Days</option>
                            </select>
                        </div>
                        {/* Visual Placeholder for Chart */}
                        <div className="flex-1 flex items-end gap-3 pb-4">
                            {[40, 60, 45, 90, 65, 80, 70, 95, 100, 85].map((height, i) => (
                                <div key={i} className="flex-1 bg-soft-pink hover:bg-primary transition-all rounded-t-xl group relative" style={{ height: `${height}%` }}>
                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        ${height * 120}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-10 rounded-[40px] bg-white border border-gray-100 shadow-sm flex flex-col">
                        <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                            <PieChart className="text-primary" size={20} /> Traffic Sources
                        </h3>
                        <div className="flex-1 flex flex-col justify-center space-y-6">
                            {[
                                { label: 'Instagram', value: '45%', color: 'bg-primary' },
                                { label: 'Twitter / X', value: '30%', color: 'bg-blue-400' },
                                { label: 'TikTok', value: '15%', color: 'bg-black' },
                                { label: 'Other', value: '10%', color: 'bg-gray-200' },
                            ].map((source, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex items-center justify-between text-sm font-bold">
                                        <span>{source.label}</span>
                                        <span>{source.value}</span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
                                        <div className={`h-full ${source.color} rounded-full`} style={{ width: source.value }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
