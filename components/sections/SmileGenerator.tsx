"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Heart, RefreshCw } from "lucide-react";

const smileContent = [
    "You're un-brie-lievable! 🧀",
    "Are you a magician? Because whenever I look at you, everyone else disappears ✨",
    "Sending you a virtual hug loading... ██████████ 100%",
    "Remember: You are capable of amazing things! 💫",
    "ʕ•́ᴥ•̀ʔっ ♡",
    "Why did the scarecrow win an award? Because he was outstanding in his field! 🌾",
    "You make the world a better place just by being in it 🌍",
    "(ɔ◔‿◔)ɔ ♥",
    "I love you more than pizza. And that's saying A LOT 🍕",
    "Don't forget to smile today, it looks beautiful on you 😊",
    "You are stronger than you know 💪",
    "✨ You're literally magic ✨",
    "Plot twist: You're the main character 🎬",
    "Your vibe is immaculate tbh 💅",
    "Nandini, you're the best thing that happened to me 💕",
];

export default function SmileGenerator() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [liked, setLiked] = useState(false);
    const [isSpinning, setIsSpinning] = useState(false);

    const handleShuffle = useCallback(() => {
        setIsSpinning(true);
        setLiked(false);

        setTimeout(() => {
            let nextIndex;
            do {
                nextIndex = Math.floor(Math.random() * smileContent.length);
            } while (nextIndex === currentIndex);
            setCurrentIndex(nextIndex);
            setIsSpinning(false);
        }, 400);
    }, [currentIndex]);

    return (
        <section className="py-24 px-6 relative">
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-[family-name:var(--font-dancing)] text-[#6B5B5B] mb-4">
                        Need a Smile? 😊
                    </h2>
                    <p className="text-[#9A9A9A] font-[family-name:var(--font-caveat)] text-lg">
                        I&apos;ve got you covered ✨
                    </p>
                </motion.div>

                {/* Content card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 min-h-[280px] flex flex-col items-center justify-center shadow-soft border border-[#E8C4C4]/20 relative overflow-hidden"
                >
                    {/* Sparkle decorations */}
                    <Sparkles className="absolute top-6 right-6 w-5 h-5 text-[#E6D9F2]" />
                    <Sparkles className="absolute bottom-6 left-6 w-4 h-4 text-[#D4DCC4]" />

                    {/* Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                            className="text-center"
                        >
                            <p className="text-2xl md:text-3xl text-[#5A5A5A] font-[family-name:var(--font-caveat)] leading-relaxed">
                                {smileContent[currentIndex]}
                            </p>
                        </motion.div>
                    </AnimatePresence>

                    {/* Actions */}
                    <div className="flex gap-4 mt-10">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleShuffle}
                            disabled={isSpinning}
                            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#E8C4C4] text-white font-[family-name:var(--font-caveat)] text-lg shadow-soft"
                        >
                            <motion.div
                                animate={{ rotate: isSpinning ? 360 : 0 }}
                                transition={{ duration: 0.4 }}
                            >
                                <RefreshCw className="w-4 h-4" />
                            </motion.div>
                            New Smile
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setLiked(!liked)}
                            className={`p-3 rounded-full transition-colors shadow-soft ${liked
                                    ? "bg-[#FFF5F5] text-rose-400"
                                    : "bg-white/80 text-[#C4C4C4] hover:text-rose-300"
                                }`}
                        >
                            <Heart className={`w-5 h-5 ${liked ? "fill-rose-400" : ""}`} />
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
