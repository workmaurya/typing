import React from 'react';
import Link from 'next/link';
import { Play, Sparkles, FileText, CheckCircle2, Users, Eye } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white py-16 lg:py-24 border-b border-indigo-900">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>India's #1 Govt Exam Typing Assessment Platform</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Start Typing Free, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
                Master with Pro Features.
              </span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              The AR Team is dedicated to provide online English & Hindi typing platform for all Government Exams with exact exam-based typing interface and error calculation (Krutidev 010, Mangal Inscript, Remington Gail).
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/demo"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-amber-500/20 transition-all duration-200 text-base"
              >
                <Play className="w-5 h-5 fill-slate-950" />
                <span>Demo Typing</span>
              </Link>
              <Link
                href="/exams"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-slate-800/80 hover:bg-slate-800 text-white font-semibold px-6 py-3.5 rounded-xl border border-slate-700 hover:border-slate-600 transition-all text-base"
              >
                <FileText className="w-5 h-5 text-indigo-400" />
                <span>Explore All Exams</span>
              </Link>
            </div>

            {/* Feature Highlights Pill Badges */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center space-x-2 bg-slate-800/50 p-2 rounded-lg border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Exact Exam Interface</span>
              </div>
              <div className="flex items-center space-x-2 bg-slate-800/50 p-2 rounded-lg border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Half & Full Mistake Rule</span>
              </div>
              <div className="flex items-center space-x-2 bg-slate-800/50 p-2 rounded-lg border border-slate-800 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Realtime Net/Gross WPM</span>
              </div>
            </div>
          </div>

          {/* Right Column Stats & Visual Mockup */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-slate-700 p-6 sm:p-8 rounded-2xl shadow-2xl backdrop-blur-md space-y-6">
              <div className="border-b border-slate-700 pb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Platform Statistics
                </span>
                <h2 className="text-xl font-bold text-white mt-1">
                  Trusted by Govt Job Aspirants
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
                  <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                    12,567+
                  </div>
                  <div className="text-xs text-slate-400 font-medium mt-1">
                    Exam Passages
                  </div>
                </div>

                <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">
                    120+
                  </div>
                  <div className="text-xs text-slate-400 font-medium mt-1">
                    Examinations Covered
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-900/50 to-blue-900/50 p-4 rounded-xl border border-indigo-700/50 flex items-center justify-between">
                <div>
                  <div className="text-xs text-indigo-300 font-medium uppercase tracking-wider">
                    Total Visitors & Practiced
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-white mt-0.5">
                    1,50,58,752+
                  </div>
                </div>
                <div className="p-3 bg-indigo-600/30 rounded-full text-amber-400">
                  <Eye className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/40 text-center">
                <p className="text-xs text-slate-400">
                  Supports MP CPCT, UP Police, UPPSC, RSSB, High Court, NTPC, BSF & more.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
