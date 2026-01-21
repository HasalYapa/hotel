"use client";

import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Users, Clock, ChevronDown } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";

export default function Reservations() {
    const [guests, setGuests] = useState("2 Guests");
    const [time, setTime] = useState("19:00");
    const [date, setDate] = useState<Date>();

    return (
        <section className="py-48 px-6 lg:px-12 bg-background-light dark:bg-background-dark relative" id="reservations">
            <div className="max-w-5xl mx-auto border border-white/10 dark:border-white/10 p-8 md:p-24 relative overflow-hidden bg-surface-light dark:bg-surface-dark/30 backdrop-blur-sm">
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-primary/50"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-l border-primary/50 invisible overflow-hidden lg:visible"></div> {/* Placeholder for symmetry if needed */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-primary/50"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-primary/50"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-primary/50"></div>

                <div className="text-center mb-20">
                    <span className="font-sans text-primary text-xs tracking-[0.5em] uppercase block mb-6 font-semibold">
                        Secure Your Experience
                    </span>
                    <h2 className="font-display text-6xl md:text-8xl text-white leading-none">
                        Reservations
                    </h2>
                </div>

                <form className="space-y-16">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                        <div className="group relative">
                            <label className="block font-sans text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4 font-bold">
                                Date
                            </label>
                            <div className="relative">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <button className="w-full bg-transparent border-b border-white/10 text-white py-3 pr-8 focus:outline-none focus:border-primary transition-colors text-left flex justify-between items-center group-focus-within:border-primary">
                                            {date ? format(date, "PPP") : <span className="text-gray-500">Pick a date</span>}
                                            <CalendarIcon className="text-primary/40 group-focus-within:text-primary transition-colors" size={18} />
                                        </button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0 border-white/10 bg-black">
                                        <Calendar
                                            mode="single"
                                            selected={date}
                                            onSelect={setDate}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                                <CalendarIcon className="hidden absolute right-0 bottom-3 text-primary/40 pointer-events-none group-focus-within:text-primary transition-colors" size={18} />
                            </div>
                        </div>

                        <div className="group relative">
                            <label className="block font-sans text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4 font-bold">
                                Guests
                            </label>
                            <div className="relative">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <button className="w-full bg-transparent border-b border-white/10 text-white py-3 pr-8 focus:outline-none focus:border-primary transition-colors text-left flex justify-between items-center group-focus-within:border-primary">
                                            {guests}
                                            <ChevronDown className="text-primary/40 group-focus-within:text-primary transition-colors" size={18} />
                                        </button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-48">
                                        <DropdownMenuItem onClick={() => setGuests("2 Guests")}>2 Guests</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setGuests("3 Guests")}>3 Guests</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setGuests("4 Guests")}>4 Guests</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setGuests("5+ Guests")}>5+ Guests</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <Users className="hidden absolute right-0 bottom-3 text-primary/40 pointer-events-none group-focus-within:text-primary transition-colors" size={18} />
                            </div>
                        </div>

                        <div className="group relative">
                            <label className="block font-sans text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4 font-bold">
                                Time
                            </label>
                            <div className="relative">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <button className="w-full bg-transparent border-b border-white/10 text-white py-3 pr-8 focus:outline-none focus:border-primary transition-colors text-left flex justify-between items-center group-focus-within:border-primary">
                                            {time}
                                            <ChevronDown className="text-primary/40 group-focus-within:text-primary transition-colors" size={18} />
                                        </button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent className="w-48">
                                        <DropdownMenuItem onClick={() => setTime("19:00")}>19:00</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setTime("19:30")}>19:30</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setTime("20:00")}>20:00</DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setTime("20:30")}>20:30</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <Clock className="hidden absolute right-0 bottom-3 text-primary/40 pointer-events-none group-focus-within:text-primary transition-colors" size={18} />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center mt-20">
                        <Link
                            href="/book"
                            className="group relative px-16 py-5 bg-transparent overflow-hidden border border-white dark:border-white transition-all duration-500 hover:border-primary"
                        >
                            <span className="absolute inset-0 w-0 bg-primary transition-all duration-700 ease-out group-hover:w-full opacity-10"></span>
                            <span className="relative font-sans text-xs tracking-[0.4em] font-black text-white uppercase transition-colors group-hover:text-primary">
                                Find a Table
                            </span>
                        </Link>
                    </div>
                </form>
            </div>
        </section>
    );
}
