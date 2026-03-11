"use client";

import {
  motion,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  MotionValue,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";

const baseProjects = [
  {
    title: "Falcon Algo",
    category: "React / Node.js",
    description: "A full-stack financial dashboard for algorithmic traders. Integrates ICICI Breeze API for live market data, portfolio management, and trading strategy tracking with JWT auth and automated data syncing.",
    color: "from-blue-500/10 to-blue-600/10",
    border: "border-blue-500/50",
    link: "https://github.com/bhavya00000",
    demo: "https://falcon-algo.netlify.app/",
    image: "/projects/falcon-algo.png",
    id: 1,
  },
  {
    title: "Econmia",
    category: "React / Django",
    description: "A price comparison platform that scrapes product data from multiple e-commerce sites and visualises price trends. Reduced data collection time by 70% through optimised web scraping.",
    color: "from-emerald-500/10 to-emerald-600/10",
    border: "border-emerald-500/50",
    link: "https://github.com/bhavya00000",
    demo: "",
    image: "/projects/falcon-algo.png",
    id: 2,
  },
  {
    title: "Chat Application",
    category: "Python / Flask",
    description: "A real-time chat app with end-to-end encryption using AES (content) and RSA (key exchange). Server uses PyCryptoDome, client uses CryptoJS — messages unreadable even to the server.",
    color: "from-purple-500/10 to-purple-600/10",
    border: "border-purple-500/50",
    link: "https://github.com/bhavya00000/CHAT-APPLICATION",
    demo: "",
    image: "/projects/falcon-algo.png",
    id: 3,
  },
  {
    title: "DineEase",
    category: "React / Node.js",
    description: "A full-stack restaurant management platform with MVC architecture. Features React Router, JWT-based auth, Joi validation, and REST APIs for reservations, menus, and user management.",
    color: "from-orange-500/10 to-orange-600/10",
    border: "border-orange-500/50",
    link: "https://github.com/bhavya00000/DineEase",
    demo: "https://dineeasereservation.netlify.app/",
    image: "/projects/dine-ease.png",
    id: 4,
  },
  {
    title: "BlogPost",
    category: "Django / Python",
    description: "An interactive blogging website with user registration, blog creation, image uploads, search, comments, and reviews. Built on Django's ORM and auth system with a clean Bootstrap UI.",
    color: "from-rose-500/10 to-rose-600/10",
    border: "border-rose-500/50",
    link: "https://github.com/bhavya00000/BlogPost",
    demo: "",
    image: "/projects/falcon-algo.png",
    id: 5,
  },
];

const DESKTOP_CARD_WIDTH = 350;
const DESKTOP_CARD_GAP = 80;
const MOBILE_CARD_WIDTH = 280;
const MOBILE_CARD_GAP = 20;

// ── Carousel Card — untouched ──
const Card = ({
  project,
  baseX,
  index,
  totalItems,
  containerWidth,
  cardWidth,
  gap,
  onOpen,
  openProject,
}: {
  project: (typeof baseProjects)[0];
  baseX: MotionValue<number>;
  index: number;
  totalItems: number;
  containerWidth: number;
  cardWidth: number;
  gap: number;
  onOpen: (project: (typeof baseProjects)[0]) => void;
  openProject: (typeof baseProjects)[0] | null;
}) => {
  const totalWidth = totalItems * (cardWidth + gap);

  const x = useTransform(baseX, (v) => {
    if (!containerWidth) return 0;
    const offset = index * (cardWidth + gap);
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
    const scale = 1.1 - 0.5 * absNorm;
    const rotateY = norm * 45;
    const zIndex = 100 - Math.round(absNorm * 50);
    const opacity = 1 - Math.pow(absNorm, 3) * 0.5;
    const xTransform = `calc(${currentX}px - 50%)`;
    return { scale, rotateY, opacity, zIndex, x: xTransform };
  });

  const handleClick = () => {
    // Get current x position of this card
    const currentCardX = x.get();
    // currentCardX is how far this card is from center
    // We need to shift baseX by -currentCardX to bring it to center
    const currentBase = baseX.get();
    const targetBase = currentBase - currentCardX;

    // Animate baseX to center this card
    const startBase = currentBase;
    const diff = targetBase - startBase;
    const duration = 400; // ms
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      baseX.set(startBase + diff * eased);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        // Once centered, open the overlay
        onOpen(project);
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <motion.div
      style={{
        x: useTransform(styles, (s) => s.x),
        scale: useTransform(styles, (s) => s.scale),
        rotateY: useTransform(styles, (s) => s.rotateY),
        zIndex: useTransform(styles, (s) => s.zIndex),
        opacity: useTransform(styles, (s) =>
          openProject?.id === project.id ? 0 : s.opacity
        ),
      }}
      className="absolute top-1/2 left-1/2 -translate-y-1/2 w-[280px] h-[350px] md:w-[350px] md:h-[450px] rounded-[24px] overflow-hidden cursor-pointer shadow-2xl"
      onClick={handleClick}
    >
      {/* Background image */}
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover overflow-hidden"
      />

      {/* Color tint over image */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-60`} />

      {/* Border overlay */}
      <div className={`absolute inset-0 rounded-[24px] border ${project.border}`} />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50 hover:bg-black/30 transition-colors duration-500" />

      {/* Content */}
      <div
        className={`flip-card-front bg-gradient-to-br ${project.color} border ${project.border}`}
        style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
      >
        <div className="absolute inset-0 bg-black/40 rounded-[24px]" />
        <div className="flip-card-front-content">
          <span className="mono flip-card-front-category">{project.category}</span>
          <h3 className="flip-card-front-title">{project.title}</h3>
        </div>
      </div>
    </motion.div>
  );
};



// ── Flipped overlay card — rendered above everything ──
const FlippedCard = ({
  project,
  onClose,
}: {
  project: (typeof baseProjects)[0];
  onClose: () => void;
}) => {
  const [showBack, setShowBack] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowBack(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[998]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <div className="fixed inset-0 z-[999] flex items-center justify-center pointer-events-none">
        <motion.div
          className="pointer-events-auto w-[280px] h-[350px] md:w-[350px] md:h-[450px]"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.7, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {isMobile ? (
            // ── Mobile: scale-swap instead of 3D flip ──
            <motion.div
              className="relative w-full h-full"
              animate={{ scaleX: showBack ? 1 : 1 }} // dummy, real anim below
            >
              <AnimatePresence mode="wait">
                {!showBack ? (
                  <motion.div
                    key="front"
                    className={`flip-card-front bg-gradient-to-br ${project.color} border ${project.border}`}
                    initial={{ scaleX: 1 }}
                    exit={{ scaleX: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="absolute inset-0 bg-black/40 rounded-[24px]" />
                    <div className="flip-card-front-content">
                      <span className="mono flip-card-front-category">{project.category}</span>
                      <h3 className="flip-card-front-title">{project.title}</h3>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="back"
                    className={`flip-card-back bg-gradient-to-br ${project.color} border ${project.border}`} initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="absolute inset-0 bg-black/70 rounded-[24px]" />
                    <div className="flip-card-inner">
                      <div className="flip-card-text">
                        <h3 className="flip-card-title">{project.title}</h3>
                        <p className="flip-card-description">{project.description}</p>
                      </div>
                      <div className="flip-card-actions">
                        <Link href={project.link} target="_blank" onClick={(e) => e.stopPropagation()} className="flip-card-btn-source">
                          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                          </svg>
                          Source Code
                        </Link>
                        {project.demo ? (
                          <Link href={project.demo} target="_blank" onClick={(e) => e.stopPropagation()} className="flip-card-btn-demo">
                            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
                              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                              <polyline points="15 3 21 3 21 9" />
                              <line x1="10" y1="14" x2="21" y2="3" />
                            </svg>
                            Live Demo
                          </Link>
                        ) : (
                          <div className="flip-card-btn-disabled">No Live Demo</div>
                        )}
                        <button onClick={onClose} className="flip-card-close">tap to close</button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            // ── Desktop: original 3D flip ──
            <motion.div
              animate={{ rotateY: showBack ? 180 : 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformStyle: "preserve-3d",
                perspective: 1000,
                width: "100%",
                height: "100%",
                position: "relative",
              }}
            >
              {/* Front */}
              <div
                className={`flip-card-front bg-gradient-to-br ${project.color} border ${project.border} opacity-60`}
                style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
              >
                <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover rounded-[24px]" />
                <div className="absolute inset-0 bg-black/40 rounded-[24px]" />
                <div className="flip-card-front-content">
                  <span className="mono flip-card-front-category">{project.category}</span>
                  <h3 className="flip-card-front-title">{project.title}</h3>
                </div>
              </div>

              {/* Back */}
              <div
                className={`flip-card-back bg-gradient-to-br ${project.color} border ${project.border}`}
                style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <div className="absolute inset-0 bg-black/70 rounded-[24px]" />
                <div className="flip-card-inner">
                  <div className="flip-card-text">
                    <h3 className="flip-card-title">{project.title}</h3>
                    <p className="flip-card-description">{project.description}</p>
                  </div>
                  <div className="flip-card-actions">
                    <Link href={project.link} target="_blank" onClick={(e) => e.stopPropagation()} className="flip-card-btn-source">
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      Source Code
                    </Link>
                    {project.demo ? (
                      <Link href={project.demo} target="_blank" onClick={(e) => e.stopPropagation()} className="flip-card-btn-demo">
                        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        Live Demo
                      </Link>
                    ) : (
                      <div className="flip-card-btn-disabled">No Live Demo</div>
                    )}
                    <button onClick={onClose} className="flip-card-close">tap to close</button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </>
  );
};

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [layout, setLayout] = useState({ cardWidth: DESKTOP_CARD_WIDTH, gap: DESKTOP_CARD_GAP });
  const [openProject, setOpenProject] = useState<(typeof baseProjects)[0] | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const projects = [...baseProjects, ...baseProjects, ...baseProjects, ...baseProjects];

  const baseX = useMotionValue(0);
  const velocity = useRef(0);
  const friction = 0.95;
  const autoScrollSpeed = -0.5;
  const isDragging = useRef(false);
  const lastTouchX = useRef(0);

  useAnimationFrame(() => {
    if (openProject) return; // pause when card is open
    let moveBy = autoScrollSpeed + velocity.current;
    baseX.set(baseX.get() + moveBy);
    if (!isDragging.current) velocity.current *= friction;
  });

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (openProject) return;
      velocity.current -= e.deltaY * 0.05 * 1.5;
    };
    const element = containerRef.current;
    if (element) element.addEventListener("wheel", handleWheel, { passive: false });
    return () => { if (element) element.removeEventListener("wheel", handleWheel); };
  }, [openProject]);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setWidth(containerRef.current.offsetWidth);
        if (window.innerWidth < 768) {
          setLayout({ cardWidth: MOBILE_CARD_WIDTH, gap: MOBILE_CARD_GAP });
        } else {
          setLayout({ cardWidth: DESKTOP_CARD_WIDTH, gap: DESKTOP_CARD_GAP });
        }
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleCardOpen = (project: (typeof baseProjects)[0]) => {
    velocity.current = 0; // kill auto scroll momentum
    setOpenProject(project);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (openProject) return;
    isDragging.current = true;
    lastTouchX.current = e.touches[0].clientX;
    velocity.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current || openProject) return;
    const clientX = e.touches[0].clientX;
    const delta = clientX - lastTouchX.current;
    lastTouchX.current = clientX;
    baseX.set(baseX.get() + delta);
    velocity.current = delta;
  };

  const handleTouchEnd = () => { isDragging.current = false; };

  return (
    <section className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center">

      {/* Flipped card overlay — above everything, outside carousel */}
      <AnimatePresence>
        {openProject && (
          <FlippedCard
            project={openProject}
            onClose={() => setOpenProject(null)}
          />
        )}
      </AnimatePresence>

      <div className="absolute top-0 w-full h-40 bg-gradient-to-b from-[var(--background)] to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-[var(--background)] to-transparent z-10 pointer-events-none" />

      <div className="container self-start w-full">
        <span className="mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-16">
          02 / Projects
        </span>
      </div>

      <div
        ref={containerRef}
        className="relative w-full h-[700px] perspective-1000 flex items-center justify-center transform-style-3d touch-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {width > 0 && projects.map((project, i) => (
          <Card
            key={i}
            project={project}
            index={i}
            baseX={baseX}
            totalItems={projects.length}
            containerWidth={width}
            cardWidth={layout.cardWidth}
            gap={layout.gap}
            onOpen={handleCardOpen}
            openProject={openProject}
          />
        ))}
      </div>

      <div className="carousel-hint animate-pulse">
        <span className="text-[var(--foreground)] text-xs tracking-widest uppercase">
          {openProject ? "tap backdrop to close" : isMobile ? "Swipe to explore" : "Scroll to accelerate"}
        </span>
      </div>
    </section>
  );
}