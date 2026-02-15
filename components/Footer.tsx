"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full py-10 mt-auto border-t border-white/10 text-center text-gray-600 text-sm">
        <div className="flex justify-center gap-6 mb-4">
             <Link href="https://github.com/Amrlmlna/CleVer" className="hover:text-white transition-colors">Source Code</Link>
        </div>
        <p>&copy; {new Date().getFullYear()} CleVer. Built by Amirul Maulana.</p>
    </footer>
  );
}
