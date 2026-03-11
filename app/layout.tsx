import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import TimeDisplay from "@/components/TimeDisplay";
import Background from "@/components/Background";

export const metadata: Metadata = {
  title: "Bhavya Mehta",
  description: "Hey, I'm Bhavya. I'm a software developer. I work across the full stack - backend services, databases, REST APIs, frontend interfaces and I'm comfortable picking up whatever the project needs.",
  keywords: ["Software Developer", "Full-Stack Developer", "Python", "React", "Next.js", "Node.js", "Portfolio"],
  authors: [{ name: "Bhavya Mehta" }],
  openGraph: {
    title: "Bhavya Mehta",
    description: "Software Developer at Odoo. Building performant, well architected software.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhavya Mehta",
    description: "Software Developer at Odoo. Building performant, well architected software.",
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
