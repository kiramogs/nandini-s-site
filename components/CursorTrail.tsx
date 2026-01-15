"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TrailHeart {
    id: number;
    x: number;
    y: number;
}

export default function CursorTrail() {
    const [hearts, setHearts] = useState<TrailHeart[]>([]);
    const [isVisible, setIsVisible] = useState(false);
    const heartIdRef = useRef(0);
    const lastPositionRef = useRef({ x: 0, y: 0 });
    const throttleRef = useRef(false);

    const addHeart = useCallback((x: number, y: number) => {
        // Only add heart if moved enough distance (performance optimization)
        const dx = x - lastPositionRef.current.x;
        const dy = y - lastPositionRef.current.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 30) return; // Minimum distance between hearts

        lastPositionRef.current = { x, y };

        const newHeart: TrailHeart = {
            id: heartIdRef.current++,
            x,
            y,
        };

        setHearts(prev => [...prev.slice(-8), newHeart]); // Keep only last 8 hearts
    }, []);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (throttleRef.current) return;

        throttleRef.current = true;
        requestAnimationFrame(() => {
            addHeart(e.clientX, e.clientY);
            throttleRef.current = false;
        });
    }, [addHeart]);

    useEffect(() => {
        // Check if device supports hover (not touch)
        const mediaQuery = window.matchMedia("(hover: hover)");
        if (!mediaQuery.matches) return;

        setIsVisible(true);
        window.addEventListener("mousemove", handleMouseMove, { passive: true });

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, [handleMouseMove]);

    // Clean up old hearts
    useEffect(() => {
        const interval = setInterval(() => {
            setHearts(prev => prev.filter(heart => {
                const age = heartIdRef.current - heart.id;
                return age < 10;
            }));
        }, 500);

        return () => clearInterval(interval);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999]" aria-hidden="true">
            <AnimatePresence>
                {hearts.map((heart) => (
                    <motion.div
                        key={heart.id}
                        initial={{
                            x: heart.x - 8,
                            y: heart.y - 8,
                            scale: 0.8,
                            opacity: 0.8
                        }}
                        animate={{
                            y: heart.y - 30,
                            scale: 0.3,
                            opacity: 0
                        }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut"
                        }}
                        className="absolute"
                        style={{ willChange: "transform, opacity" }}
                    >
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="#E8C4C4"
                            opacity="0.6"
                        >
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
