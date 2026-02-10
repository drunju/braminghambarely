'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/hero-bg.png"
                    alt="Bramingham Barely Background"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Overlay for readability */}
                <div className="absolute inset-0 bg-black/50" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="z-10 relative" // Ensure z-index is above background
            >


                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto">
                    <Link
                        href="/onboarding"
                        className="group relative px-8 py-4 sm:px-10 sm:py-5 bg-white text-black rounded-full font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl w-full sm:w-auto"
                    >
                        <span className="relative z-10">Join the Roster</span>
                        <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </Link>
                    <Link
                        href="#features"
                        className="px-8 py-4 sm:px-10 sm:py-5 bg-transparent text-white border border-white rounded-full font-bold hover:bg-white/10 transition-all active:scale-95 shadow-lg w-full sm:w-auto backdrop-blur-sm"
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
                className="mt-16 sm:mt-20 flex flex-col items-center space-y-4 z-10 relative"
            >
                <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-white bg-gray-100 overflow-hidden ring-1 ring-gray-100/50">
                            <div className="w-full h-full bg-gradient-to-br from-pink-200 to-pink-50" />
                        </div>
                    ))}
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-white bg-soft-pink flex items-center justify-center text-[10px] font-bold text-primary ring-1 ring-gray-100/50">
                        50+
                    </div>
                </div>
                <p className="text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-widest drop-shadow-md">Trusted by leading creators</p>
            </motion.div>
        </section>
    );
}
