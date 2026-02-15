"use client";

import { motion } from "framer-motion";

const demoFeatures = [
    {
        id: "home",
        title: "Smart Dashboard",
        description: "Manage your CVs, track progress, and access quick actions from a centralized hub.",
        image: "/homePage.png"
    },
    {
        id: "profile",
        title: "Master Profile",
        description: "Enter your details once. The AI uses this master data to tailor every CV you create.",
        image: "/masterProfile.png"
    },
    {
        id: "job",
        title: "Job Analysis",
        description: "Paste a job description to let our AI analyze keywords and requirements instantly.",
        image: "/importJob.png"
    },
    {
        id: "ai",
        title: "AI Tailoring",
        description: "Our engine optimizes your CV content to match the specific job description.",
        image: "/aiTailoredFilter.png"
    },
    {
        id: "templates",
        title: "Professional Templates",
        description: "Choose from a variety of ATS-friendly templates designed for impact.",
        image: "/freeTemplate.png"
    },
    {
        id: "import",
        title: "Smart Import",
        description: "Already have a CV? Import your existing data to jumpstart your Master Profile.",
        image: "/importCVData.png"
    }
];

export default function DemoSection() {
  return (
    <section id="demo" className="w-full py-24 border-t border-white/10 px-4 md:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-20 text-center"
            >
              <span className="font-mono text-neutral-500 tracking-widest block mb-4">[visual_evidence]</span>
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white">
                APP<br />
                SHOWCASE
              </h2>
            </motion.div>

            {/* Demo Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {demoFeatures.map((feature, index) => (
                 <motion.div
                   key={feature.id}
                   initial={{ opacity: 0, scale: 0.9 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ delay: index * 0.1 }}
                   className="aspect-[9/16] bg-neutral-900 rounded-3xl border border-white/10 flex items-center justify-center relative overflow-hidden group"
                 >
                    {/* Image */}
                    <img 
                        src={feature.image} 
                        alt={feature.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                    />

                    {/* Overlay Content */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex items-end p-8">
                       <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                           <p className="text-white font-bold text-2xl mb-2 leading-none">{feature.title}</p>
                           <p className="text-neutral-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-3">
                               {feature.description}
                           </p>
                       </div>
                    </div>
                 </motion.div>
               ))}
            </div>
        </div>
      </section>
  );
}
