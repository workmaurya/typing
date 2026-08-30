import React from 'react';
import Link from 'next/link';
import { BookOpen, Award, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: 'MP CPCT English & Hindi Typing Rules & Assessment Test 2026',
      date: 'January 26, 2026',
      category: 'Assessment Rules',
      excerpt:
        'Detailed breakdown of MP CPCT typing speed rules, minimum qualifying net speed (30 WPM English / 20 WPM Hindi), Krutidev vs Inscript layout options, and error penalties.',
    },
    {
      id: 2,
      title: 'How to Master Krutidev 010 Keyboard Layout for UPPSC & High Court Exams',
      date: 'January 20, 2026',
      category: 'Typing Tips',
      excerpt:
        'Step-by-step finger positioning guide for Remington Krutidev font, common character code shortcuts, and techniques to increase accuracy beyond 95%.',
    },
    {
      id: 3,
      title: 'Understanding Half Mistake vs Full Mistake Evaluation Formulae',
      date: 'January 15, 2026',
      category: 'Exam Formulae',
      excerpt:
        'Learn how spelling errors, missing punctuation, capitalization slips, and paragraph line skips are penalized in SSC, High Court, and State PSC skill tests.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 inline-flex items-center space-x-1">
              <BookOpen className="w-3.5 h-3.5 mr-1" />
              <span>Official Blog & Assessment Rules</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black">
              Typing Tips, Guidelines & Exam Rules
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              Stay updated with the latest government typing exam rules, evaluation formulas, keyboard shortcut guides, and speed enhancement tips.
            </p>
          </div>
        </div>

        {/* Featured Article Box */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Featured Article
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              {posts[0].title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {posts[0].excerpt}
            </p>
            <div className="pt-2 flex items-center space-x-4">
              <Link
                href="/demo"
                className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-all shadow text-sm"
              >
                <span>Take CPCT Demo Test</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* All Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href="/demo"
                  className="text-xs font-bold text-blue-600 flex items-center space-x-1 hover:translate-x-1 transition-transform"
                >
                  <span>Read Full Guide & Practice &rarr;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
