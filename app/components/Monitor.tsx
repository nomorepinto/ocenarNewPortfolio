"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface MonitorProps {
    children: ReactNode;
}

export default function Monitor({ children }: MonitorProps) {
    return (
        <div className="relative w-full max-w-5xl mx-auto aspect-video">
            {/* Monitor Frame */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full h-full bg-tokyo-secondary/80 rounded-2xl p-4 border border-tokyo-blue/30 shadow-[0_0_50px_rgba(122,162,247,0.15)] relative z-10"
            >
                {/* Screen Area (The "Glass") */}
                <div className="w-full h-full relative overflow-hidden rounded-lg bg-black/50 border border-white/5 group">
                    {/* Scanline effect overlay */}
                    <div className="absolute inset-0 z-20 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none opacity-10"></div>
                    <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-b from-white/5 to-transparent h-1/4"></div>

                    {/* Content Slot */}
                    <div className="relative z-10 w-full h-full">
                        {children}
                    </div>
                </div>

                {/* Monitor Stand (stylized) */}
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-32 h-16 bg-gradient-to-b from-tokyo-secondary to-transparent opacity-80 backdrop-blur-md rounded-b-xl z-0 border-x border-b border-tokyo-blue/20"></div>
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-48 h-1 bg-tokyo-blue/50 blur-sm"></div>
            </motion.div>
        </div>
    );
}
