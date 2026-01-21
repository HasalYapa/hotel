"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-500 glass-nav ${isScrolled ? "py-4" : "py-8"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
                <Link
                    href="/"
                    className="font-display text-2xl lg:text-3xl tracking-widest uppercase font-bold text-white group"
                >
                    Zest{" "}
                    <span className="text-primary group-hover:rotate-12 inline-block transition-transform duration-300">
                        &
                    </span>{" "}
                    Salt
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-12 font-sans text-[10px] tracking-[0.3em] uppercase font-medium">
                    <Link href="#story" className="hover:text-primary transition-colors duration-300">
                        Our Story
                    </Link>
                    <Link href="#craft" className="hover:text-primary transition-colors duration-300">
                        The Craft
                    </Link>
                    <Link href="#menu" className="hover:text-primary transition-colors duration-300">
                        Menu
                    </Link>
                    <Link
                        href="/book"
                        className="px-8 py-3 border border-white/10 dark:border-white/10 hover:bg-primary hover:border-primary hover:text-black transition-all duration-500 backdrop-blur-sm"
                    >
                        Book a Table
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-background-dark/95 backdrop-blur-xl border-b border-white/5 py-12 px-8 flex flex-col space-y-8 text-center animate-in fade-in slide-in-from-top-4 duration-500">
                    <Link
                        href="#story"
                        className="font-display text-2xl text-white"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Our Story
                    </Link>
                    <Link
                        href="#craft"
                        className="font-display text-2xl text-white"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        The Craft
                    </Link>
                    <Link
                        href="#menu"
                        className="font-display text-2xl text-white"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Menu
                    </Link>
                    <Link
                        href="/book"
                        className="font-sans text-xs tracking-widest uppercase text-primary border border-primary/30 py-4 mx-12"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Book a Table
                    </Link>
                </div>
            )}
        </nav>
    );
}
