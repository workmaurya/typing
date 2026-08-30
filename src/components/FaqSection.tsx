'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How is Gross Speed and Net Speed calculated on AR Typing Platform?',
      a: 'Gross WPM is calculated as (Total Keystrokes / 5) / Time in Minutes. Net WPM subtracts error penalties based on full mistake and half mistake rules specified in your target exam guidelines (e.g., MP CPCT vs UPPSC rules).',
    },
    {
      q: 'Which Hindi fonts and keyboard layouts are supported?',
      a: 'We support Krutidev 010 (Remington), Mangal Inscript, Mangal Remington Gail, and Devlys 010. You can toggle your preferred font layout anytime in the demo window.',
    },
    {
      q: 'Is backspace allowed during typing tests?',
      a: 'Backspace behavior depends on the exam you choose. For exams like MP CPCT and UP Police where backspace is restricted or disabled, our simulator matches those exact conditions. For exams allowing free editing, backspace is enabled.',
    },
    {
      q: 'Can I practice typing for multiple government exams with one account?',
      a: 'Yes! Single subscription pass gives you access to all 120+ government typing exams, including RSSB, High Court, NTPC, UPSSSC, and BSF.',
    },
    {
      q: 'Are the passages updated according to recent exam trends?',
      a: 'Yes, our content team regularly updates passages based on real questions reported by candidates in recent shifts.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Everything you need to know about typing rules, font layouts, and assessment.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left p-5 sm:p-6 bg-slate-50 hover:bg-slate-100/80 flex items-center justify-between space-x-4 transition-colors font-bold text-slate-900 text-base sm:text-lg"
                >
                  <span className="flex items-center space-x-3">
                    <HelpCircle className="w-5 h-5 text-indigo-600 shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="p-5 sm:p-6 bg-white border-t border-slate-200 text-slate-600 text-sm sm:text-base leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
