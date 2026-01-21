"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate initial load or wait for resources
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2800); // 2.8 seconds for a premium feel

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    key="preloader"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        y: "-100%",
                        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] as const }
                    }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black overflow-hidden"
                >
                    {/* Circular SVG Progress */}
                    <div className="relative flex flex-col items-center">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="relative"
                        >
                            <h1 className="font-display text-4xl md:text-6xl text-white tracking-[0.3em] font-light">
                                ZEST & <span className="text-primary italic">SALT</span>
                            </h1>

                            {/* Progress Line */}
                            <motion.div
                                className="h-[1px] bg-primary mt-6 mx-auto"
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="mt-8 overflow-hidden"
                        >
                            <p className="font-sans text-[10px] uppercase tracking-[0.5em] text-gray-400">
                                Crafting Culinary Narrative
                            </p>
                        </motion.div>
                    </div>

                    {/* Grid Background Effect */}
                    <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none">
                        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                        <div className="absolute inset-y-0 left-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
                        <div className="absolute inset-y-0 right-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
