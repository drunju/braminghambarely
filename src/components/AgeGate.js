'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, CheckSquare } from 'lucide-react';

export default function AgeGate() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const verified = localStorage.getItem('age-verified');
        if (!verified) setShow(true);
    }, []);

    const handleVerify = () => {
        localStorage.setItem('age-verified', 'true');
        setShow(false);
    };

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] bg-gray-900/40 backdrop-blur-2xl flex items-center justify-center px-6"
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        className="max-w-md w-full bg-white rounded-[40px] p-12 text-center shadow-2xl"
                    >
                        <div className="w-16 h-16 bg-soft-pink text-primary rounded-2xl flex items-center justify-center mx-auto mb-8">
                            <ShieldAlert size={32} />
                        </div>
                        <h2 className="text-3xl font-black mb-4">Adult Content</h2>
                        <p className="text-gray-500 font-medium mb-8">
                            BRAMINGHAM contains elite adult content. You must be at least 18 years old to enter.
                        </p>

                        <div className="space-y-4">
                            <button
                                onClick={handleVerify}
                                className="w-full py-5 bg-gray-900 text-white rounded-3xl font-bold text-lg hover:bg-black transition-all shadow-xl shadow-gray-200"
                            >
                                I am 18+ and wish to enter
                            </button>
                            <button
                                onClick={() => window.location.href = 'https://google.com'}
                                className="w-full py-4 text-gray-400 font-bold hover:text-gray-600 transition-colors"
                            >
                                Exit Site
                            </button>
                        </div>

                        <p className="mt-8 text-[10px] text-gray-400 font-bold uppercase tracking-widest text-center">
                            Confidentiality • Discretion • Security
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
