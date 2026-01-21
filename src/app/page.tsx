"use client";

import Navbar from "@/components/Navbar";
import ScrollyHeader from "@/components/ScrollyHeader";
import Story from "@/components/Story";
import Craft from "@/components/Craft";
import Reservations from "@/components/Reservations";
import Footer from "@/components/Footer";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="min-h-screen bg-background-light dark:bg-background-dark selection:bg-primary selection:text-black">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      <ScrollyHeader />
      <Story />

      {/* Quote Section */}
      <section className="relative py-64 flex items-center justify-center overflow-hidden bg-background-dark">
        <div className="relative z-10 max-w-4xl px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="font-display text-8xl text-primary opacity-30 leading-none">"</span>
            <h2 className="font-display text-4xl md:text-6xl text-white italic leading-tight mb-12 -mt-8">
              Zest & Salt isn't just a bar. It's a sanctuary for the senses, where time slows down with every sip.
            </h2>
            <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-white/50 font-bold">— The Culinary Review, 2023</p>
          </motion.div>
        </div>
      </section>

      <Craft />
      <Reservations />
      <Footer />
    </main>
  );
}
