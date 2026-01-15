"use client";

import { motion } from "framer-motion";
import { Heart, ChevronDown } from "lucide-react";

export default function Header() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center p-6 overflow-hidden bg-soft-gradient">
            {/* Floating decorative elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute"
                        style={{
                            left: `${15 + i * 15}%`,
                            top: `${20 + (i % 3) * 25}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 4 + i * 0.5,
                            delay: i * 0.3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Heart
                            className="text-[#E8C4C4]/30 fill-[#E8C4C4]/20"
                            size={20 + i * 8}
                        />
                    </motion.div>
                ))}
            </div>

            {/* Content */}
            <div className="relative z-10">
                {/* Pulsing heart */}
                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: [0.4, 0, 0.2, 1]
                    }}
                    className="mb-8 relative inline-block"
                >
                    <motion.div
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute inset-0 bg-[#E8C4C4] rounded-full blur-3xl scale-150"
                    />
                    <Heart
                        className="w-20 h-20 md:w-28 md:h-28 text-[#E8C4C4] fill-[#E8C4C4] relative z-10 drop-shadow-lg"
                    />
                </motion.div>

                {/* Title - Handwritten style */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 1, ease: [0.4, 0, 0.2, 1] }}
                >
                    <h1 className="text-4xl sm:text-5xl md:text-7xl mb-4 font-[family-name:var(--font-dancing)] text-[#6B5B5B]">
                        For my LOVE,
                    </h1>
                    <motion.h2
                        className="text-5xl sm:text-6xl md:text-8xl font-[family-name:var(--font-caveat)] font-bold"
                        style={{
                            background: "linear-gradient(135deg, #D4A5A5, #B8A5C7, #A5C7B8)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                        animate={{
                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                        }}
                        transition={{ duration: 5, repeat: Infinity }}
                    >
                        Nandini
                    </motion.h2>
                </motion.div>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="mt-6 text-lg md:text-xl text-[#7A7A7A] font-light font-[family-name:var(--font-caveat)]"
                >
                    ✨ A little corner of love, made just for you ✨
                </motion.p>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-10 flex flex-col items-center gap-2"
            >
                <span className="text-sm text-[#9A9A9A] font-[family-name:var(--font-caveat)]">
                    Scroll to explore 💕
                </span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ChevronDown className="w-6 h-6 text-[#B8A5A5]" />
                </motion.div>
            </motion.div>
        </section>
    );
}
