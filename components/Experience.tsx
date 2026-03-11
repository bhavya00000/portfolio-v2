"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    period: "2024",
    title: "Software Developer Intern",
    company: "Odoo India",
    location: "Gandhinagar, Gujarat",
    description:
      "Developed enterprise-scale ERP solutions, building custom modules and business logic for real-world applications.",
    highlights: [
      "Built Estate Management System from scratch",
      "Converted OWL components to Python wizards",
      "Implemented custom rental pricing logic",
      "Worked with cross-functional teams",
    ],
    current: false,
  },
  {
    period: "2023 — Present",
    title: "Full-Stack Developer",
    company: "Freelance / Personal Projects",
    location: "Remote",
    description:
      "Building production-ready applications with modern frameworks, focusing on clean architecture and user experience.",
    highlights: [
      "Developed expense management applications",
      "Built habit tracking and productivity tools",
      "Implemented REST APIs and database systems",
      "Created responsive, accessible interfaces",
    ],
    current: true,
  },
  {
    period: "2020 — 2024",
    title: "B.E. Computer Engineering",
    company: "Gujarat Technological University",
    location: "India",
    description:
      "Studied core computer science fundamentals with focus on practical software development.",
    highlights: [
      "Strong foundation in DSA and algorithms",
      "Database systems and software engineering",
      "Team projects and technical presentations",
    ],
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
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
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
            04 / Experience
          </motion.span>

          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--foreground)] mb-16"
          >
            Where I&apos;ve worked
          </motion.h2>

          <div className="relative border-l border-[var(--border)] ml-3 md:ml-0 md:border-l-0">
            {/* Timeline Line (Desktop) */}
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-px bg-[var(--border)] hidden md:block"
              style={{ left: '30%' }}
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const }}
            />

            <div className="space-y-16">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.title + exp.company}
                  variants={itemVariants}
                  custom={index}
                  className="relative pl-8 md:pl-0 md:grid md:grid-cols-12 gap-8 md:gap-16 items-start"
                >
                  {/* Desktop Timeline Dot */}
                  <motion.div
                    className="absolute top-2 w-3 h-3 rounded-full border-2 border-[var(--accent)] bg-[var(--background)] hidden md:block z-10"
                    style={{ left: 'calc(30% - 6px)' }}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.3 + index * 0.2, duration: 0.4, type: "spring" }}
                  >
                   {exp.current && (
                      <span className="absolute inset-0 rounded-full bg-[var(--accent)] animate-ping opacity-75" />
                    )}
                  </motion.div>

                  {/* Mobile Timeline Dot */}
                  <div className="absolute left-[-6.5px] top-2 w-3 h-3 rounded-full border-2 border-[var(--accent)] bg-[var(--background)] md:hidden">
                    {exp.current && (
                      <span className="absolute inset-0 rounded-full bg-[var(--accent)] animate-ping opacity-75" />
                    )}
                  </div>

                  {/* Period */}
                  <div className="md:col-span-4 md:text-right md:pr-12 pt-1.5">
                    <span className="mono text-sm text-[var(--foreground-muted)] tracking-wide">
                      {exp.period}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="md:col-span-8">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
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
                      {exp.company} <span className="text-[var(--foreground-muted)] font-normal text-sm ml-2">in {exp.location}</span>
                    </p>
                    
                    <p className="text-[var(--foreground-secondary)] leading-relaxed mb-6 max-w-2xl">
                      {exp.description}
                    </p>

                    <ul className="space-y-2">
                      {exp.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-sm text-[var(--foreground-muted)] flex items-start gap-3"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0 opacity-50" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
