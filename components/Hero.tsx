"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Users, Smartphone, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
  const [hasJoinedGroup, setHasJoinedGroup] = useState(false);

  useEffect(() => {
    const joined = localStorage.getItem("clever_joined_group") === "true";
    setHasJoinedGroup(joined);
  }, []);

  const handleJoinClick = () => {
    localStorage.setItem("clever_joined_group", "true");
    setHasJoinedGroup(true);
  };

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
           className="flex justify-center mt-8 w-full sm:w-auto min-h-[80px]"
        >
          <AnimatePresence mode="wait">
            {!hasJoinedGroup ? (
              <motion.a
                key="join"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                href="https://groups.google.com/g/clever-app-testers"
                target="_blank"
                onClick={handleJoinClick}
                className="flex items-center justify-center gap-3 bg-white text-black px-12 py-6 rounded-full text-2xl font-bold hover:bg-neutral-200 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/10"
              >
                <Users size={32} />
                Become a Tester
                <ExternalLink size={20} className="opacity-50" />
              </motion.a>
            ) : (
              <motion.a
                key="play"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                href="https://play.google.com/store/apps/details?id=com.clevermaster.app"
                target="_blank"
                className="flex items-center justify-center gap-3 border border-white bg-white/10 backdrop-blur-md px-12 py-6 rounded-full text-2xl font-bold hover:bg-white text-white transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5 group"
              >
                <Smartphone size={32} className="group-hover:text-black transition-colors" />
                <span className="group-hover:text-black transition-colors">Download on Play Store</span>
              </motion.a>
            )}
          </AnimatePresence>
        </motion.div>

        {hasJoinedGroup ? (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-neutral-500 text-sm max-w-xs mx-auto -mt-6"
          >
            Joined the group? You can now proceed to the Play Store to download the app and begin testing.
          </motion.p>
        ) : (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-neutral-500 text-sm max-w-xs mx-auto -mt-6"
          >
            Step 1: Join the Google Group to gain access.
            <br />
            Then, download from the Play Store.
          </motion.p>
        )}
      </section>
  );
}
