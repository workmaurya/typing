import React from 'react';
import Link from 'next/link';
import { Check, Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function PricingSection() {
  const plans = [
    {
      name: 'Free Demo Practice',
      price: '₹0',
      period: 'Forever Free',
      description: 'Ideal for trying out the exam interface and evaluating speed.',
      features: [
        '5-Minute Demo Typing Tests',
        'Basic Gross Speed & Accuracy',
        'English & Hindi Layout Selection',
        'Sample Passages Access',
        'Instant Error Calculation',
      ],
      popular: false,
      buttonText: 'Try Free Demo',
      href: '/demo',
    },
    {
      name: 'Pro Pass (All Exams)',
      price: '₹199',
      period: '3 Months Access',
      description: 'Complete package for all government typing exams with no limits.',
      features: [
        'Unlimited Typing Tests for All Exams',
        '12,500+ Exam-Pattern Passages',
        'Detailed Error Matrix (Half/Full Mistakes)',
        'Krutidev, Inscript & Remington Gail',
        'Custom Timer (5 min, 10 min, 15 min)',
        'Full Performance Analytics Dashboard',
        'WhatsApp & Telegram Live Feedback',
      ],
      popular: true,
      buttonText: 'Unlock Pro Pass',
      href: '/pricing',
    },
    {
      name: 'Lifetime Pass',
      price: '₹499',
      period: 'Lifetime Access',
      description: 'One single payment for complete preparation until selection.',
      features: [
        'All Features in Pro Pass',
        'Lifetime Unlimited Typing Access',
        'Priority Passages Updates',
        'Direct Expert Support on WhatsApp',
        'Printable Performance Certificates',
      ],
      popular: false,
      buttonText: 'Get Lifetime Pass',
      href: '/pricing',
    },
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-wider bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
            Affordable Plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3">
            Simple & Transparent Pricing
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            Start free, upgrade when ready. Prepare for multiple government typing exams with a single account!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                plan.popular
                  ? 'bg-slate-900 text-white shadow-2xl border-2 border-indigo-500 scale-105 z-10'
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-black uppercase tracking-wider px-4 py-1 rounded-full shadow-md flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className={`text-xs mt-1 ${plan.popular ? 'text-slate-300' : 'text-slate-500'}`}>
                  {plan.description}
                </p>

                <div className="mt-6 mb-6">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className={`text-sm font-medium ml-2 ${plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                    / {plan.period}
                  </span>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-200/40">
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-3 text-sm">
                      <div className={`p-0.5 rounded-full mt-0.5 ${plan.popular ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-100 text-emerald-600'}`}>
                        <Check className="w-4 h-4" />
                      </div>
                      <span className={plan.popular ? 'text-slate-200' : 'text-slate-700'}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/30">
                <Link
                  href={plan.href}
                  className={`w-full py-3 px-6 rounded-xl font-bold text-center block transition-all shadow-md ${
                    plan.popular
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {plan.buttonText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
