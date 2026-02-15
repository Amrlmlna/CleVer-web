"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Download, AlertTriangle, Settings, ShieldCheck } from "lucide-react";

export default function IOSInstallGuide() {
  return (
    <main className="min-h-screen p-8 sm:p-20 font-sans bg-black text-white selection:bg-white selection:text-black">
      <Link href="/" className="inline-flex items-center gap-2 text-neutral-500 hover:text-white transition-colors mb-12">
        <ArrowLeft size={20} />
        Back to Home
      </Link>

      <section className="max-w-3xl mx-auto">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
        >
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 tracking-tight">
                Install on iOS
            </h1>
            <p className="text-xl text-neutral-400">
                Since this is a beta release, you'll need to manually trust the developer certificate.
            </p>
        </motion.div>

        {/* Step 1: Download */}
        <div className="relative border-l border-white/20 pl-8 pb-12">
            <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 bg-black border border-white rounded-full flex items-center justify-center font-mono text-sm">1</div>
            <h2 className="text-2xl font-bold mb-4">Download App</h2>
            <p className="text-neutral-400 mb-6">
                Get the latest .ipa file from our GitHub release.
            </p>
            <Link
                href="https://github.com/Amrlmlna/CleVer/releases/download/v1.2.0/Runner.ipa"
                target="_blank"
                className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full text-lg font-bold hover:bg-neutral-200 transition-colors"
            >
                <Download size={24} />
                Download .ipa
            </Link>
        </div>

        {/* Step 2: Untrusted Developer */}
        <div className="relative border-l border-white/20 pl-8 pb-12">
            <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 bg-black border border-white rounded-full flex items-center justify-center font-mono text-sm">2</div>
            <h2 className="text-2xl font-bold mb-4">"Untrusted Enterprise Developer"</h2>
            <div className="bg-neutral-900 rounded-xl p-6 border border-white/10 mb-4">
                <div className="flex items-start gap-4">
                     <AlertTriangle className="text-yellow-500 shrink-0" />
                     <div>
                        <p className="text-neutral-300 text-sm mb-2">When you first try to open the app, you will see a popup:</p>
                        <p className="font-mono text-xs text-neutral-500 bg-black p-3 rounded">
                            "Untrusted Enterprise Developer. 'iPhone Distribution: Amirul Maulana' has not been trusted on this iPhone."
                        </p>
                     </div>
                </div>
            </div>
            <p className="text-neutral-400">
                This is normal for apps installed outside the App Store.
            </p>
        </div>

        {/* Step 3: View Settings */}
        <div className="relative border-l border-white/20 pl-8 pb-12">
            <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 bg-black border border-white rounded-full flex items-center justify-center font-mono text-sm">3</div>
            <h2 className="text-2xl font-bold mb-4">Go to Settings</h2>
            <p className="text-neutral-400 mb-4">
                Navigate to:
            </p>
            <div className="inline-flex items-center gap-2 bg-neutral-900 px-4 py-2 rounded-lg border border-white/10 font-mono text-sm text-neutral-300">
                <Settings size={16} />
                Settings &gt; General &gt; VPN & Device Management
            </div>
        </div>

        {/* Step 4: Trust */}
        <div className="relative border-l border-white/20 pl-8">
            <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 bg-black border border-white rounded-full flex items-center justify-center font-mono text-sm">4</div>
            <h2 className="text-2xl font-bold mb-4">Trust Developer</h2>
            <p className="text-neutral-400 mb-6">
                Tap on <strong>"Amirul Maulana"</strong> (or similar) under Enterprise Apps, and tap <strong>"Trust"</strong>.
            </p>
            <div className="flex items-center gap-3 text-green-400 bg-green-400/10 p-4 rounded-xl border border-green-400/20">
                <ShieldCheck size={24} />
                <span className="font-bold">You can now open CleVer!</span>
            </div>
        </div>

      </section>
    </main>
  );
}
