import React from 'react';
import Link from 'next/link';
import { Megaphone, ArrowRight } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-900 text-white px-4 py-2 text-xs md:text-sm font-medium border-b border-indigo-800 shadow-inner">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2 overflow-hidden">
          <span className="bg-amber-500 text-slate-900 text-xs font-bold px-2 py-0.5 rounded-full flex items-center space-x-1 uppercase tracking-wider shrink-0">
            <Megaphone className="w-3 h-3 mr-1 inline" /> Update
          </span>
          <span className="truncate text-slate-200">
            1/26. MP CPCT English & Hindi Typing Rules & Assessment Test 2026 is Live!
          </span>
        </div>
        <Link
          href="/blog"
          className="shrink-0 flex items-center space-x-1 text-amber-300 hover:text-amber-200 font-semibold transition-colors duration-200 ml-4 group"
        >
          <span>Read Blog</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
