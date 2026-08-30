import React from 'react';
import Link from 'next/link';
import { Award, ArrowRight, Keyboard } from 'lucide-react';

export const EXAMS_LIST = [
  {
    id: 'mp-cpct',
    name: 'MP CPCT English & Hindi',
    category: 'State Govt',
    passages: 450,
    languages: 'English / Hindi (Krutidev & Inscript)',
    badge: 'Trending',
  },
  {
    id: 'uppsc-ro-aro',
    name: 'UPPSC RO / ARO Typing',
    category: 'UP Public Service',
    passages: 320,
    languages: 'Hindi (Krutidev 010)',
    badge: 'Hot',
  },
  {
    id: 'upsssc-junior-assistant',
    name: 'UPSSSC Junior Assistant',
    category: 'UPSSSC',
    passages: 380,
    languages: 'English & Hindi (Mangal)',
    badge: 'Popular',
  },
  {
    id: 'ahc-aro-steno',
    name: 'Allahabad High Court (AHC)',
    category: 'High Court',
    passages: 290,
    languages: 'English 15 Min Exam',
    badge: 'Featured',
  },
  {
    id: 'rsmssb-ia-steno',
    name: 'RSSB / RSMSSB Informatics Asst',
    category: 'Rajasthan Govt',
    passages: 410,
    languages: 'Hindi & English Dual Test',
    badge: 'Popular',
  },
  {
    id: 'bsf-hc-steno',
    name: 'BSF HC / ASI Steno Typing',
    category: 'Central Defense',
    passages: 210,
    languages: 'English & Hindi',
    badge: 'Exam-Level',
  },
  {
    id: 'rrby-ntpc-cctc',
    name: 'NTPC / Railway Typing Test',
    category: 'Railways',
    passages: 500,
    languages: '30 WPM English / 25 WPM Hindi',
    badge: 'Trending',
  },
  {
    id: 'aiims-cre-junior-assistant',
    name: 'AIIMS CRE Typing Test',
    category: 'Central Govt',
    passages: 180,
    languages: 'English & Hindi',
    badge: 'New',
  },
];

export default function ExamsSection() {
  return (
    <section className="py-16 bg-slate-100/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold text-blue-600 tracking-wider uppercase bg-blue-100 px-3 py-1 rounded-full">
              Targeted Practice
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Explore Online Typing Exams
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base max-w-xl">
              Choose from 120+ government exams with exact time limits, backspace rules, and layout engines.
            </p>
          </div>
          <Link
            href="/exams"
            className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-sm font-bold text-blue-700 hover:text-blue-900 transition-colors"
          >
            <span>View All 120+ Exams</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXAMS_LIST.map((exam) => (
            <div
              key={exam.id}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
                    {exam.category}
                  </span>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                    {exam.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {exam.name}
                </h3>
                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center space-x-1.5">
                    <Keyboard className="w-3.5 h-3.5 text-slate-400" />
                    <span>{exam.languages}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Award className="w-3.5 h-3.5 text-slate-400" />
                    <span>{exam.passages}+ Practice Passages</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  Exam Pattern Included
                </span>
                <Link
                  href="/demo"
                  className="inline-flex items-center text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform"
                >
                  Start Practice &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
