"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

export default function Footer() {
    return (
        <footer className="relative py-16 overflow-hidden">
            {/* Floating decorations */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute"
                        initial={{
                            x: `${10 + Math.random() * 80}%`,
                            y: `${10 + Math.random() * 80}%`,
                        }}
                        animate={{
                            y: [0, -15, 0],
                            opacity: [0.3, 0.6, 0.3],
                            rotate: [0, 10, -10, 0],
                        }}
                        transition={{
                            duration: 4 + Math.random() * 2,
                            delay: Math.random() * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        {i % 2 === 0 ? (
                            <Sparkles className="w-4 h-4 text-[#E6D9F2]" />
                        ) : (
                            <Heart className="w-3 h-3 text-[#E8C4C4] fill-[#E8C4C4]" />
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Content */}
            <div className="relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-center gap-2 text-[#9A9A9A] font-[family-name:var(--font-caveat)] text-lg"
                >
                    <span>Made with</span>
                    <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    >
                        <Heart className="w-5 h-5 text-[#E8C4C4] fill-[#E8C4C4]" />
                    </motion.div>
                    <span>and endless love</span>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-4 text-sm text-[#B8B8B8] font-[family-name:var(--font-caveat)]"
                >
                    For my Nandini, always ✨
                </motion.p>
            </div>
        </footer>
    );
}
