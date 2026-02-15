"use client";

import { motion } from "framer-motion";
import { Github } from "lucide-react";
import Link from "next/link";

export default function Creator() {
  return (
    <section id="creator" className="w-full py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4">
             <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative bg-white text-black rounded-[2rem] p-8 md:p-16 overflow-hidden group"
             >
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-neutral-200 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-12">
                   {/* Avatar */}
                   <div className="w-32 h-32 md:w-48 md:h-48 bg-neutral-900 rounded-full overflow-hidden shrink-0 border-4 border-white shadow-2xl relative">
                      <img 
                        src="/ProfilePic.png" 
                        alt="Amirul Maulana" 
                        className="w-full h-full object-cover"
                      />
                   </div>

                   {/* Content */}
                   <div className="text-center md:text-left flex-1">
                      <div className="inline-block bg-black text-white px-4 py-1 rounded-full text-xs font-mono mb-6">
                         [THE_ARCHITECT]
                      </div>
                      <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 leading-none">
                         AMIRUL<br/>MAULANA
                      </h2>
                      <p className="text-neutral-600 font-medium text-lg mb-8 max-w-md">
                         Full Stack Developer crafting digital experiences. Building CleVer to redefine how we present ourselves professionally.
                      </p>

                      <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                         <SocialLink href="https://github.com/Amrlmlna" icon={<Github size={20} />} label="GITHUB" />
                         <SocialLink href="https://linkedin.com/in/amirul-maulana" icon={<span className="font-bold text-lg">in</span>} label="LINKEDIN" />
                         <SocialLink href="mailto:amirulmumba@gmail.com" icon={<span className="font-bold text-lg">@</span>} label="EMAIL" />
                      </div>
                   </div>
                </div>
             </motion.div>
        </div>
      </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
   return (
      <Link 
         href={href} 
         target="_blank"
         className="flex items-center gap-2 bg-neutral-100 hover:bg-neutral-200 text-black px-6 py-3 rounded-full font-bold transition-all hover:scale-105"
      >
         {icon}
         <span className="text-xs font-mono">{label}</span>
      </Link>
   )
}
