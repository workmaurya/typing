import React from 'react';
import PricingSection from '@/components/PricingSection';
import FaqSection from '@/components/FaqSection';
import { Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 inline-flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              <span>Affordable Plans for All Aspirants</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black">
              Flexible Subscriptions & Lifetime Access
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              One account grants full access to all 120+ Government Typing Exams, complete error evaluation formulas, and unlimited practice passages.
            </p>
          </div>
        </div>

        <PricingSection />

        {/* Guarantee Banner */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                100% Exam Pattern Guarantee
              </h3>
              <p className="text-sm text-slate-600">
                If your exam pattern updates, our passages and evaluation formulas are updated within 24 hours.
              </p>
            </div>
          </div>
        </div>

        <FaqSection />
      </div>
    </div>
  );
}
