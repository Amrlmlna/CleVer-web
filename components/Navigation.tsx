
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Github, Star } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Navigation Bar */}
      <div className="fixed top-8 right-8 z-50 flex items-center gap-4 mix-blend-difference">
          <Link 
            href="https://github.com/Amrlmlna/CleVer" 
            target="_blank"
            className="flex items-center gap-2 text-white hover:opacity-70 transition-opacity font-bold tracking-tight"
          >
             <Github size={20} />
             <span className="hidden sm:inline">STAR ON GITHUB</span>
             <span className="inline sm:hidden">STAR</span>
          </Link>

          <button
            onClick={() => setIsOpen(true)}
            className="text-white hover:opacity-70 transition-opacity"
            aria-label="Open Menu"
          >
            <svg
              width="40"
              height="14"
              viewBox="0 0 60 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="60" height="2" fill="currentColor" />
              <rect y="18" width="60" height="2" fill="currentColor" />
            </svg>
          </button>
      </div>

      {/* Full Screen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-black z-[60] flex flex-col justify-between p-8 md:p-16 text-white"
          >
            {/* Header */}
            <div className="flex justify-between items-start">
                <div className="font-mono text-sm text-neutral-500">
                    [CLEVER_NAVIGATION]
                </div>
                <button 
                    onClick={() => setIsOpen(false)}
                    className="hover:opacity-70 transition-opacity"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 6L6 18" stroke="white" strokeWidth="2" />
                        <path d="M6 6L18 18" stroke="white" strokeWidth="2" />
                    </svg>
                </button>
            </div>

            {/* Links */}
            <nav className="flex flex-col gap-4">
                <MenuLink href="#hero" index="01" label="HOME" onClick={() => setIsOpen(false)} />
                <MenuLink href="#journey" index="02" label="JOURNEY" onClick={() => setIsOpen(false)} />
                <MenuLink href="#demo" index="03" label="SHOWCASE" onClick={() => setIsOpen(false)} />
                <MenuLink href="#creator" index="04" label="CREATOR" onClick={() => setIsOpen(false)} />
            </nav>

            {/* Footer */}
            <div className="flex justify-between items-end font-mono text-xs text-neutral-500">
                <div>
                    CLEVER - SMART CV BUILDER<br/>
                    OPEN SOURCE PROJECT
                </div>
                <div>
                    &copy; {new Date().getFullYear()}
                </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MenuLink({ href, index, label, onClick }: { href: string; index: string; label: string; onClick: () => void }) {
    const handleClick = (e: React.MouseEvent) => {
        onClick();
        // Smooth scroll for anchor links
        if (href.startsWith("#")) {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <a 
            href={href} 
            onClick={handleClick}
            className="group flex items-baseline gap-4 text-4xl md:text-7xl font-bold tracking-tighter hover:text-neutral-400 transition-colors cursor-pointer"
        >
            <span className="text-xs md:text-sm font-mono text-neutral-600 group-hover:text-white transition-colors">
                /{index}
            </span>
            <span>{label}</span>
        </a>
    )
}
