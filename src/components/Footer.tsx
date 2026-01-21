"use client";

import Link from "next/link";
import { Twitter, Instagram, Facebook } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-surface-dark py-32 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center md:items-start text-center md:text-left space-y-16 md:space-y-0">
                <div className="space-y-8">
                    <Link href="/" className="font-display text-4xl tracking-wider text-white block">
                        Zest <span className="text-primary">&</span> Salt
                    </Link>
                    <p className="font-sans text-sm text-gray-400 leading-relaxed tracking-wide">
                        42 Collins St, Melbourne<br />
                        VIC 3000, Australia<br />
                        <span className="text-primary mt-4 block">+61 3 9650 1234</span>
                    </p>
                </div>

                <div className="flex flex-col items-center md:items-start space-y-8">
                    <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gray-400 font-bold">Follow Us</span>
                    <div className="flex space-x-6">
                        <Link href="#" className="w-12 h-12 flex items-center justify-center rounded-full border border-white/10 dark:border-white/10 hover:border-primary hover:text-primary transition-all duration-300 text-gray-400">
                            <Twitter size={18} />
                        </Link>
                        <Link href="#" className="w-12 h-12 flex items-center justify-center rounded-full border border-white/10 dark:border-white/10 hover:border-primary hover:text-primary transition-all duration-300 text-gray-400">
                            <Instagram size={18} />
                        </Link>
                        <Link href="#" className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 dark:border-white/10 hover:border-primary hover:text-primary transition-all duration-300 text-gray-500">
                            <Facebook size={18} />
                        </Link>
                    </div>
                </div>

                <div className="font-sans text-[10px] text-gray-400 uppercase tracking-[0.3em] font-medium">
                    © 2024 Zest & Salt. <br className="md:hidden" /> All rights reserved.
                </div>
            </div>
        </footer>
    );
}
