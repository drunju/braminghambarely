'use client';

import { motion } from 'framer-motion';
import { Star, Flame, Clock, Heart, Search } from 'lucide-react';
import Image from 'next/image';

const categories = ['All', 'Exclusive', 'Newest', 'Top Earners', 'Bespoke'];

const creators = [
    { name: 'Sienna London', category: 'Top Earners', rating: '5.0', likes: '12K', img: '/creator1.jpg' },
    { name: 'Marcus Knight', category: 'Newest', rating: '4.9', likes: '8K', img: '/creator2.jpg' },
    { name: 'Elena Rose', category: 'Bespoke', rating: '5.0', likes: '24K', img: '/creator3.jpg' },
    { name: 'Oliver Blake', category: 'Exclusive', rating: '4.8', likes: '5K', img: '/creator4.jpg' },
];

export default function Showcase() {
    return (
        <main className="min-h-screen pt-20 pb-20 px-6 sm:px-10 max-w-7xl mx-auto">
            <header className="py-16 space-y-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <h1 className="text-5xl font-black tracking-tight">The Roster</h1>
                        <p className="text-xl text-gray-500 font-medium max-w-xl">Intelligently curated for your specific tastes. Discover the new gold standard of digital creation.</p>
                    </div>
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search creators..."
                            className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:border-primary transition-all font-medium"
                        />
                    </div>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`px-6 py-2 rounded-full text-sm font-bold border transition-all whitespace-nowrap ${cat === 'All' ? 'bg-primary text-white border-primary shadow-md shadow-pink-100' : 'bg-white border-gray-100 text-gray-600 hover:border-gray-200'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </header>

            {/* Recommended Section (Personalization) */}
            <section className="mb-20">
                <div className="flex items-center gap-2 mb-8">
                    <Sparkles className="text-primary" size={20} />
                    <h2 className="text-lg font-bold uppercase tracking-widest text-gray-400">Recommended for You</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {creators.map((creator, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[3/4] rounded-[40px] overflow-hidden bg-gray-100 mb-6 shadow-sm group-hover:shadow-2xl group-hover:shadow-gray-200 transition-all duration-500">
                                {/* Placeholder for Image */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute inset-0 bg-gray-200" />

                                <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    <button className="w-full py-3 bg-white text-gray-900 rounded-2xl font-bold text-sm shadow-xl">View Portfolio</button>
                                </div>

                                <div className="absolute top-6 right-6">
                                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 hover:bg-primary transition-colors">
                                        <Heart size={20} />
                                    </div>
                                </div>
                            </div>
                            <div className="px-2">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs font-bold text-primary uppercase tracking-widest">{creator.category}</span>
                                    <div className="flex items-center gap-1 text-xs font-bold text-gray-900">
                                        <Star size={12} fill="currentColor" className="text-yellow-400" /> {creator.rating}
                                    </div>
                                </div>
                                <h4 className="text-xl font-bold text-gray-900">{creator.name}</h4>
                                <p className="text-sm font-medium text-gray-500 mt-1">{creator.likes} Monthly Likes</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Featured Banner */}
            <div className="p-12 rounded-[50px] bg-gray-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/20 blur-[100px]" />
                <div className="relative z-10 max-w-xl">
                    <h3 className="text-3xl font-black mb-4">Limited Edition Drops</h3>
                    <p className="text-gray-400 font-medium">Access exclusive content from our top 1% creators. Confidentiality and security guaranteed.</p>
                </div>
                <button className="relative z-10 px-10 py-5 bg-primary text-white rounded-full font-bold shadow-2xl shadow-pink-900/40 hover:scale-105 active:scale-95 transition-all">
                    Explore Drops
                </button>
            </div>
        </main>
    );
}

function Sparkles({ size, className }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
            <path d="M5 3v4" />
            <path d="M19 17v4" />
            <path d="M3 5h4" />
            <path d="M17 19h4" />
        </svg>
    );
}
