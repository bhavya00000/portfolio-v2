import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import TimeDisplay from "@/components/TimeDisplay";
import Background from "@/components/Background";

export const metadata: Metadata = {
  title: "Bhavya Mehta | Software Engineer & Full-Stack Developer",
  description: "Portfolio of Bhavya Mehta - Computer Engineering graduate, Odoo Developer, and Full-Stack Engineer specializing in building clean, scalable systems.",
  keywords: ["Software Engineer", "Full-Stack Developer", "Odoo Developer", "React", "Next.js", "Node.js", "Portfolio"],
  authors: [{ name: "Bhavya Mehta" }],
  openGraph: {
    title: "Bhavya Mehta | Software Engineer & Full-Stack Developer",
    description: "Building clean, scalable systems with a focus on clarity and impact.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhavya Mehta | Software Engineer",
    description: "Building clean, scalable systems with a focus on clarity and impact.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className="font-body antialiased noise text-[var(--foreground)] bg-[var(--background)] transition-colors duration-300">
        <ThemeProvider>
          <Background />
          <Navbar />
          <TimeDisplay />
          <SmoothScroll>
            <main className="pt-8 pb-32 md:pt-48 md:pb-0">
              {children}
            </main>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
