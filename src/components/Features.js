'use client';

import { motion } from 'framer-motion';
import { Target, TrendingUp, ShieldCheck } from 'lucide-react';

const features = [
    {
        title: "Bespoke Management",
        description: "Tailored strategy and account management to maximize your reach while you focus on creating.",
        icon: Target,
        color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
        title: "Aggressive Marketing",
        description: "Proprietary growth funnels and cross-platform synergy designed for rapid scaling.",
        icon: TrendingUp,
        color: "bg-pink-50 text-primary border-pink-100"
    },
    {
        title: "Confidentiality Guaranteed",
        description: "Your privacy is our priority. We operate with the highest level of discretion and security.",
        icon: ShieldCheck,
        color: "bg-gray-50 text-gray-600 border-gray-100"
    }
];

export default function Features() {
    return (
        <section id="features" className="py-32 px-6 sm:px-10 max-w-7xl mx-auto">
            <div className="text-center mb-20">
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-primary mb-4">The Gold Standard</h2>
                <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight">Built for Scale</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group p-10 rounded-[40px] bg-white border border-gray-50 shadow-sm hover:shadow-xl hover:shadow-gray-100/50 transition-all duration-500"
                    >
                        <div className={`w-16 h-16 rounded-2xl ${feature.color} border flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                            <feature.icon size={28} />
                        </div>
                        <h4 className="text-2xl font-bold mb-4 text-gray-900">{feature.title}</h4>
                        <p className="text-lg text-gray-500 leading-relaxed font-medium">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
