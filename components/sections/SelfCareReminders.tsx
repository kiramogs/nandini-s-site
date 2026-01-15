"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Droplets, Moon, Sparkles, Heart, Plus } from "lucide-react";

const reminders = [
    {
        icon: Droplets,
        title: "Remember to stay hydrated 💧",
        content: "Your body needs water to feel its best. Take a sip right now!",
        bg: "bg-[#F0F8FF]",
        iconColor: "text-cyan-400",
    },
    {
        icon: Moon,
        title: "Take it easy today 🌸",
        content: "It's okay to rest. The world can wait. Listen to your body and just breathe.",
        bg: "bg-[#F5F0FF]",
        iconColor: "text-violet-400",
    },
    {
        icon: Sparkles,
        title: "You're doing amazing 💪",
        content: "Even small steps are progress. I am so proud of everything you handle.",
        bg: "bg-[#FFF8E7]",
        iconColor: "text-amber-400",
    },
    {
        icon: Heart,
        title: "I'm here for you always 💕",
        content: "Whenever you need to talk, vent, or just sit in silence, I'm just a call away.",
        bg: "bg-[#FFF5F5]",
        iconColor: "text-rose-400",
    },
];

export default function SelfCareReminders() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 px-6 relative bg-soft-gradient">
            <div className="max-w-2xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-3xl md:text-5xl font-[family-name:var(--font-dancing)] text-[#6B5B5B] text-center mb-4"
                >
                    Gentle Reminders 🌷
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-[#9A9A9A] text-center mb-12 font-[family-name:var(--font-caveat)] text-lg"
                >
                    Take care of yourself, you deserve it
                </motion.p>

                <div className="space-y-4">
                    {reminders.map((item, index) => {
                        const Icon = item.icon;
                        const isOpen = openIndex === index;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                whileHover={{ y: -3 }}
                                className="group"
                            >
                                <div className={`
                  ${item.bg} rounded-2xl overflow-hidden 
                  border border-white/50 shadow-soft
                  transition-all duration-300
                `}>
                                    <button
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                        className="w-full flex items-center justify-between p-5 text-left"
                                    >
                                        <div className="flex items-center gap-4">
                                            <Icon className={`w-6 h-6 ${item.iconColor}`} />
                                            <span className="font-[family-name:var(--font-caveat)] text-lg text-[#5A5A5A]">
                                                {item.title}
                                            </span>
                                        </div>
                                        <motion.div
                                            animate={{ rotate: isOpen ? 45 : 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="text-[#9A9A9A]"
                                        >
                                            <Plus className="w-5 h-5" />
                                        </motion.div>
                                    </button>

                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                                            >
                                                <div className="px-5 pb-5 text-[#7A7A7A] font-[family-name:var(--font-caveat)] text-lg ml-10">
                                                    {item.content}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
