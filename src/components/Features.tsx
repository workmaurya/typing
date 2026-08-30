import React from 'react';
import {
  FileCheck,
  Zap,
  Calculator,
  Layout,
  MessageCircle,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <FileCheck className="w-6 h-6 text-blue-600" />,
      title: 'Exam-Pattern Passages',
      description: 'English & Hindi passages prepared specifically according to official government exam guidelines and vocabulary level.',
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: 'Smart Daily Practice',
      description: 'Start free daily typing drills, unlock unlimited full-length typing tests with affordable lifetime and multi-month plans.',
    },
    {
      icon: <Calculator className="w-6 h-6 text-indigo-600" />,
      title: 'Rule-Based Evaluation',
      description: 'Exact key stroke depression, gross speed, net speed, accuracy, backspace count, and error penalty as per specific exam rules.',
    },
    {
      icon: <Layout className="w-6 h-6 text-emerald-600" />,
      title: 'Exact Exam Interface',
      description: 'Replicates official test windows for CPCT, Allahabad HC, UP Police, RSSB, NTPC and SSC with custom timer & line highlighting.',
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-teal-600" />,
      title: 'Live Support & Feedback',
      description: 'Get direct live performance analysis and feedback on WhatsApp & Telegram group communities.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-rose-600" />,
      title: 'Multi-Font Hindi Support',
      description: 'Full support for Krutidev 010, Mangal Inscript, Remington Gail, and Devlys 010 keyboard layouts.',
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
            Why AR Typing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            What Makes AR Typing Platform Different
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            Designed specifically for aspirants who want to qualify their speed and accuracy test on the very first attempt.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:shadow-xl hover:border-blue-200 transition-all duration-300 group"
            >
              <div className="p-3 bg-white border border-slate-200 rounded-xl w-fit group-hover:scale-110 transition-transform shadow-sm">
                {feat.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mt-5 group-hover:text-blue-700 transition-colors">
                {feat.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mt-2">
                {feat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Feature Banner Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                Performance Dashboard
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold">
                Detailed Result Breakdown & Error Calculation Formulae
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Understand your Half Mistakes, Full Mistakes, Keystrokes per minute, Backspace usage, and Speed Penalties. Track individual daily trends to improve before test day!
              </p>
              <div className="flex flex-wrap gap-4 text-xs sm:text-sm pt-2">
                <div className="flex items-center space-x-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Gross Speed & Net Speed</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Key Depressions Count</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Accuracy % Matrix</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
