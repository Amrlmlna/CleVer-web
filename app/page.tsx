
"use client";

import { motion } from "framer-motion";
import { Download, Github, Smartphone, Star } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 sm:p-20 font-sans">
      {/* Hero Section */}
      <section className="w-full max-w-5xl flex flex-col items-center text-center gap-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-6xl sm:text-8xl font-bold tracking-tighter mb-4">
            CleVer.
          </h1>
          <p className="text-xl sm:text-2xl text-gray-400 max-w-2xl mx-auto">
            The Smart CV Builder.
            <br />
            Create professional, ATS-friendly resumes in minutes with AI-powered suggestions.
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 0.2, duration: 0.5 }}
           className="flex flex-wrap gap-4 justify-center mt-8"
        >
          <Link
            href="https://github.com/Amrlmlna/CleVer/releases"
            target="_blank"
            className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors"
          >
            <Smartphone size={20} />
            Download for iOS
          </Link>
          <Link
            href="https://github.com/Amrlmlna/CleVer/releases"
            target="_blank"
            className="flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full font-bold hover:bg-white/10 transition-colors"
          >
            <Download size={20} />
            Download APK
          </Link>
        </motion.div>
        
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
             <Star size={16} />
             <span>Star on GitHub</span>
             <Link href="https://github.com/Amrlmlna/CleVer" className="underline hover:text-white ml-1">
                Amrlmlna/CleVer
             </Link>
        </div>
      </section>

      {/* Development Process Section */}
      <section className="w-full max-w-4xl py-20 border-t border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Development Journey</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            From verified ideas to a scalable ecosystem. Everything is built in public.
          </p>
        </motion.div>

        <div className="relative border-l border-white/20 ml-4 md:ml-0 md:pl-0 md:border-none space-y-12">
          {timelineData.map((item, index) => (
             <TimelineItem key={index} item={item} index={index} />
          ))}
        </div>
      </section>

      {/* Meet the Creator */}
      <section className="w-full max-w-4xl py-20 border-t border-white/10 flex flex-col items-center text-center">
         <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-8 border border-white/10 rounded-3xl bg-white/5 max-w-2xl w-full"
         >
            <div className="w-24 h-24 bg-gray-700 rounded-full mx-auto mb-6 overflow-hidden">
               {/* Replace with actual image later */}
               <div className="w-full h-full bg-gradient-to-tr from-blue-500 to-purple-500" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Amirul Maulana</h2>
            <p className="text-blue-400 font-medium mb-4">Full Stack Developer & UI/UX Designer</p>
            <p className="text-gray-400 mb-8 leading-relaxed">
               Building CleVer to help people land their dream jobs. Passionate about creating seamless user experiences and scalable architecture.
            </p>
            <div className="flex gap-4 justify-center">
               <Link href="https://github.com/Amrlmlna" target="_blank" className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                  <Github size={24} />
               </Link>
               {/* Add more social links here */}
            </div>
         </motion.div>
      </section>

      {/* Footer */}
      <footer className="w-full py-10 mt-auto border-t border-white/10 text-center text-gray-600 text-sm">
        <div className="flex justify-center gap-6 mb-4">
             <Link href="/demo" className="hover:text-white transition-colors">App Demo</Link>
             <Link href="https://github.com/Amrlmlna/CleVer" className="hover:text-white transition-colors">Source Code</Link>
        </div>
        <p>&copy; {new Date().getFullYear()} CleVer. Built by Amirul Maulana.</p>
      </footer>
    </main>
  );
}

const timelineData = [
  {
    title: "System Design",
    status: "Completed",
    description: "Architected the Flutter app, Firebase backend, and offline-first logic.",
    date: "Jan 2026"
  },
  {
    title: "Mobile App Implementation",
    status: "Completed",
    description: "Built the core MVP with Resume Builder, AI suggestions, and PDF export.",
    date: "Feb 2026"
  },
  {
    title: "Pre-Publish (Beta)",
    status: "In Progress",
    description: "Distributing unsigned iOS/Android builds via GitHub. Gathering user feedback.",
    current: true,
    date: "Now"
  },
  {
    title: "Public Release",
    status: "Next Up",
    description: "Official launch on Google Play Store and App Store ($25 fee pending).",
    date: "Soon"
  },
   {
    title: "Scaling",
    status: "Future",
    description: "Web version, Cloud Sync, and Advanced AI Templates.",
    date: "2026+"
  },
];

function TimelineItem({ item, index }: { item: any, index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`relative pl-8 md:pl-0 md:grid md:grid-cols-5 md:gap-8 items-center ${item.current ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}
    >
       <div className="hidden md:block md:col-span-2 text-right">
          <h3 className={`text-xl font-bold ${item.current ? 'text-blue-400' : 'text-white'}`}>{item.title}</h3>
          <span className="text-sm text-gray-500">{item.date}</span>
       </div>
       
       <div className="absolute left-[-5px] md:left-auto md:relative md:col-span-1 flex justify-center">
          <div className={`w-3 h-3 rounded-full ${item.current ? 'bg-blue-500 ring-4 ring-blue-500/20' : 'bg-gray-700'}`} />
          {index !== timelineData.length - 1 && (
             <div className="absolute top-3 bottom-[-48px] w-px bg-white/10 md:hidden" />
          )}
       </div>

       <div className="md:col-span-2 pb-8 md:pb-0">
          <div className="md:hidden mb-1">
             <h3 className={`text-xl font-bold ${item.current ? 'text-blue-400' : 'text-white'}`}>{item.title}</h3>
             <span className="text-sm text-gray-500">{item.date}</span>
          </div>
          <p className="text-gray-400 text-sm md:text-base">{item.description}</p>
          <span className={`inline-block mt-2 text-xs px-2 py-1 rounded bg-white/5 border border-white/10 ${item.current ? 'text-blue-300 border-blue-500/30' : 'text-gray-500'}`}>
             {item.status}
          </span>
       </div>
    </motion.div>
  );
}
