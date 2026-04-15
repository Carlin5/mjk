"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800);
          }, 500);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.1,
            filter: "blur(20px)"
          }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950 overflow-hidden"
        >
          {/* Animated Background Grid */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: `
                linear-gradient(rgba(201, 162, 39, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(201, 162, 39, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
              animation: 'gridMove 20s linear infinite'
            }} />
          </div>

          {/* Floating 3D Geometric Shapes */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Floating Cube */}
            <motion.div
              animate={{
                rotateX: [0, 360],
                rotateY: [0, 360],
                z: [0, 100, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="absolute top-20 left-20 w-32 h-32"
            >
              <div className="absolute inset-0 border-2 border-mjk-gold/30" 
                style={{ transform: "translateZ(64px)" }} />
              <div className="absolute inset-0 border-2 border-mjk-gold/20" 
                style={{ transform: "rotateY(90deg) translateZ(64px)" }} />
              <div className="absolute inset-0 border-2 border-mjk-gold/20" 
                style={{ transform: "rotateY(180deg) translateZ(64px)" }} />
              <div className="absolute inset-0 border-2 border-mjk-gold/20" 
                style={{ transform: "rotateY(270deg) translateZ(64px)" }} />
              <div className="absolute inset-0 border-2 border-mjk-gold/10" 
                style={{ transform: "rotateX(90deg) translateZ(64px)" }} />
              <div className="absolute inset-0 border-2 border-mjk-gold/10" 
                style={{ transform: "rotateX(270deg) translateZ(64px)" }} />
            </motion.div>

            {/* Floating Pyramid */}
            <motion.div
              animate={{
                rotateZ: [0, 360],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute bottom-32 right-32 w-24 h-24"
            >
              <div className="w-0 h-0 border-l-[48px] border-r-[48px] border-b-[80px] border-l-transparent border-r-transparent border-b-mjk-gold/20" />
            </motion.div>

            {/* Floating Rings */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  rotate: 360,
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 10 + i * 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute rounded-full border-2 border-mjk-blue/20"
                style={{
                  width: `${200 + i * 100}px`,
                  height: `${200 + i * 100}px`,
                  top: '50%',
                  left: '50%',
                  marginTop: `-${(200 + i * 100) / 2}px`,
                  marginLeft: `-${(200 + i * 100) / 2}px`,
                }}
              />
            ))}
          </div>

          {/* Central Content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* MJK Logo Animation */}
            <motion.div
              initial={{ scale: 0, rotateY: 180 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{ duration: 1, type: "spring", stiffness: 100 }}
              className="mb-8"
            >
              <div className="relative w-40 h-40">
                {/* Outer Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-mjk-gold/40"
                />
                
                {/* Inner Ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-2 rounded-full border border-mjk-gold/30"
                />

                {/* Center Logo */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-mjk-blue to-slate-900 flex items-center justify-center shadow-2xl shadow-mjk-gold/20">
                  <span className="text-4xl font-bold text-white tracking-wider">
                    MJK
                  </span>
                </div>

                {/* Orbiting Dots */}
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 0.25
                    }}
                    className="absolute inset-0"
                  >
                    <div 
                      className="absolute w-3 h-3 rounded-full bg-mjk-gold shadow-lg shadow-mjk-gold/50"
                      style={{
                        top: '0',
                        left: '50%',
                        transform: 'translateX(-50%)',
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Text Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <h1 className="text-3xl font-light text-white tracking-[0.3em] mb-2">
                <span className="font-bold text-mjk-gold">MJK</span> ASSOCIATED
              </h1>
              <p className="text-slate-400 text-sm tracking-[0.5em] uppercase">
                Consultants Ltd
              </p>
            </motion.div>

            {/* Loading Bar */}
            <div className="mt-12 w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-mjk-blue via-mjk-gold to-mjk-blue"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Loading Percentage */}
            <motion.div
              className="mt-4 font-mono text-mjk-gold text-lg"
              key={Math.floor(progress)}
            >
              {Math.min(Math.floor(progress), 100)}%
            </motion.div>

            {/* Loading Text */}
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="mt-2 text-slate-500 text-xs tracking-widest uppercase"
            >
              {progress < 30 && "Initializing..."}
              {progress >= 30 && progress < 60 && "Loading Assets..."}
              {progress >= 60 && progress < 85 && "Preparing Experience..."}
              {progress >= 85 && "Ready"}
            </motion.p>
          </div>

          {/* Particle Effects */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                  y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                  scale: 0,
                  opacity: 0 
                }}
                animate={{ 
                  y: [null, -100],
                  scale: [0, 1, 0],
                  opacity: [0, 0.8, 0]
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                  ease: "easeOut"
                }}
                className="absolute w-1 h-1 rounded-full bg-mjk-gold"
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
