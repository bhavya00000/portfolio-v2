"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    label: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "C", "C++", "Java"],
  },
  {
    label: "Frontend",
    skills: ["React", "Angular", "Next.js", "OWL 2.0", "Redux", "Tailwind CSS", "Bootstrap"],
  },
  {
    label: "Backend",
    skills: ["Node.js", "Express", "Django", "Flask", "REST APIs"],
  },
  {
    label: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Prisma"],
  },
  {
    label: "Tools",
    skills: ["Git", "Docker", "Postman", "JWT", "AWS", "Odoo.sh"],
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  const fade = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-[90ch]"
        >
          {/* Label */}
          <motion.span
            variants={fade}
            className="mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-16"
          >
            01 / About
          </motion.span>

          {/* Paragraphs */}
          <div className="paragraph">
            <motion.p
              variants={fade}
              className="lines"
            >
              Hey, I&apos;m{" "}
              <span className="text-[var(--foreground)] font-normal">
                Bhavya
              </span>
              . I&apos;m a software developer. I work across the
              full stack - backend services, databases, REST APIs, frontend
              interfaces and I&apos;m comfortable picking up whatever the project
              needs. I currently work full-time at
              Odoo,
              where I ship enterprise features end to end.
            </motion.p>

            <motion.p
              variants={fade}
              className="lines"
            >
              Outside of work, I build my own projects - a trading dashboard, an
              encrypted chat app, a price comparison scraper, a restaurant
              management system. Each one built because I wanted to solve
              something or learn something, not to pad a portfolio.
            </motion.p>

            <motion.p
              variants={fade}
              className="lines"
            >
              I&apos;m a generalist at heart. I&apos;ll work in whatever the tech stack calls for. I enjoy the
              problem solving side of engineering more than being attached to any
              particular framework.
            </motion.p>
          </div>

          {/* Availability */}
          <motion.p
            variants={fade}
            className="mono text-sm  h-14"
          >
            → Open to freelance projects, collaborations, and full stack opportunities.
          </motion.p>

          {/* Skills */}
          <motion.div variants={fade} className="skills-section">
            <h3 className="skills-section-title">Skills & Technologies</h3>
            <div className="skills-list">
              {skillCategories.map((category, catIndex) => (
                <motion.div
                  key={category.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.5, delay: 0.3 + catIndex * 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="skills-category-label">{category.label}</span>
                  <div className="skills-tags">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.span
                        key={skill}
                        className="skill-tag"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3, delay: 0.3 + catIndex * 0.15 + skillIndex * 0.05, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
