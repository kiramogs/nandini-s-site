"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";

const hugMessages = [
    "Hugging you tight...",
    "You've got this, my love",
    "Always here for you",
    "Sending all my warmth...",
    "Everything will be okay",
    "I love you, Nandini 💕",
];

export default function VirtualHug() {
    const [isHugging, setIsHugging] = useState(false);
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

    useEffect(() => {
        if (isHugging) {
            const interval = setInterval(() => {
                setCurrentMessageIndex((prev) => (prev + 1) % hugMessages.length);
            }, 2500);

            const timeout = setTimeout(() => {
                setIsHugging(false);
            }, 12000);

            return () => {
                clearInterval(interval);
                clearTimeout(timeout);
            };
        } else {
            setCurrentMessageIndex(0);
        }
    }, [isHugging]);

    return (
        <section className="py-24 px-6 relative">
            <div className="max-w-2xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                    className="text-3xl md:text-5xl font-[family-name:var(--font-dancing)] text-[#6B5B5B] mb-4"
                >
                    Need a Hug? 🤗
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-[#9A9A9A] mb-12 font-[family-name:var(--font-caveat)] text-lg"
                >
                    I&apos;m always here to hold you
                </motion.p>

                {/* Hug button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsHugging(true)}
                    className="relative group"
                >
                    {/* Glow effect */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-[#E8C4C4] rounded-full blur-2xl"
                    />

                    {/* Button */}
                    <div className="relative glass rounded-full px-12 py-8 shadow-soft border border-[#E8C4C4]/30">
                        <div className="flex flex-col items-center gap-3">
                            <motion.div
                                animate={{ scale: [1, 1.15, 1] }}
                                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <Heart className="w-12 h-12 text-[#E8C4C4] fill-[#E8C4C4]" />
                            </motion.div>
                            <span className="text-xl font-[family-name:var(--font-caveat)] text-[#6B5B5B]">
                                Click for a Hug
                            </span>
                        </div>
                    </div>
                </motion.button>
            </div>

            {/* Full screen hug overlay with ARMS */}
            <AnimatePresence>
                {isHugging && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
                        style={{
                            background: "linear-gradient(135deg, rgba(232, 196, 196, 0.95), rgba(244, 212, 212, 0.95), rgba(230, 217, 242, 0.95))",
                        }}
                    >
                        {/* LEFT ARM - Coming from left side */}
                        <motion.div
                            initial={{ x: "-100%", rotate: -15 }}
                            animate={{ x: "0%", rotate: 0 }}
                            exit={{ x: "-100%", rotate: -15 }}
                            transition={{
                                duration: 1.2,
                                ease: [0.22, 1, 0.36, 1],
                                delay: 0.2
                            }}
                            className="absolute left-0 top-1/2 -translate-y-1/2 origin-left"
                        >
                            <svg
                                viewBox="0 0 400 300"
                                className="w-[50vw] h-[40vh] md:w-[45vw] md:h-[50vh]"
                                fill="none"
                            >
                                {/* Arm shape */}
                                <motion.path
                                    d="M0 150 Q80 120 150 140 Q220 160 280 130 Q340 100 380 120 L380 180 Q340 200 280 170 Q220 140 150 160 Q80 180 0 150"
                                    fill="#F4D4D4"
                                    stroke="#E8C4C4"
                                    strokeWidth="3"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                />
                                {/* Hand */}
                                <motion.ellipse
                                    cx="370"
                                    cy="150"
                                    rx="35"
                                    ry="45"
                                    fill="#F4D4D4"
                                    stroke="#E8C4C4"
                                    strokeWidth="2"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.5, delay: 1 }}
                                />
                                {/* Fingers suggestion */}
                                <motion.path
                                    d="M390 130 Q410 125 415 135 M395 145 Q415 143 420 150 M395 160 Q415 160 418 165 M390 172 Q405 175 408 180"
                                    stroke="#E8C4C4"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1.2 }}
                                />
                            </svg>
                        </motion.div>

                        {/* RIGHT ARM - Coming from right side (mirrored SVG path) */}
                        <motion.div
                            initial={{ x: "100%", rotate: 15 }}
                            animate={{ x: "0%", rotate: 0 }}
                            exit={{ x: "100%", rotate: 15 }}
                            transition={{
                                duration: 1.2,
                                ease: [0.22, 1, 0.36, 1],
                                delay: 0.2
                            }}
                            className="absolute right-0 top-1/2 -translate-y-1/2 origin-right"
                        >
                            <svg
                                viewBox="0 0 400 300"
                                className="w-[50vw] h-[40vh] md:w-[45vw] md:h-[50vh]"
                                fill="none"
                            >
                                {/* Arm shape - mirrored path */}
                                <motion.path
                                    d="M400 150 Q320 120 250 140 Q180 160 120 130 Q60 100 20 120 L20 180 Q60 200 120 170 Q180 140 250 160 Q320 180 400 150"
                                    fill="#F4D4D4"
                                    stroke="#E8C4C4"
                                    strokeWidth="3"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                />
                                {/* Hand */}
                                <motion.ellipse
                                    cx="30"
                                    cy="150"
                                    rx="35"
                                    ry="45"
                                    fill="#F4D4D4"
                                    stroke="#E8C4C4"
                                    strokeWidth="2"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.5, delay: 1 }}
                                />
                                {/* Fingers - mirrored */}
                                <motion.path
                                    d="M10 130 Q-10 125 -15 135 M5 145 Q-15 143 -20 150 M5 160 Q-15 160 -18 165 M10 172 Q-5 175 -8 180"
                                    stroke="#E8C4C4"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1.2 }}
                                />
                            </svg>
                        </motion.div>

                        {/* Floating hearts */}
                        {[...Array(8)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute"
                                initial={{
                                    x: `${Math.random() * 100}vw`,
                                    y: "100vh",
                                    opacity: 0,
                                    scale: 0.5
                                }}
                                animate={{
                                    y: "-20vh",
                                    opacity: [0, 1, 0],
                                    scale: [0.5, 1, 0.5],
                                    rotate: [0, 20, -20, 0]
                                }}
                                transition={{
                                    duration: 4,
                                    delay: i * 0.4 + 1,
                                    repeat: Infinity,
                                    ease: "easeOut"
                                }}
                            >
                                <Heart className="w-6 h-6 text-[#E8C4C4] fill-[#E8C4C4]" />
                            </motion.div>
                        ))}

                        {/* Content */}
                        <motion.div
                            className="relative z-10 text-center px-6"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 1.5, duration: 0.8 }}
                        >
                            {/* Beating heart */}
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 0.8, repeat: Infinity }}
                                className="mb-8 inline-block"
                            >
                                <Heart className="w-20 h-20 md:w-28 md:h-28 text-[#D4A5A5] fill-[#D4A5A5]" />
                            </motion.div>

                            {/* Message */}
                            <AnimatePresence mode="wait">
                                <motion.p
                                    key={currentMessageIndex}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                                    className="text-3xl md:text-5xl font-[family-name:var(--font-dancing)] text-[#6B5B5B]"
                                >
                                    {hugMessages[currentMessageIndex]}
                                </motion.p>
                            </AnimatePresence>
                        </motion.div>

                        {/* Close button */}
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 2 }}
                            onClick={() => setIsHugging(false)}
                            className="absolute top-8 right-8 p-3 rounded-full bg-white/50 backdrop-blur-sm text-[#7A7A7A] hover:text-[#5A5A5A] transition-colors shadow-soft"
                        >
                            <X className="w-6 h-6" />
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
