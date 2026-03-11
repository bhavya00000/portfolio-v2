"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    period: "July 2025 — Present",
    title: "Software Developer",
    company: "Odoo India Pvt. Ltd.",
    location: "Gandhinagar, Gujarat",
    description:
      "Building and maintaining large scale enterprise ERP software on Odoo across the full stack Python backend, PostgreSQL, and OWL 2.0 frontend components. Working in agile teams to make production ready features end to end.",
    current: true,
  },
  {
    period: "Jan 2025 — June 2025",
    title: "Software Development Intern",
    company: "Odoo India Pvt. Ltd.",
    location: "Gandhinagar, Gujarat",
    description:
      "Joined Odoo's technical team as an intern, onboarding into large scale ERP development. Built and delivered features from scratch learning Odoo's framework, Python ORM patterns, and the discipline of writing code that survives production.",
    current: false,
  },
  {
    period: "May 2024 — July 2024",
    title: "Software Development Intern",
    company: "DataLigence Infotech Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    description:
      "Contributed to a live trading dashboard project, integrating financial APIs and improving data visualisation features for real-time market data.",
    current: false,
  },
  {
    period: "2021 — 2025",
    title: "B.Tech, Computer Science & Engineering",
    company: "Pandit Deendayal Energy University",
    location: "Gandhinagar, Gujarat",
    description:
      "Studied core CS fundamentals with a strong focus on practical software engineering. Final year thesis project: a Real Estate Management System built as a full Odoo module.",
    current: false,
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section id="experience" className="section">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.span
            variants={itemVariants}
            className="mono text-sm text-[var(--accent)] mb-4 block"
          >
            03 / Experience
          </motion.span>

          <motion.h2 variants={itemVariants} className="section-heading">
            Where I&apos;ve worked
          </motion.h2>

          {/* ── Mobile layout ── */}
          <div className="md:hidden exp-mobile-wrapper">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + exp.company + "-mobile"}
                variants={itemVariants}
                className="exp-mobile-item"
              >
                {/* Left: dot + line */}
                <div className="exp-mobile-timeline">
                  <div className="exp-mobile-dot">
                    {exp.current && (
                      <span className="absolute inset-0 rounded-full bg-[var(--accent)] animate-ping opacity-75" />
                    )}
                  </div>
                  {index < experiences.length - 1 && (
                    <div className="exp-mobile-line" />
                  )}
                </div>

                {/* Right: content */}
                <div className="exp-mobile-content">
                  <span className="exp-mobile-period">{exp.period}</span>

                  <div className="exp-mobile-title-row">
                    <h3 className="exp-mobile-title">{exp.title}</h3>
                    {exp.current && (
                      <span className="exp-mobile-current-badge">Current</span>
                    )}
                  </div>

                  <p className="exp-mobile-company">
                    {exp.company}{" "}
                    <span className="exp-mobile-location">· {exp.location}</span>
                  </p>

                  <p className="exp-mobile-description">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ── Desktop layout ── */}
          <div className="hidden md:block layout-block">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + exp.company + "-desktop"}
                variants={itemVariants}
                className="grid grid-cols-12 gap-0 items-start"
              >
                {/* Period — cols 1–4, right-aligned */}
                <div className="col-span-4 experience-period">
                  <span className="mono text-sm text-[var(--foreground-muted)] tracking-wide">
                    {exp.period}
                  </span>
                </div>

                {/* Dot + line — col 5, centered */}
                <div className="col-span-1 seperator">
                  <motion.div
                    className="relative w-3 h-3 rounded-full border-2 border-[var(--accent)] bg-[var(--background)] z-10 mt-2 flex-shrink-0"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.3 + index * 0.2, duration: 0.4, type: "spring" }}
                  >
                    {exp.current && (
                      <span className="absolute inset-0 rounded-full bg-[var(--accent)] animate-ping opacity-75" />
                    )}
                  </motion.div>
                  {index < experiences.length - 1 && (
                    <div className="w-px flex-1 bg-[var(--border)] mt-2 min-h-[120px]" />
                  )}
                </div>

                {/* Content — cols 6–12 */}
                <div className="col-span-7 experience-content">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-2xl font-medium text-[var(--foreground)]">
                      {exp.title}
                    </h3>
                    {exp.current && (
                      <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider rounded border border-[var(--accent)] text-[var(--accent)]">
                        Current
                      </span>
                    )}
                  </div>

                  <p className="text-[var(--foreground-secondary)] font-medium mb-4">
                    {exp.company}{" "}
                    <span className="text-[var(--foreground-muted)] font-normal text-sm ml-2">
                      in {exp.location}
                    </span>
                  </p>

                  <p className="text-[var(--foreground-secondary)] leading-relaxed max-w-2xl text-justify">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
}