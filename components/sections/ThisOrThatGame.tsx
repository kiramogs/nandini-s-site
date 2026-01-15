"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const questions = [
    { left: "Beach walk at sunset 🌅", right: "Dinner date under the stars 🌟" },
    { left: "Pasta 🍝", right: "Pizza 🍕" },
    { left: "Morning coffee together ☕", right: "Evening tea time 🍵" },
    { left: "Movie night at home 🎬", right: "Stargazing outdoors ✨" },
    { left: "Ice cream date 🍦", right: "Dessert cafe 🧁" },
    { left: "Dancing in the rain 🌧️", right: "Cozy blanket cuddles ☁️" },
    { left: "Road trip adventure 🚗", right: "Staycation weekend 🏠" },
    { left: "Flowers surprise 💐", right: "Handwritten love letter 💌" },
];

export default function ThisOrThat() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [completed, setCompleted] = useState(false);
    const [hovered, setHovered] = useState<"left" | "right" | null>(null);

    const handleChoice = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setCompleted(true);
            triggerConfetti();
        }
    };

    const triggerConfetti = () => {
        const colors = ["#E8C4C4", "#D4DCC4", "#E6D9F2", "#FFE4B5"];
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors,
        });
        setTimeout(() => {
            confetti({
                particleCount: 50,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors,
            });
            confetti({
                particleCount: 50,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors,
            });
        }, 200);
    };

    const restart = () => {
        setCurrentIndex(0);
        setCompleted(false);
    };

    return (
        <section className="py-24 px-6 relative bg-soft-gradient">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-3xl md:text-5xl font-[family-name:var(--font-dancing)] text-[#6B5B5B] text-center mb-4"
                >
                    This or That? 🤔
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-[#9A9A9A] text-center mb-12 font-[family-name:var(--font-caveat)] text-lg"
                >
                    Let&apos;s dream about our perfect moments together 💭
                </motion.p>

                <div className="min-h-[350px] flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        {!completed ? (
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                                className="w-full grid grid-cols-1 md:grid-cols-2 gap-6"
                            >
                                {/* Left option */}
                                <motion.button
                                    onHoverStart={() => setHovered("left")}
                                    onHoverEnd={() => setHovered(null)}
                                    onClick={handleChoice}
                                    whileHover={{ scale: 1.03, y: -5 }}
                                    whileTap={{ scale: 0.98 }}
                                    transition={{ duration: 0.3 }}
                                    className={`
                    bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-10 
                    border-2 border-[#E8C4C4]/30 shadow-soft
                    transition-all duration-300
                    ${hovered === "left" ? "border-[#E8C4C4] bg-[#FFF5F5]/80" : ""}
                    ${hovered === "right" ? "opacity-50" : ""}
                  `}
                                >
                                    <span className="text-xl md:text-2xl font-[family-name:var(--font-caveat)] text-[#5A5A5A]">
                                        {questions[currentIndex].left}
                                    </span>
                                </motion.button>

                                {/* Right option */}
                                <motion.button
                                    onHoverStart={() => setHovered("right")}
                                    onHoverEnd={() => setHovered(null)}
                                    onClick={handleChoice}
                                    whileHover={{ scale: 1.03, y: -5 }}
                                    whileTap={{ scale: 0.98 }}
                                    transition={{ duration: 0.3 }}
                                    className={`
                    bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-10 
                    border-2 border-[#D4DCC4]/30 shadow-soft
                    transition-all duration-300
                    ${hovered === "right" ? "border-[#D4DCC4] bg-[#F5FFF5]/80" : ""}
                    ${hovered === "left" ? "opacity-50" : ""}
                  `}
                                >
                                    <span className="text-xl md:text-2xl font-[family-name:var(--font-caveat)] text-[#5A5A5A]">
                                        {questions[currentIndex].right}
                                    </span>
                                </motion.button>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                                className="text-center bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-soft border border-[#E8C4C4]/20"
                            >
                                <motion.div
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="text-6xl mb-6"
                                >
                                    💕
                                </motion.div>
                                <h3 className="text-2xl md:text-4xl font-[family-name:var(--font-dancing)] text-[#6B5B5B] mb-4">
                                    Perfect Choices!
                                </h3>
                                <p className="text-[#9A9A9A] mb-8 font-[family-name:var(--font-caveat)] text-lg">
                                    Can&apos;t wait for all these moments with you, Nandini 💕
                                </p>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={restart}
                                    className="px-8 py-3 rounded-full bg-[#E8C4C4] text-white font-[family-name:var(--font-caveat)] text-lg shadow-soft"
                                >
                                    Play Again ✨
                                </motion.button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Progress dots */}
                {!completed && (
                    <div className="flex justify-center gap-2 mt-8">
                        {questions.map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{ scale: i === currentIndex ? 1.2 : 1 }}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentIndex
                                        ? "bg-[#E8C4C4] w-6"
                                        : i < currentIndex
                                            ? "bg-[#D4DCC4]"
                                            : "bg-[#E8E8E8]"
                                    }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
