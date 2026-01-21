"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from "framer-motion";

const FRAME_COUNT = 120;

export default function ScrollyHeader() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map scroll progress to frame index (1 to 120)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

    // Preload images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;

        const preloadImages = () => {
            for (let i = 1; i <= FRAME_COUNT; i++) {
                const img = new Image();
                const frameNumber = i.toString().padStart(3, "0");
                img.src = `/sequences/ezgif-frame-${frameNumber}.jpg`;
                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === FRAME_COUNT) {
                        setIsLoading(false);
                    }
                };
                loadedImages.push(img);
            }
            setImages(loadedImages);
        };

        preloadImages();
    }, []);

    // Use motion value event to draw on canvas
    useMotionValueEvent(frameIndex, "change", (latest) => {
        const context = canvasRef.current?.getContext("2d");
        if (context && images.length > 0) {
            const index = Math.floor(latest) - 1;
            const img = images[index < 0 ? 0 : index >= FRAME_COUNT ? FRAME_COUNT - 1 : index];
            if (img) {
                renderCanvas(context, img);
            }
        }
    });

    const renderCanvas = (ctx: CanvasRenderingContext2D, img: HTMLImageElement) => {
        const canvas = ctx.canvas;
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(
            img,
            0,
            0,
            img.width,
            img.height,
            centerShift_x,
            centerShift_y,
            img.width * ratio,
            img.height * ratio
        );
    };

    // Initial draw and resize handler
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Re-draw current frame if possible
                const context = canvasRef.current.getContext("2d");
                if (context && images.length > 0) {
                    const index = Math.floor(frameIndex.get()) - 1;
                    const img = images[index < 0 ? 0 : index >= FRAME_COUNT ? FRAME_COUNT - 1 : index];
                    if (img) renderCanvas(context, img);
                }
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();

        return () => window.removeEventListener("resize", handleResize);
    }, [images, frameIndex]);

    // Parallax effects for text overlays
    const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4, 1], [1, 1, 0, 0]);
    const textScale = useTransform(scrollYProgress, [0, 0.4], [1, 0.8]);
    const scrollPromptOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

    return (
        <div ref={containerRef} className="relative h-[300vh] bg-background-dark">
            {/* Sticky Canvas Container */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30 bg-gradient-to-b from-transparent via-transparent to-background-dark" />

                {/* Loading State - Replaced with main preloader style */}
                <AnimatePresence>
                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 1 }}
                            exit={{
                                opacity: 0,
                                transition: { duration: 1, ease: [0.76, 0, 0.24, 1] as const }
                            }}
                            className="absolute inset-0 flex flex-col items-center justify-center bg-black z-50 overflow-hidden"
                        >
                            <div className="relative flex flex-col items-center">
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="relative text-center"
                                >
                                    <h1 className="font-display text-4xl md:text-6xl text-white tracking-[0.3em] font-light">
                                        ZEST & <span className="text-primary italic">SALT</span>
                                    </h1>

                                    {/* Progress Line */}
                                    <motion.div
                                        className="h-[1px] bg-primary mt-6 mx-auto"
                                        initial={{ width: 0 }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 1.5, ease: "easeInOut" }}
                                    />
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3, duration: 0.8 }}
                                    className="mt-8"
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

                {/* Hero Content Overlay */}
                <motion.div
                    style={{ opacity: textOpacity, scale: textScale }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10"
                >
                    <p className="font-sans text-primary text-xs md:text-sm tracking-[0.5em] uppercase mb-8 font-medium">
                        Established MMXIV
                    </p>
                    <h1 className="font-display text-6xl md:text-8xl lg:text-[10rem] text-white leading-none mb-8 drop-shadow-2xl font-bold">
                        Liquid <span className="italic font-light text-primary">Gold</span>
                        <br />
                        & Culinary <span className="italic font-light text-primary">Art</span>
                    </h1>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    style={{ opacity: scrollPromptOpacity }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-10"
                >
                    <div className="w-[1px] h-24 bg-gradient-to-b from-primary to-transparent" />
                    <span className="mt-6 font-sans text-[10px] tracking-[0.3em] text-white/40 uppercase font-medium">
                        Scroll to Discover
                    </span>
                </motion.div>
            </div>
        </div>
    );
}
