"use client";

import { motion, Variants } from "framer-motion";
import { Sun, Sparkles, Heart, Waves } from "lucide-react";

const messages = [
    {
        id: 1,
        text: "You are my SUNSHINE ☀️",
        icon: Sun,
        bg: "bg-[#FFF8E7]",
        border: "border-[#FFE4B5]/50",
        iconColor: "text-amber-400",
    },
    {
        id: 2,
        text: "I am so proud of YOU ✨",
        icon: Sparkles,
        bg: "bg-[#F5F0FF]",
        border: "border-[#E6D9F2]/50",
        iconColor: "text-violet-400",
    },
    {
        id: 3,
        text: "I love how you handle everything 🌊",
        icon: Waves,
        bg: "bg-[#F0F8FF]",
        border: "border-[#D4E8F2]/50",
        iconColor: "text-cyan-500",
    },
    {
        id: 4,
        text: "I love YOU sooooo much 💕",
        icon: Heart,
        bg: "bg-[#FFF5F5]",
        border: "border-[#F4D4D4]/50",
        iconColor: "text-rose-400",
    },
];

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: [0.4, 0, 0.2, 1]
        }
    },
};

export default function LoveMessages() {
    return (
        <section className="py-24 px-6 relative">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                    className="text-3xl md:text-5xl font-[family-name:var(--font-dancing)] text-[#6B5B5B] text-center mb-16"
                >
                    Little Reminders for You 💌
                </motion.h2>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {messages.map((msg) => {
                        const Icon = msg.icon;
                        return (
                            <motion.div
                                key={msg.id}
                                variants={itemVariants}
                                whileHover={{
                                    y: -8,
                                    scale: 1.02,
                                    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
                                }}
                                className="group"
                            >
                                <div className={`
                  ${msg.bg} ${msg.border}
                  rounded-3xl p-8 h-full
                  border-2 shadow-soft
                  transition-all duration-500
                  hover:shadow-lg
                `}>
                                    <div className="flex flex-col items-center text-center gap-5">
                                        {/* Icon with gentle animation */}
                                        <motion.div
                                            animate={msg.id === 1 ? { rotate: 360 } : {}}
                                            transition={{
                                                duration: 20,
                                                repeat: Infinity,
                                                ease: "linear"
                                            }}
                                            className="relative"
                                        >
                                            <Icon className={`w-14 h-14 ${msg.iconColor}`} />
                                        </motion.div>

                                        {/* Text */}
                                        <p className="text-xl md:text-2xl font-[family-name:var(--font-caveat)] text-[#5A5A5A] leading-relaxed">
                                            {msg.text}
                                        </p>
                                    </div>

                                    {/* Floating hearts for love message */}
                                    {msg.id === 4 && (
                                        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                                            {[...Array(4)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    className="absolute"
                                                    initial={{
                                                        x: `${20 + i * 20}%`,
                                                        y: "100%",
                                                        opacity: 0,
                                                    }}
                                                    animate={{
                                                        y: "-20%",
                                                        opacity: [0, 0.8, 0],
                                                    }}
                                                    transition={{
                                                        duration: 4,
                                                        delay: i * 0.8,
                                                        repeat: Infinity,
                                                        ease: "easeOut"
                                                    }}
                                                >
                                                    <Heart className="w-4 h-4 text-rose-300 fill-rose-300" />
                                                </motion.div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
