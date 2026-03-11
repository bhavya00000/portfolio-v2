"use client";

import {
  motion,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  MotionValue,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";

const baseProjects = [
  {
    title: "Odoo Rental Pricing",
    category: "Odoo Development",
    description: "Dynamic pricing module with seasonal adjustments.",
    color: "from-blue-500/20 to-blue-600/20",
    border: "border-blue-500/50",
    link: "#",
    id: 1,
  },
  {
    title: "Estate Management",
    category: "Full Stack",
    description: "Comprehensive real estate solution.",
    color: "from-emerald-500/20 to-emerald-600/20",
    border: "border-emerald-500/50",
    link: "#",
    id: 2,
  },
  {
    title: "Money Matters",
    category: "React App",
    description: "Personal expense manager with analytics.",
    color: "from-purple-500/20 to-purple-600/20",
    border: "border-purple-500/50",
    link: "#",
    id: 3,
  },
  {
    title: "Group Expense",
    category: "Next.js",
    description: "Split expenses with friends easily.",
    color: "from-orange-500/20 to-orange-600/20",
    border: "border-orange-500/50",
    link: "#",
    id: 4,
  },
  {
    title: "Habit Tracker",
    category: "Productivity",
    description: "Minimalist habit tracker.",
    color: "from-rose-500/20 to-rose-600/20",
    border: "border-rose-500/50",
    link: "#",
    id: 5,
  },
];

const CARD_WIDTH = 350;
const CARD_GAP = 80;

// Individual Card
const Card = ({
  project,
  baseX,
  index,
  totalItems,
  containerWidth,
}: {
  project: (typeof baseProjects)[0];
  baseX: MotionValue<number>;
  index: number;
  totalItems: number;
  containerWidth: number;
}) => {
  const totalWidth = totalItems * (CARD_WIDTH + CARD_GAP);

  const x = useTransform(baseX, (v) => {
    if (!containerWidth) return 0;
    const offset = index * (CARD_WIDTH + CARD_GAP);
    const rawPos = v + offset;
    const wrapped = ((rawPos % totalWidth) + totalWidth) % totalWidth;
    return wrapped - totalWidth / 2;
  });

  const styles = useTransform(x, (currentX) => {
    if (!containerWidth) return { scale: 1, rotateY: 0, opacity: 0, zIndex: 0 };

    const dist = currentX;
    const maxDist = containerWidth / 1.2;
    const norm = Math.max(-1, Math.min(1, dist / maxDist));
    const absNorm = Math.abs(norm);

    // Convex Effect: Center Big, Sides Small
    const scale = 1.1 - (0.5 * absNorm);
    const rotateY = norm * 45;
    const zIndex = 100 - Math.round(absNorm * 50);
    const opacity = 1 - Math.pow(absNorm, 3) * 0.5;

    // Combine the scroll offset (currentX) with the centering offset (-50%)
    const xTransform = `calc(${currentX}px - 50%)`;

    return {
      scale,
      rotateY,
      opacity,
      zIndex,
      x: xTransform
    };
  });

  return (
    <motion.div
      style={{
        x: useTransform(styles, s => s.x),
        scale: useTransform(styles, s => s.scale),
        rotateY: useTransform(styles, s => s.rotateY),
        zIndex: useTransform(styles, s => s.zIndex),
        opacity: useTransform(styles, s => s.opacity),
      }}
      className={`
        absolute top-1/2 left-1/2 -translate-y-1/2
        w-[280px] h-[350px] md:w-[350px] md:h-[450px]
        rounded-[24px]
        bg-gradient-to-br ${project.color}
        border ${project.border}
        backdrop-blur-sm
        shadow-2xl
      `}
    >
      <Link href={project.link} className="block h-full w-full p-8 flex flex-col justify-end group">
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 rounded-[32px]" />

        <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
          <div className="flex items-center justify-between mb-4 opacity-80">
            <span className="mono text-xs font-medium text-white/70 uppercase tracking-widest border border-white/20 w-fit px-3 py-1 rounded-full bg-black/20">
              {project.category}
            </span>
          </div>
          <h3 className="text-3xl font-bold text-white mb-3 leading-tight">
            {project.title}
          </h3>
          <p className="text-white/80 text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  const projects = [...baseProjects, ...baseProjects, ...baseProjects, ...baseProjects];

  const baseX = useMotionValue(0);

  // Physics State
  const velocity = useRef(0);
  const friction = 0.95;
  const autoScrollSpeed = -0.5; // Base automatic speed

  useAnimationFrame(() => {
    // Current velocity (includes auto-scroll base + user boost)
    let currentVelocity = velocity.current;

    // Always apply at least base speed? 
    // Or add base speed to the current "boost"?
    // Let's treat velocity.current as the "boost"

    // Total move per frame
    let moveBy = autoScrollSpeed + currentVelocity;

    // Apply movement
    baseX.set(baseX.get() + moveBy);

    // Decay boost
    velocity.current *= friction;

    // Snap to 0 if very small to save Calc? Not needed for infinite.
  });

  // Handle Wheel
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Direct velocity injection
      // Scrolling DOWN (positive deltaY) should move cards LEFT (negative X) to match "scrolling forward"
      // So subtract from velocity

      const sensitivity = 3.0;
      velocity.current -= e.deltaY * 0.05 * sensitivity;
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.offsetWidth);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-center">

      <div className="absolute top-0 w-full h-40 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />

      <div className="absolute top-12 z-20 text-center mix-blend-difference">
        <span className="mono text-blue-500 text-sm tracking-[0.2em] uppercase block mb-2">Selected Work</span>
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
          Experiments in Motion
        </h2>
      </div>

      <div
        ref={containerRef}
        className="relative w-full h-[700px] perspective-1000 flex items-center justify-center transform-style-3d"
      >
        {width > 0 && projects.map((project, i) => (
          <Card
            key={i}
            project={project}
            index={i}
            baseX={baseX}
            totalItems={projects.length}
            containerWidth={width}
          />
        ))}
      </div>

      <div className="absolute bottom-12 z-20 opacity-50 animate-pulse">
        <span className="text-white text-xs tracking-widest uppercase">Scroll to accelerate</span>
      </div>
    </section>
  );
}
