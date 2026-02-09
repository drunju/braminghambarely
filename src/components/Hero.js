'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="z-10"
            >
                <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] uppercase text-primary bg-soft-pink rounded-full border border-pink-100">
                    Premier British Agency
                </span>
                <h1 className="text-7xl md:text-8xl font-black tracking-tighter mb-8 leading-none text-gradient">
                    BRAMINGHAM
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed mb-12">
                    The premier British agency for elite digital creators. <br className="hidden md:block" />
                    <span className="text-gray-900 font-semibold">Bespoke management for the bold.</span>
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                    <Link
                        href="/onboarding"
                        className="group relative px-10 py-5 bg-gray-900 text-white rounded-full font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-gray-200"
                    >
                        <span className="relative z-10">Join the Roster</span>
                        <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </Link>
                    <Link
                        href="#features"
                        className="px-10 py-5 bg-white text-gray-900 border border-gray-100 rounded-full font-bold hover:bg-gray-50 transition-all active:scale-95 shadow-lg shadow-gray-50"
                    >
                        Our Methodology
                    </Link>
                </div>
            </motion.div>

            {/* Trust Signal */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="mt-20 flex flex-col items-center space-y-4"
            >
                <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-100 overflow-hidden ring-1 ring-gray-100/50">
                            <div className="w-full h-full bg-gradient-to-br from-pink-200 to-pink-50" />
                        </div>
                    ))}
                    <div className="w-12 h-12 rounded-full border-4 border-white bg-soft-pink flex items-center justify-center text-[10px] font-bold text-primary ring-1 ring-gray-100/50">
                        50+
                    </div>
                </div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Trusted by leading creators</p>
            </motion.div>
        </section>
    );
}
