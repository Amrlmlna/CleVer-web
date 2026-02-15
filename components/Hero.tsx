"use client";

import { motion } from "framer-motion";
import { Download, Smartphone } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="hero" className="w-full min-h-screen flex flex-col items-center justify-center text-center gap-12 px-4 relative overflow-hidden">
        
        {/* Background Gradient Blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-6xl mx-auto"
        >
          <h1 className="text-7xl sm:text-9xl font-bold tracking-tighter mb-8 leading-[0.9]">
            CleVer.
          </h1>
          <p className="text-2xl sm:text-4xl text-neutral-400 max-w-3xl mx-auto leading-tight font-light">
            The Smart CV Builder.
            <br className="hidden sm:block" />
            <span className="text-white">Professional, ATS-friendly, AI-powered.</span>
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 0.2, duration: 0.5 }}
           className="flex flex-col sm:flex-row gap-6 justify-center mt-8 w-full sm:w-auto"
        >
          <Link
            href="/install/ios"
            className="flex items-center justify-center gap-3 bg-white text-black px-10 py-5 rounded-full text-xl font-bold hover:bg-neutral-200 transition-colors w-full sm:w-auto"
          >
            <Smartphone size={28} />
            Download for iOS
          </Link>
          <Link
            href="https://github.com/Amrlmlna/CleVer/releases/download/v1.2.0/app-release.apk"
            target="_blank"
            className="flex items-center justify-center gap-3 border border-white/20 bg-white/5 backdrop-blur-sm px-10 py-5 rounded-full text-xl font-bold hover:bg-white/10 transition-colors w-full sm:w-auto"
          >
            <Download size={28} />
            Download APK
          </Link>
        </motion.div>
      </section>
  );
}
