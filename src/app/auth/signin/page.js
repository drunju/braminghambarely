'use client';

import { signIn } from "next-auth/react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Facebook, Mail, Sparkles, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function SignIn() {
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleEmailSignIn = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        await signIn("email", { email, callbackUrl: "/dashboard" });
        setIsSubmitting(false);
    };

    return (
        <main className="min-h-screen flex items-center justify-center px-6 bg-gray-50/50">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white rounded-[40px] p-12 shadow-2xl relative z-10 border border-gray-100"
            >
                <div className="text-center mb-10">
                    <Link href="/" className="text-3xl font-black tracking-tighter text-gradient mb-6 inline-block">
                        BRAMINGHAM
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900">Entrance</h1>
                    <p className="text-gray-500 font-medium">Join the elite creator ecosystem.</p>
                </div>

                <div className="space-y-4 mb-8">
                    <button
                        onClick={() => signIn("facebook", { callbackUrl: "/dashboard" })}
                        className="w-full py-4 px-6 bg-[#1877F2] text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-all active:scale-[0.98] shadow-lg shadow-blue-100"
                    >
                        <Facebook size={20} /> Continue with Facebook
                    </button>
                </div>

                <div className="relative mb-8 text-center">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-100"></div>
                    </div>
                    <span className="relative z-10 bg-white px-4 text-xs font-bold text-gray-400 uppercase tracking-widest">or email magic link</span>
                </div>

                <form onSubmit={handleEmailSignIn} className="space-y-4">
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="email"
                            placeholder="Your email address"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-12 pr-6 py-5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:border-primary transition-all font-medium"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-5 bg-gray-900 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-black active:scale-[0.98] transition-all shadow-xl shadow-gray-200 disabled:opacity-50"
                    >
                        {isSubmitting ? "Generating Link..." : "Send Magic Link"} <ChevronRight size={20} />
                    </button>
                </form>

                <p className="mt-10 text-[10px] text-gray-400 font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2">
                    <Sparkles size={12} className="text-primary" /> Confidential & Secure Processing
                </p>
            </motion.div>
        </main>
    );
}
