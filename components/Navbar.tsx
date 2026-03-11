// "use client";

// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useTheme } from "./ThemeProvider";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import clsx from "clsx";

// const navItems = [
//   { name: "Home", href: "/", icon: "home" },
//   { name: "About", href: "/about", icon: "user" },
//   { name: "Skills", href: "/skills", icon: "code" },
//   { name: "Projects", href: "/projects", icon: "folder" },
//   { name: "Experience", href: "/experience", icon: "briefcase" },
//   { name: "Contact", href: "/contact", icon: "mail" },
// ];

// const Icon = ({ children }: { children: React.ReactNode }) => (
//   <span className="flex items-center justify-center size-5">
//     {children}
//   </span>
// );

// const icons: Record<string, React.ReactNode> = {
//   home: (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
//       <path d="M3 12l9-9 9 9" />
//       <path d="M9 21V9h6v12" />
//     </svg>
//   ),
//   user: (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
//       <circle cx="12" cy="8" r="4" />
//       <path d="M4 20a8 8 0 0116 0" />
//     </svg>
//   ),
//   code: (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
//       <path d="M16 18l6-6-6-6" />
//       <path d="M8 6l-6 6 6 6" />
//     </svg>
//   ),
//   folder: (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
//       <path d="M3 7h5l2 3h11v9H3z" />
//     </svg>
//   ),
//   briefcase: (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
//       <rect x="3" y="7" width="18" height="13" rx="2" />
//       <path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2" />
//     </svg>
//   ),
//   mail: (
//     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
//       <rect x="3" y="5" width="18" height="14" rx="2" />
//       <path d="M3 7l9 6 9-6" />
//     </svg>
//   ),
// };

// export default function Navbar() {
//   const [isVisible, setIsVisible] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);
//   const { theme, toggleTheme } = useTheme();
//   const pathname = usePathname();

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;
//       setIsVisible(!(currentScrollY > lastScrollY && currentScrollY > 100));
//       setLastScrollY(currentScrollY);
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   return (
//     <AnimatePresence>
//       {isVisible && (
//         <motion.nav
//           initial={{ y: -80, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           exit={{ y: -80, opacity: 0 }}
//           transition={{ type: "spring", stiffness: 300, damping: 30 }}
//           className="fixed top-8 left-1/2 -translate-x-1/2 z-50"
//         >
//           <div
//             className="
//               flex items-center gap-3 p-3
//               rounded-full
//               bg-[var(--card)]/70
//               backdrop-blur-xl
//               border border-[var(--border)]
//               shadow-xl
//               overflow-hidden
//             "
//           >
//             {navItems.map((item) => {
//               const isActive = pathname === item.href;

//               return (
//                 <Link key={item.name} href={item.href}>
//                   <div
//                     className="
//                       relative group
//                       size-14 md:size-16
//                       aspect-square
//                       rounded-full
//                       flex items-center justify-center
//                       overflow-hidden
//                       cursor-pointer
//                     "
//                   >
//                     {isActive && (
//                       <motion.div
//                         layoutId="activeTab"
//                         className="absolute inset-1 rounded-full bg-[var(--accent)]"
//                         transition={{ type: "spring", stiffness: 500, damping: 40 }}
//                       />
//                     )}

//                     <motion.div
//                       whileHover={{ scale: 1.15 }}
//                       transition={{ type: "spring", stiffness: 400, damping: 25 }}
//                       className={clsx(
//                         "relative z-10 transition-colors",
//                         isActive
//                           ? "text-white"
//                           : "text-[var(--foreground-muted)] group-hover:text-[var(--foreground)]"
//                       )}
//                     >
//                       <Icon>{icons[item.icon]}</Icon>
//                     </motion.div>

//                     {/* Tooltip */}
//                     <span
//                       className="
//                         absolute top-full mt-3 px-3 py-1.5
//                         text-xs font-medium
//                         bg-[var(--card)]
//                         border border-[var(--border)]
//                         rounded-lg shadow-lg
//                         opacity-0 -translate-y-2
//                         group-hover:opacity-100 group-hover:translate-y-0
//                         transition-all duration-200
//                         pointer-events-none
//                         whitespace-nowrap
//                       "
//                     >
//                       {item.name}
//                     </span>
//                   </div>
//                 </Link>
//               );
//             })}

//             {/* Divider */}
//             <div className="w-px h-8 bg-[var(--border)] opacity-60" />

//             {/* Theme Toggle */}
//             <button
//               onClick={toggleTheme}
//               className="
//                 size-14 md:size-16
//                 rounded-full
//                 flex items-center justify-center
//                 text-[var(--foreground-muted)]
//                 hover:text-[var(--foreground)]
//                 transition-colors
//               "
//             >
//               <motion.span whileHover={{ scale: 1.15 }}>
//                 {theme === "dark" ? (
//                   <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.75}>
//                     <circle cx="12" cy="12" r="5" />
//                     <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2" />
//                   </svg>
//                 ) : (
//                   <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.75}>
//                     <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
//                   </svg>
//                 )}
//               </motion.span>
//             </button>
//           </div>
//         </motion.nav>
//       )}
//     </AnimatePresence>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const navItems = [
  { name: "Home", href: "/", icon: "home" },
  { name: "About", href: "/about", icon: "user" },
  { name: "Projects", href: "/projects", icon: "folder" },
  { name: "Experience", href: "/experience", icon: "briefcase" },
  { name: "Contact", href: "/contact", icon: "mail" },
];

const Icon = ({ children }: { children: React.ReactNode }) => (
  <span className="flex items-center justify-center size-5">
    {children}
  </span>
);

const icons: Record<string, React.ReactNode> = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12l9-9 9 9" />
      <path d="M9 21V9h6v12" />
    </svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0116 0" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 18l6-6-6-6" />
      <path d="M8 6l-6 6 6 6" />
    </svg>
  ),
  folder: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7h5l2 3h11v9H3z" />
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
};

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY < lastY) {
        // scrolling UP → show
        setIsVisible(true);
      } else if (currentY > lastY && currentY > 80) {
        // scrolling DOWN → hide
        setIsVisible(false);
      }

      lastY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navVariants = {
    visible: { y: 0, opacity: 1 },
    hidden: { y: isMobile ? "100%" : -100, opacity: 0 },
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={navVariants}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="
            fixed
            bottom-8          /* 🔧 mobile bottom spacing */
            md:bottom-auto    /* 🔧 reset on desktop */
            md:top-8          /* 🔧 top on desktop */
            left-1/2
            -translate-x-1/2
            z-50                
          "
        >
          <div
            className="
              flex items-center gap-2 md:gap-3   /* 🔧 tighter on mobile */
              p-2 md:p-3                         /* 🔧 tighter on mobile */
              rounded-full
              bg-[var(--card)]/70
              backdrop-blur-xl
              border border-[var(--border)]
              shadow-xl
              max-w-[92vw]
            "
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link key={item.name} href={item.href}>
                  <div
                    className="
                      relative group
                      size-12 md:size-16        /* 🔧 mobile size */
                      aspect-square
                      rounded-full
                      flex items-center justify-center
                      cursor-pointer
                    "
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-1 rounded-full bg-[var(--accent)]"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                      />
                    )}

                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className={clsx(
                        "relative z-10 transition-colors",
                        isActive
                          ? "text-white"
                          : "text-[var(--foreground-muted)] group-hover:text-[var(--foreground)]"
                      )}
                    >
                      <Icon>{icons[item.icon]}</Icon>
                    </motion.div>

                    {/* Tooltip – desktop only */}
                    <span
                      className="
                        hidden md:block              /* 🔧 hide on mobile */
                        absolute top-full mt-3 px-3 py-1.5
                        text-xs font-medium
                        bg-[var(--card)]
                        border border-[var(--border)]
                        rounded-lg shadow-lg
                        opacity-0 -translate-y-2
                        group-hover:opacity-100 group-hover:translate-y-0
                        transition-all duration-200
                        pointer-events-none
                        whitespace-nowrap
                      "
                    >
                      {item.name}
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* Divider – desktop only */}
            <div className="hidden md:block w-px h-8 bg-[var(--border)] opacity-60" />

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="
                size-12 md:size-16      /* 🔧 mobile size */
                rounded-full
                flex items-center justify-center
                text-[var(--foreground-muted)]
                hover:text-[var(--foreground)]
                transition-colors
              "
            >
              <motion.span whileHover={{ scale: 1.15 }}>
                {theme === "dark" ? (
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.75}>
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.75}>
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </motion.span>
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
