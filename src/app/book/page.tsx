"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, Variants } from "framer-motion";
import {
    GlassWater,
    ChevronDown,
    ArrowRight,
    Check,
    ChefHat,
    Grape
} from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const TIMES = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"];

export default function BookTablePage() {
    // Generate dates for the next 7 days
    const DATES = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return {
            day: d.getDate().toString(),
            month: d.toLocaleString('default', { month: 'short' }),
            label: i === 0 ? "Today" : d.toLocaleString('default', { weekday: 'short' }),
            id: d.toISOString().split('T')[0] // Use YYYY-MM-DD as unique ID
        };
    });

    const [partySize, setPartySize] = useState(2);
    const [selectedDate, setSelectedDate] = useState(DATES[0].id);
    const [selectedTime, setSelectedTime] = useState("18:30");
    const [enhancements, setEnhancements] = useState<string[]>([]);

    const toggleEnhancement = (id: string) => {
        setEnhancements(prev =>
            prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
        );
    };

    // Animation variants
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1]
            }
        }
    };

    const cardVariants: Variants = {
        initial: { scale: 1 },
        hover: {
            scale: 1.05,
            transition: { duration: 0.4, ease: "easeOut" }
        },
        tap: { scale: 0.98 }
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-grow pt-24 lg:pt-0"> {/* Padding for fixed navbar on mobile */}
                <div className="relative flex min-h-[calc(100vh-6rem)] w-full flex-col lg:flex-row overflow-hidden bg-background-dark">

                    {/* LEFT PANEL: Atmospheric Anchor */}
                    <div className="lg:w-5/12 relative h-[50vh] lg:h-auto w-full overflow-hidden group">
                        {/* Background Image simulating cinemagraph */}
                        <motion.div
                            initial={{ scale: 1.2, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 2, ease: "easeOut" }}
                            className="absolute inset-0"
                        >
                            <div className="absolute inset-0 transition-transform duration-[20s] ease-linear group-hover:scale-110">
                                <Image
                                    src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2000&auto=format&fit=crop"
                                    alt="Atmospheric Bar"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-black/30 lg:bg-black/40"></div>
                            </div>
                        </motion.div>

                        {/* Branding Overlay */}
                        <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 text-center bg-black/20 backdrop-blur-[2px]">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                className="w-16 h-16 mb-6 border border-primary/50 rounded-full flex items-center justify-center bg-black/20 backdrop-blur-sm"
                            >
                                <GlassWater className="text-primary" size={32} />
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, letterSpacing: "0.5em" }}
                                animate={{ opacity: 1, letterSpacing: "0.3em" }}
                                transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                                className="text-white text-4xl lg:text-6xl font-display font-bold uppercase mb-4"
                            >
                                ZEST & SALT
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6 }}
                                className="text-primary text-sm lg:text-base tracking-[0.3em] uppercase font-sans font-medium"
                            >
                                A sanctuary of taste
                            </motion.p>

                            <div className="lg:hidden absolute bottom-8 animate-bounce text-white/50">
                                <ChevronDown size={24} />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT PANEL: Scrollytelling Form */}
                    <div className="lg:w-7/12 flex flex-col bg-background-dark h-full relative overflow-y-auto custom-scrollbar">

                        {/* Content Container */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            className="flex-1 px-6 pt-20 pb-12 lg:px-20 lg:pt-32 lg:pb-20 flex flex-col max-w-3xl mx-auto w-full gap-20"
                        >

                            {/* Page Heading */}
                            <motion.div variants={itemVariants} className="space-y-4">
                                <h2 className="text-4xl lg:text-6xl text-white font-display font-bold leading-tight">
                                    Reserve Your <br />
                                    <motion.span
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 1, delay: 0.8 }}
                                        className="text-primary italic inline-block"
                                    >
                                        Experience
                                    </motion.span>
                                </h2>
                                <p className="text-gray-400 font-sans text-lg font-light max-w-md">Begin your journey with us. Select your party size to check availability.</p>
                            </motion.div>

                            {/* FORM SECTION 1: The Basics */}
                            <motion.div variants={itemVariants} className="space-y-16">
                                {/* Party Size */}
                                <div className="space-y-6">
                                    <label className="text-primary/70 text-[10px] uppercase tracking-[0.3em] font-bold block">Party Size</label>
                                    <div className="flex flex-wrap gap-4">
                                        {[1, 2, 3, 4, 5, "6+"].map((size) => (
                                            <motion.button
                                                key={size}
                                                whileHover="hover"
                                                whileTap="tap"
                                                variants={cardVariants}
                                                onClick={() => setPartySize(typeof size === 'string' ? 6 : size)}
                                                className={cn(
                                                    "w-12 h-12 rounded-full border transition-all duration-300 flex items-center justify-center font-sans text-lg",
                                                    (partySize === size || (size === "6+" && partySize === 6))
                                                        ? "bg-primary border-primary text-black font-bold shadow-[0_0_20px_rgba(192,161,93,0.3)]"
                                                        : "border-white/10 text-white hover:border-primary/50 hover:text-primary"
                                                )}
                                            >
                                                {size}
                                            </motion.button>
                                        ))}
                                    </div>
                                </div>

                                {/* Date Selection */}
                                <div className="space-y-6">
                                    <label className="text-primary/70 text-[10px] uppercase tracking-[0.3em] font-bold block">Select Date</label>
                                    <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
                                        {DATES.map((d) => (
                                            <motion.div
                                                key={d.id}
                                                whileHover="hover"
                                                whileTap="tap"
                                                variants={cardVariants}
                                                onClick={() => setSelectedDate(d.id)}
                                                className={cn(
                                                    "flex-shrink-0 flex flex-col items-center justify-center w-20 h-24 rounded-xl cursor-pointer transition-all duration-300 border",
                                                    selectedDate === d.id
                                                        ? "bg-primary border-primary text-black shadow-lg scale-105"
                                                        : "bg-surface-dark border-white/5 text-gray-400 hover:border-primary/30 hover:translate-y-[-4px]"
                                                )}
                                            >
                                                <span className={cn("text-xs uppercase font-sans tracking-widest mb-1 opacity-70", selectedDate === d.id && "font-bold text-black/60")}>{d.month}</span>
                                                <span className={cn("text-3xl font-bold font-display", selectedDate === d.id ? "text-black" : "text-white")}>{d.day}</span>
                                                <span className={cn("text-[10px] uppercase font-sans tracking-tighter mt-1 opacity-60", selectedDate === d.id && "text-black/60")}>{d.label || "Day"}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Time Selection */}
                                <div className="space-y-6">
                                    <label className="text-primary/70 text-[10px] uppercase tracking-[0.3em] font-bold block">Available Times</label>
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                        {TIMES.map((t, idx) => (
                                            <motion.button
                                                key={t}
                                                whileHover={idx !== 0 ? "hover" : ""}
                                                whileTap={idx !== 0 ? "tap" : ""}
                                                variants={cardVariants}
                                                disabled={idx === 0}
                                                onClick={() => setSelectedTime(t)}
                                                className={cn(
                                                    "py-3 px-4 rounded-lg border text-sm font-sans transition-all duration-300 relative overflow-hidden",
                                                    idx === 0
                                                        ? "border-white/5 text-white/10 cursor-not-allowed"
                                                        : selectedTime === t
                                                            ? "bg-primary/10 border-primary text-primary font-bold shadow-[0_0_15px_rgba(192,161,93,0.1)]"
                                                            : "border-white/10 text-gray-400 hover:border-primary/40 hover:text-white"
                                                )}
                                            >
                                                <span className="relative z-10">{t}</span>
                                                {idx === 0 && (
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <div className="w-[120%] h-[1px] bg-white/10 rotate-[-15deg]"></div>
                                                    </div>
                                                )}
                                            </motion.button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>

                            {/* FORM SECTION 2: The Experience */}
                            <motion.div variants={itemVariants} className="space-y-10 pt-16 border-t border-dashed border-white/10">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="text-3xl text-white font-display font-bold">The Experience</h3>
                                    <span className="text-[10px] text-primary font-sans uppercase tracking-widest">Optional Enhancements</span>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    {/* Enhancement Card 1 */}
                                    <motion.div
                                        whileHover="hover"
                                        whileTap="tap"
                                        variants={cardVariants}
                                        onClick={() => toggleEnhancement('chefs-table')}
                                        className={cn(
                                            "p-6 rounded-2xl bg-surface-dark border transition-all duration-500 cursor-pointer group flex flex-col h-full",
                                            enhancements.includes('chefs-table') ? "border-primary shadow-[0_0_30px_rgba(192,161,93,0.1)]" : "border-white/5 hover:border-primary/30"
                                        )}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <ChefHat className={cn("transition-colors", enhancements.includes('chefs-table') ? "text-primary" : "text-gray-500 group-hover:text-primary/70")} size={24} />
                                            <div className={cn(
                                                "w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300",
                                                enhancements.includes('chefs-table') ? "bg-primary border-primary" : "border-white/20"
                                            )}>
                                                {enhancements.includes('chefs-table') && <Check size={14} className="text-black font-bold" />}
                                            </div>
                                        </div>
                                        <h4 className="text-white font-display text-xl mb-2">Chef's Table</h4>
                                        <p className="text-gray-400 text-sm font-sans leading-relaxed mb-4 flex-1">Front row seating at the open kitchen with a personalized 7-course tasting menu.</p>
                                        <p className="text-primary text-sm font-bold font-sans tracking-wide">+ $50 pp</p>
                                    </motion.div>

                                    {/* Enhancement Card 2 */}
                                    <motion.div
                                        whileHover="hover"
                                        whileTap="tap"
                                        variants={cardVariants}
                                        onClick={() => toggleEnhancement('sommelier')}
                                        className={cn(
                                            "p-6 rounded-2xl bg-surface-dark border transition-all duration-500 cursor-pointer group flex flex-col h-full",
                                            enhancements.includes('sommelier') ? "border-primary shadow-[0_0_30px_rgba(192,161,93,0.1)]" : "border-white/5 hover:border-primary/30"
                                        )}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <Grape className={cn("transition-colors", enhancements.includes('sommelier') ? "text-primary" : "text-gray-500 group-hover:text-primary/70")} size={24} />
                                            <div className={cn(
                                                "w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300",
                                                enhancements.includes('sommelier') ? "bg-primary border-primary" : "border-white/20"
                                            )}>
                                                {enhancements.includes('sommelier') && <Check size={14} className="text-black font-bold" />}
                                            </div>
                                        </div>
                                        <h4 className="text-white font-display text-xl mb-2">Sommelier Pairing</h4>
                                        <p className="text-gray-400 text-sm font-sans leading-relaxed mb-4 flex-1">Expertly selected wines to complement each course of your meal.</p>
                                        <p className="text-primary text-sm font-bold font-sans tracking-wide">+ $80 pp</p>
                                    </motion.div>
                                </div>

                                {/* Special Requests */}
                                <div className="space-y-4">
                                    <label className="text-primary/70 text-[10px] uppercase tracking-[0.3em] font-bold block pl-1">Special Requests</label>
                                    <textarea
                                        className="w-full bg-transparent border-b border-white/10 text-white py-4 focus:outline-none focus:border-primary font-sans placeholder-gray-600 resize-none transition-colors"
                                        placeholder="Dietary restrictions, anniversary notes, or specific seating preferences..."
                                        rows={2}
                                    ></textarea>
                                </div>
                            </motion.div>

                            {/* FORM SECTION 3: Contact & Confirm */}
                            <motion.div variants={itemVariants} className="space-y-10 pt-16 border-t border-dashed border-white/10">
                                <h3 className="text-3xl text-white font-display font-bold">Contact Details</h3>
                                <div className="grid md:grid-cols-2 gap-10">
                                    <div className="group space-y-2">
                                        <label className="text-[10px] text-gray-500 font-sans uppercase tracking-[0.2em] font-bold group-focus-within:text-primary transition-colors">First Name</label>
                                        <input className="w-full bg-transparent border-b border-white/10 text-white py-2 focus:outline-none focus:border-primary font-sans transition-colors" type="text" placeholder="Jonathan" />
                                    </div>
                                    <div className="group space-y-2">
                                        <label className="text-[10px] text-gray-500 font-sans uppercase tracking-[0.2em] font-bold group-focus-within:text-primary transition-colors">Last Name</label>
                                        <input className="w-full bg-transparent border-b border-white/10 text-white py-2 focus:outline-none focus:border-primary font-sans transition-colors" type="text" />
                                    </div>
                                    <div className="group space-y-2">
                                        <label className="text-[10px] text-gray-500 font-sans uppercase tracking-[0.2em] font-bold group-focus-within:text-primary transition-colors">Email Address</label>
                                        <input className="w-full bg-transparent border-b border-white/10 text-white py-2 focus:outline-none focus:border-primary font-sans transition-colors" type="email" />
                                    </div>
                                    <div className="group space-y-2">
                                        <label className="text-[10px] text-gray-500 font-sans uppercase tracking-[0.2em] font-bold group-focus-within:text-primary transition-colors">Phone Number</label>
                                        <input className="w-full bg-transparent border-b border-white/10 text-white py-2 focus:outline-none focus:border-primary font-sans transition-colors" type="tel" />
                                    </div>
                                </div>
                            </motion.div>

                            {/* Footer Action */}
                            <motion.div variants={itemVariants} className="pt-16 pb-20">
                                <motion.button
                                    whileHover={{ scale: 1.02, y: -5 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="group relative w-full overflow-hidden rounded-lg bg-primary py-6 text-black shadow-2xl transition-all duration-500 hover:shadow-[0_0_40px_rgba(192,161,93,0.3)]"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-4 text-sm font-bold tracking-[0.3em] uppercase">
                                        Confirm Reservation
                                        <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" size={18} />
                                    </span>
                                    <div className="absolute inset-0 -translate-x-full bg-white opacity-20 transition-transform duration-500 group-hover:translate-x-0"></div>
                                </motion.button>
                                <p className="text-center text-gray-600 text-[10px] mt-6 uppercase tracking-widest font-sans">
                                    By booking, you agree to our cancellation policy. A deposit may be required.
                                </p>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
