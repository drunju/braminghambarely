'use client';

import Link from 'next/link';
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navigation() {
    const { data: session } = useSession();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold tracking-tighter text-gradient">
                    BRAMINGHAM
                </Link>
                <div className="hidden md:flex items-center space-x-8">
                    <Link href="/#features" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Benefits</Link>
                    <Link href="/showcase" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Creators</Link>
                    {session ? (
                        <>
                            <Link href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Dashboard</Link>
                            <button
                                onClick={() => signOut()}
                                className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
                            >
                                Sign Out
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => signIn()}
                            className="px-6 py-2 bg-primary text-white rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all"
                        >
                            Sign In
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}
