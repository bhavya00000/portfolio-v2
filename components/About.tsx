// "use client";

// import { motion, useInView } from "framer-motion";
// import { useRef } from "react";

// export default function About() {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-100px" });

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.15,
//         delayChildren: 0.2,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.8,
//         ease: [0.22, 1, 0.36, 1] as const,
//       },
//     },
//   };

//   return (
//     <section id="about" className="section">
//       <div className="container">
//         <motion.div
//           ref={ref}
//           variants={containerVariants}
//           initial="hidden"
//           animate={isInView ? "visible" : "hidden"}
//         >
//           <motion.span
//             variants={itemVariants}
//             className="mono text-xs uppercase tracking-widest text-[var(--accent)] mb-6 block"
//           >
//             01 / About
//           </motion.span>

//           <div className="grid md:grid-cols-12 gap-y-12 md:gap-x-16 items-start max-w-6xl mx-auto">
//             <motion.div variants={itemVariants} className="md:col-span-5 sticky top-32">
//               <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--foreground)] leading-[0.95] tracking-tight mb-8">
//                 Building systems
//                 <br />
//                 <span className="text-[var(--foreground-muted)]">that matter.</span>
//               </h2>
//             </motion.div>

//             <div className="md:col-span-7 space-y-8">
//               <motion.p
//                 variants={itemVariants}
//                 className="text-lg md:text-xl text-[var(--foreground-secondary)] leading-relaxed font-light"
//               >
//                 I&apos;m a <span className="text-[var(--foreground)] font-normal">Computer Engineering graduate</span> with
//                 a passion for creating elegant, efficient software solutions. My journey into professional
//                 development began with an internship at{" "}
//                 <span className="text-[var(--accent)] font-normal">Odoo India</span>, where I gained hands-on
//                 experience with enterprise-scale ERP systems.
//               </motion.p>

//               <motion.p
//                 variants={itemVariants}
//                 className="text-lg md:text-xl text-[var(--foreground-secondary)] leading-relaxed font-light"
//               >
//                 Working extensively with <span className="mono text-sm text-[var(--foreground)]">Odoo 16</span> and{" "}
//                 <span className="mono text-sm text-[var(--foreground)]">Odoo 18</span>, I developed custom modules,
//                 created intricate business logic, and mastered the art of building software that serves
//                 real business needs.
//               </motion.p>

//               <motion.p
//                 variants={itemVariants}
//                 className="text-lg md:text-xl text-[var(--foreground-secondary)] leading-relaxed font-light"
//               >
//                 Beyond ERP, I&apos;ve immersed myself in full-stack development with{" "}
//                 <span className="mono text-sm text-[var(--foreground)]">React</span>,{" "}
//                 <span className="mono text-sm text-[var(--foreground)]">Next.js</span>,{" "}
//                 <span className="mono text-sm text-[var(--foreground)]">Node.js</span>, and{" "}
//                 <span className="mono text-sm text-[var(--foreground)]">MongoDB</span>.
//               </motion.p>

//               {/* Stats */}
//               <motion.div
//                 variants={itemVariants}
//                 className="grid grid-cols-3 gap-8 pt-12 border-t border-[var(--border)]"
//               >
//                 {[
//                   { value: "01+", label: "Years Exp." },
//                   { value: "10+", label: "Projects" },
//                   { value: "05+", label: "Tech Stack" },
//                 ].map((stat) => (
//                   <div key={stat.label}>
//                     <p className="text-3xl md:text-4xl font-medium text-[var(--foreground)] mb-1 font-sans">
//                       {stat.value}
//                     </p>
//                     <p className="mono text-xs uppercase tracking-wider text-[var(--foreground-muted)]">{stat.label}</p>
//                   </div>
//                 ))}
//               </motion.div>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  "Python",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Odoo 16 / 18",
  "OWL Framework",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "Prisma",
  "REST APIs",
  "Tailwind CSS",
  "Framer Motion",
  "Docker",
  "Linux",
  "Git",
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
          className="max-w-[68ch]"
        >
          {/* Label */}
          <motion.span
            variants={fade}
            className="mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-16"
          >
            01 / About
          </motion.span>

          {/* Paragraphs */}
          <div className="space-y-12">
            <motion.p
              variants={fade}
              className="text-lg md:text-xl text-[var(--foreground-secondary)] leading-relaxed"
            >
              Hey, I’m{" "}
              <span className="text-[var(--foreground)] font-normal">
                Bhavya
              </span>
              , a developer focused on building clean, reliable software with a
              strong emphasis on clarity and long-term maintainability. I’ve
              worked on production-grade systems at{" "}
              <span className="text-[var(--foreground)] font-normal">
                Odoo India
              </span>
              , where I developed and customized ERP modules, pricing logic, and
              real-world business workflows.
            </motion.p>

            <motion.p
              variants={fade}
              className="text-lg md:text-xl text-[var(--foreground-secondary)] leading-relaxed"
            >
              Alongside ERP development, I work on full-stack applications,
              building dependable backends and minimal, functional user
              interfaces using modern web technologies.
            </motion.p>
          </div>

          {/* Availability */}
          <motion.p
            variants={fade}
            className="mono text-sm text-[var(--foreground-muted)] h-14"
          >
            → Open to freelance work, ERP customization, and full-stack roles.
          </motion.p>

          {/* Skills */}
          <motion.div
            variants={fade}
            className="mt-20 pt-12 border-t border-[var(--border)]"
          >
            <h3 className="mono text-xs uppercase tracking-widest text-[var(--foreground-muted)] mb-8">
              Skills & Technologies
            </h3>

            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="
                    px-3 py-1.5
                    mono text-xs md:text-sm
                    border border-[var(--border)]
                    text-[var(--foreground-secondary)]
                    rounded
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
