"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";

const COCKTAILS = [
    {
        title: "The Smoked Earl",
        desc: "Earl Grey infused Bourbon, Bergamot bitters, Hickory smoke.",
        tag: "Whiskey Base",
        img: "https://images.unsplash.com/photo-1574096079513-d8259312b785?q=80&w=2000&auto=format&fit=crop",
    },
    {
        title: "Velvet Botanist",
        desc: "Roku Gin, Lavender syrup, Egg white, Lemon zest.",
        tag: "Gin Base",
        img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2000&auto=format&fit=crop",
    },
    {
        title: "Midnight Voyage",
        desc: "Dark Rum, Espresso, Cacao nibs, Salted caramel foam.",
        tag: "Rum Base",
        img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=2000&auto=format&fit=crop",
    },
    {
        title: "Nebula Negroni",
        desc: "Gold-washed Gin, Italian Bitter, Vermouth, Citrus nebula.",
        tag: "Gin Base",
        img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000&auto=format&fit=crop",
    },
    {
        title: "Emerald Elixir",
        desc: "Matcha-infused Tequila, Agave, Lime, Shiso leaf.",
        tag: "Tequila Base",
        img: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?q=80&w=2000&auto=format&fit=crop",
    },
    {
        title: "Arctic Old Fashioned",
        desc: "Ice-matured Bourbon, Sea salt, Maple, Glacial zest.",
        tag: "Whiskey Base",
        img: "https://images.unsplash.com/photo-1597290282695-edc43d0e7129?q=80&w=2000&auto=format&fit=crop",
    },
];

export default function Craft() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === "left" ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
        }
    };

    return (
        <section className="py-24 md:py-32 bg-surface-light dark:bg-surface-dark overflow-hidden border-t border-white/5 dark:border-white/5" id="craft">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12 md:mb-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div>
                    <span className="font-sans text-primary text-[10px] md:text-xs tracking-[0.4em] uppercase block mb-4 font-semibold">
                        The Collection
                    </span>
                    <h2 className="font-display text-5xl md:text-8xl text-white leading-[0.9]">
                        Signature <br /> <span className="italic text-white/20">Serves</span>
                    </h2>
                </div>
                <div className="hidden md:flex space-x-6">
                    <button
                        onClick={() => scroll("left")}
                        className="w-14 h-14 rounded-full border border-white/10 dark:border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
                    >
                        <ArrowLeft className="text-white group-hover:text-black transition-colors" size={20} />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        className="w-14 h-14 rounded-full border border-white/10 dark:border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group"
                    >
                        <ArrowRight className="text-white group-hover:text-black transition-colors" size={20} />
                    </button>
                </div>
            </div>

            <div
                ref={scrollRef}
                className="flex space-x-6 md:space-x-8 overflow-x-auto no-scrollbar px-6 lg:px-12 pb-12 snap-x"
            >
                {COCKTAILS.map((cocktail, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: idx * 0.1 }}
                        className="min-w-[280px] sm:min-w-[320px] md:min-w-[450px] snap-center group cursor-pointer"
                    >
                        <div className="relative aspect-[3/4] overflow-hidden mb-6 md:mb-8 border border-white/5">
                            <Image
                                src={cocktail.img}
                                alt={cocktail.title}
                                fill
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-700"></div>
                            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
                                <span className="px-5 py-2 bg-primary text-black text-[10px] font-sans uppercase font-bold tracking-[0.2em] backdrop-blur-sm">
                                    {cocktail.tag}
                                </span>
                            </div>
                        </div>
                        <h3 className="font-display text-3xl md:text-4xl text-white mb-2 md:mb-3 group-hover:text-primary transition-colors duration-500">
                            {cocktail.title}
                        </h3>
                        <p className="font-sans text-xs md:text-sm text-gray-400 max-w-sm tracking-wide leading-relaxed">
                            {cocktail.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
