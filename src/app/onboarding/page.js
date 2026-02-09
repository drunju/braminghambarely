'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Sparkles, User, Instagram, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function Onboarding() {
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [completed, setCompleted] = useState(false);

    const nextStep = () => setStep(step + 1);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Extract values from form (simplified for demo)
        const formData = {
            name: document.querySelector('input[placeholder="Full Name"]').value,
            instagram: document.querySelector('input[placeholder="Instagram Handle"]').value,
            revenueGoal: 'TBD' // In a real app we'd get this from state
        };

        try {
            const response = await fetch('/api/onboarding', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setCompleted(true);
            }
        } catch (error) {
            console.error('Submission failed:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (completed) {
        return (
            <main className="min-h-screen flex items-center justify-center px-6">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-md w-full text-center p-12 rounded-[40px] bg-white border border-gray-100 shadow-2xl shadow-gray-100"
                >
                    <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle2 size={40} />
                    </div>
                    <h1 className="text-3xl font-bold mb-4">Application Received</h1>
                    <p className="text-gray-600 mb-8 font-medium">Our talent scouts will review your profile and reach out within 24-48 hours. Welcome to the elite.</p>
                    <Link href="/" className="inline-block px-8 py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-black transition-all">
                        Return Home
                    </Link>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="min-h-screen py-20 px-6 sm:px-10 flex flex-col items-center">
            <div className="max-w-xl w-full">
                {/* Progress Bar */}
                <div className="flex gap-2 mb-12">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-primary' : 'bg-gray-100'}`} />
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div>
                                <h1 className="text-4xl font-black tracking-tight mb-4">Tell us about yourself</h1>
                                <p className="text-gray-500 font-medium">We only partner with creators who align with our luxury standard.</p>
                            </div>

                            <div className="space-y-4">
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        className="w-full pl-12 pr-6 py-5 bg-white border border-gray-100 rounded-3xl outline-none focus:border-primary transition-colors text-lg font-medium shadow-sm transition-all focus:shadow-lg focus:shadow-pink-50"
                                    />
                                </div>
                                <div className="relative">
                                    <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        placeholder="Instagram Handle"
                                        className="w-full pl-12 pr-6 py-5 bg-white border border-gray-100 rounded-3xl outline-none focus:border-primary transition-colors text-lg font-medium shadow-sm transition-all focus:shadow-lg focus:shadow-pink-50"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={nextStep}
                                className="w-full py-5 bg-primary text-white rounded-3xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-opacity-90 active:scale-[0.98] transition-all shadow-xl shadow-pink-100"
                            >
                                Next Step <ChevronRight size={20} />
                            </button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div>
                                <h1 className="text-4xl font-black tracking-tight mb-4">Vision & Goals</h1>
                                <p className="text-gray-500 font-medium">What is your current monthly revenue goal?</p>
                            </div>

                            <div className="grid grid-cols-1 gap-4">
                                {['$1,000 - $5,000', '$5,000 - $15,000', '$15,000 - $50,000', '$50,000+'].map((range) => (
                                    <button
                                        key={range}
                                        onClick={nextStep}
                                        className="w-full p-6 text-left bg-white border border-gray-100 rounded-3xl font-bold flex items-center justify-between group hover:border-primary hover:bg-soft-pink transition-all shadow-sm"
                                    >
                                        {range}
                                        <div className="w-6 h-6 rounded-full border-2 border-gray-200 group-hover:border-primary group-hover:bg-primary transition-all" />
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-8"
                        >
                            <div>
                                <h1 className="text-4xl font-black tracking-tight mb-4">Final Submission</h1>
                                <p className="text-gray-500 font-medium">By submitting, you agree to our confidentiality terms.</p>
                            </div>

                            <div className="p-8 bg-soft-pink border border-pink-100 rounded-[40px] space-y-4">
                                <div className="flex gap-4">
                                    <Sparkles className="text-primary shrink-0" size={24} />
                                    <p className="text-sm font-semibold text-gray-800">Exclusive access to global scouts</p>
                                </div>
                                <div className="flex gap-4">
                                    <ShieldCheck className="text-primary shrink-0" size={24} />
                                    <p className="text-sm font-semibold text-gray-800">Confidential management agreement</p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-5 bg-gray-900 text-white rounded-3xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-black active:scale-[0.98] transition-all shadow-xl shadow-gray-200 disabled:opacity-50"
                                >
                                    {isSubmitting ? 'Processing Application...' : 'Submit Application'}
                                </button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    );
}

function ShieldCheck({ size, className }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    );
}
