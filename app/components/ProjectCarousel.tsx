"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Monitor from "./Monitor";

// Types based on USER_REQUEST
type TechItem = {
    name: string;
    category: "Frontend" | "Backend" | "Technologies";
};

type PortfolioItem = {
    title: string;
    url: string;
    description: string;
    techStack: string[];
    contribution: string;
    isLive: boolean;
    statusText?: string;
    height?: string;
};

interface ProjectCarouselProps {
    items: PortfolioItem[];
    allTech: TechItem[];
}

export default function ProjectCarousel({ items, allTech }: ProjectCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    // Requirement: Infinite loop
    const nextSlide = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % items.length);
    };

    const prevSlide = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") nextSlide();
            if (e.key === "ArrowLeft") prevSlide();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const currentItem = items[currentIndex];

    // Animation variants
    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.8,
            rotateY: direction > 0 ? 45 : -45,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
            scale: 1,
            rotateY: 0,
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
            scale: 0.8,
            rotateY: direction < 0 ? 45 : -45,
        }),
    };

    return (
        <div className="relative w-full max-w-7xl mx-auto px-4 py-8 perspective-1000">

            {/* Navigation Arrows */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full bg-tokyo-bg/50 backdrop-blur-md border border-tokyo-blue/30 text-tokyo-blue hover:bg-tokyo-blue/20 hover:scale-110 transition-all group"
            >
                <ChevronLeft className="w-8 h-8 group-hover:text-tokyo-cyan" />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full bg-tokyo-bg/50 backdrop-blur-md border border-tokyo-blue/30 text-tokyo-blue hover:bg-tokyo-blue/20 hover:scale-110 transition-all group"
            >
                <ChevronRight className="w-8 h-8 group-hover:text-tokyo-cyan" />
            </button>

            {/* Main Carousel Area */}
            <div className="relative h-[600px] flex items-center justify-center">
                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={currentIndex}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "spring", stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 },
                            scale: { duration: 0.4 }
                        }}
                        className="absolute w-full flex justify-center"
                    >
                        <Monitor>
                            <div className="w-full h-full flex flex-col items-center justify-center bg-tokyo-bg relative group-monitor">

                                {/* Iframe or Placeholder */}
                                {currentItem.url ? (
                                    <iframe
                                        src={currentItem.url}
                                        className="w-full h-full border-0"
                                        title={currentItem.title}
                                        sandbox="allow-scripts allow-same-origin"
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full w-full p-8 text-center bg-tokyo-secondary/90">
                                        <h3 className="text-2xl font-bold text-tokyo-purple mb-2">{currentItem.title}</h3>
                                        <p className="text-tokyo-text mb-4">Preview not available.</p>
                                    </div>
                                )}

                                {/* Overlay on hover (optional, if we want to block interaction with iframe until focused) */}
                                <div className="absolute inset-0 bg-transparent hover:pointer-events-none transition-all" />
                            </div>
                        </Monitor>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Project Details Below */}
            <div className="mt-16 text-center max-w-3xl mx-auto">
                <motion.div
                    key={`desc-${currentIndex}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-tokyo-cyan to-tokyo-green mb-4">
                        {currentItem.title}
                    </h2>

                    <p className="text-lg text-tokyo-text/90 mb-6 leading-relaxed">
                        {currentItem.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
                        {currentItem.techStack.map((tech) => (
                            <span
                                key={tech}
                                className="px-4 py-1.5 rounded-full text-sm font-semibold bg-tokyo-secondary border border-tokyo-purple/30 text-tokyo-purple shadow-[0_0_10px_rgba(187,154,247,0.1)] hover:shadow-[0_0_15px_rgba(187,154,247,0.3)] transition-all"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="inline-flex items-center gap-4 text-sm text-tokyo-muted font-mono border-t border-tokyo-text/10 pt-4">
                        <span>{currentItem.contribution}</span>
                        <span>•</span>
                        <span className={currentItem.isLive ? "text-tokyo-green" : "text-red-400"}>
                            {currentItem.isLive ? "Live" : currentItem.statusText || "Offline"}
                        </span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
