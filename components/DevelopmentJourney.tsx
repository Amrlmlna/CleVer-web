"use client";

import { motion } from "framer-motion";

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
    title: "Closed Testing",
    status: "In Progress",
    description: "Testing on Google Play Store. Join Google Group and register as tester to participate.",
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

export default function DevelopmentJourney() {
  return (
    <section id="journey" className="w-full py-24 border-t border-white/10 bg-black">
        <div className="max-w-4xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-20 text-center"
            >
              <span className="font-mono text-xs text-neutral-500 tracking-[0.2em] block mb-4 uppercase">[roadmap_status]</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
                Development Journey
              </h2>
            </motion.div>

            <div className="relative">
              {/* Center Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/0 via-white/20 to-white/0 md:-translate-x-1/2" />

              <div className="flex flex-col gap-12 md:gap-24">
                {timelineData.map((item, index) => (
                   <JourneyItem key={index} item={item} index={index + 1} isEven={index % 2 === 0} />
                ))}
              </div>
            </div>
        </div>
      </section>
  );
}

function JourneyItem({ item, index, isEven }: { item: any, index: number, isEven: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative flex flex-col md:flex-row gap-8 md:gap-0 ${isEven ? 'md:flex-row-reverse' : ''}`}
    >
       {/* Timeline Node */}
       <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-neutral-900 border border-white rounded-full -translate-x-[5px] md:-translate-x-1/2 z-10 mt-1.5 md:mt-2 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />

       {/* Content spacer for opposite side */}
       <div className="flex-1 hidden md:block" />

       {/* Content */}
       <div className={`flex-1 pl-12 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
          <div className={`flex flex-col gap-2 ${isEven ? 'md:items-end' : 'md:items-start'}`}>
             <div className="flex items-center gap-3 mb-1">
                <span className="font-mono text-xs text-neutral-500">
                    {item.date}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                    item.current 
                    ? 'border-white text-white bg-white/10' 
                    : 'border-white/10 text-neutral-500'
                }`}>
                    {item.status}
                </span>
             </div>
             
             <h3 className="text-2xl font-bold text-white tracking-tight">
                {item.title}
             </h3>
             <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">
               {item.description}
             </p>
          </div>
       </div>
    </motion.div>
  );
}
