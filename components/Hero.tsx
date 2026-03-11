"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";


const words = ["Full-Stack Developer", "ERP Engineer", "Problem Solver", "Clean Code Advocate"];
const MotionLink = motion(Link);

export default function Hero() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: i * 0.03,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  const name = "Bhavya Mehta";

  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden">
      {/* Gradient Orbs */}
      <div className="container relative z-10 pt-20 md:pt-40">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-12 max-w-5xl"
        >
          {/* Status */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 px-9 py-4 rounded-full bg-[var(--card)] border border-[var(--border)] text-xs mono text-[var(--foreground-secondary)]">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 pulse" />
                Available for work
              </span>
            </div>
          </motion.div>

          {/* Name with letter animation */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[var(--foreground)] mb-6"
            variants={itemVariants}
          >
            {name.split("").map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                className="inline-block"
                style={{ whiteSpace: letter === " " ? "pre" : "normal" }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          {/* Animated Role */}
          <motion.div
            variants={itemVariants}
            className="h-12 md:h-14 mb-8 overflow-hidden"
          >
            <motion.p
              key={currentWordIndex}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
              className="text-2xl md:text-3xl font-medium gradient-text"
            >
              {words[currentWordIndex]}
            </motion.p>
          </motion.div>

          {/* Philosophy */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-12"
          >
            <p className="text-lg md:text-xl text-[var(--foreground-muted)] max-w-2xl leading-relaxed">
              I build reliable, well-architected software from backend APIs to
              modern web interfaces. I care about clean code, good architecture,
              and shipping things that actually work. Currently working full-time
              as a Software Developer at Odoo.
            </p>

            <div className="flex flex-wrap gap-4">
              <MotionLink
                href="/projects"
                className="inline-flex items-center justify-center h-12 w-36 rounded-full bg-[var(--accent)] text-white font-medium text-sm leading-[1] glow"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 30px var(--accent-glow)",
                }}
                whileTap={{ scale: 0.97 }}
              >
                View Projects
              </MotionLink>

              <MotionLink
                href="/contact"
                className="inline-flex items-center justify-center h-12 w-36 rounded-full border border-[var(--border)] text-[var(--foreground)] font-medium hover:bg-[var(--card-hover)]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Get in Touch
              </MotionLink>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-[var(--foreground-muted)] uppercase tracking-wider">Scroll</span>
          <svg
            className="w-5 h-5 text-[var(--foreground-muted)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div> */}
    </section>
  );
}
