import Link from 'next/link';
import { Instagram, Twitter, Linkedin, ShieldCheck } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 sm:px-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2 space-y-6">
                        <Link href="/" className="text-3xl font-black tracking-tighter text-gradient font-marker">
                            BRAMINGHAM BARELY
                        </Link>
                        <p className="text-gray-500 font-medium max-w-sm">
                            The premier British agency for elite digital creators. Bespoke management for the bold.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                                <Instagram size={20} />
                            </Link>
                            <Link href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                                <Twitter size={20} />
                            </Link>
                            <Link href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                                <Linkedin size={20} />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6">Explore</h4>
                        <ul className="space-y-4">
                            <li><Link href="/showcase" className="text-gray-500 hover:text-primary transition-colors font-medium">The Roster</Link></li>
                            <li><Link href="/dashboard" className="text-gray-500 hover:text-primary transition-colors font-medium">Dashboard</Link></li>
                            <li><Link href="/onboarding" className="text-gray-500 hover:text-primary transition-colors font-medium">Join Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-gray-900 mb-6">Legal</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-gray-500 hover:text-primary transition-colors font-medium">Privacy Policy</Link></li>
                            <li><Link href="#" className="text-gray-500 hover:text-primary transition-colors font-medium">Terms of Service</Link></li>
                            <li className="flex items-center gap-2 text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full w-fit">
                                <ShieldCheck size={14} /> 18+ Certified
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-400 font-medium">
                        © {new Date().getFullYear()} Bramingham Agency. Confidentiality Guaranteed.
                    </p>
                    <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">
                        Designed for the 1%
                    </p>
                </div>
            </div>
        </footer>
    );
}
