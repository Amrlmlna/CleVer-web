
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DemoPage() {
  return (
    <main className="min-h-screen p-8 sm:p-20 font-sans">
      <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8">
        <ArrowLeft size={20} />
        Back to Home
      </Link>

      <section className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-6xl font-bold mb-4">App Showcase</h1>
          <p className="text-xl text-gray-400">
            See CleVer in action.
          </p>
        </motion.div>

        {/* Demo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {/* Placeholder Items */}
           {[1, 2, 3, 4, 5, 6].map((item) => (
             <motion.div
               key={item}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: item * 0.1 }}
               className="aspect-[9/16] bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center relative overflow-hidden group"
             >
                <span className="text-gray-600 font-medium z-10">Demo Screen {item}</span>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                   <p className="text-white font-medium">Feature Description</p>
                </div>
             </motion.div>
           ))}
        </div>
      </section>
    </main>
  );
}
