"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Story() {
    return (
        <section className="relative py-32 px-6 lg:px-12 bg-background-light dark:bg-background-dark overflow-hidden" id="story">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className="relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
                        className="aspect-[3/4] relative overflow-hidden group shadow-2xl"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?q=80&w=2000&auto=format&fit=crop"
                            alt="Bartender crafting a cocktail"
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 border border-white/10 m-6"></div>
                    </motion.div>
                    <div className="absolute -bottom-12 -right-12 w-48 h-48 border border-primary/20 -z-10 hidden md:block"></div>
                </div>

                <div className="space-y-16">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="font-sans text-primary text-xs tracking-[0.4em] uppercase mb-4 block font-semibold">
                            The Philosophy
                        </span>
                        <h2 className="font-display text-5xl md:text-7xl text-white mb-8 leading-[1.1]">
                            We believe in the <br /> <span className="text-primary italic">theatrics</span> of taste.
                        </h2>
                        <p className="font-sans text-gray-400 text-lg leading-relaxed max-w-md">
                            At Zest & Salt, every pour is a performance, every plate a narrative. We strip away the unnecessary to focus on the raw, elemental beauty of ingredients.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="border-l-2 border-primary/30 pl-8 space-y-8"
                    >
                        <p className="font-display text-2xl italic text-gray-300">
                            "Luxury isn't about excess. It's about precision. It's finding the perfect balance between the zest of citrus and the bite of brine."
                        </p>
                        <div className="flex items-center space-x-6">
                            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20">
                                <Image
                                    src="/chef.png"
                                    alt="Chef Headshot"
                                    fill
                                    className="object-cover grayscale"
                                />
                            </div>
                            <div>
                                <p className="font-display text-2xl text-white">Elena Vance</p>
                                <p className="font-sans text-[10px] text-primary uppercase tracking-[0.2em] font-bold">
                                    Executive Chef
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
