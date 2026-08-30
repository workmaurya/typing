'use client';

import React, { useState } from 'react';
import TypingTestWindow from '@/components/TypingTestWindow';
import ResultDashboard from '@/components/ResultDashboard';
import { SAMPLE_PASSAGES, TypingMetrics } from '@/utils/typingEngine';
import { Play, Sparkles, Check, RotateCcw } from 'lucide-react';

export default function DemoPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');
  const [selectedPassageId, setSelectedPassageId] = useState<string>(
    SAMPLE_PASSAGES['English'][0].id
  );
  const [isStarted, setIsStarted] = useState<boolean>(false);
  const [resultMetrics, setResultMetrics] = useState<TypingMetrics | null>(null);

  const passageList =
    SAMPLE_PASSAGES[selectedLanguage as keyof typeof SAMPLE_PASSAGES] ||
    SAMPLE_PASSAGES['English'];

  const selectedPassage =
    passageList.find((p) => p.id === selectedPassageId) || passageList[0];

  const handleLanguageChange = (lang: string) => {
    setSelectedLanguage(lang);
    const newList =
      SAMPLE_PASSAGES[lang as keyof typeof SAMPLE_PASSAGES] ||
      SAMPLE_PASSAGES['English'];
    setSelectedPassageId(newList[0].id);
  };

  const handleStartDemo = () => {
    setResultMetrics(null);
    setIsStarted(true);
  };

  const handleFinishTest = (metrics: TypingMetrics) => {
    setResultMetrics(metrics);
  };

  const handleRetake = () => {
    setResultMetrics(null);
    setIsStarted(false);
  };

  return (
    <div className="min-h-screen bg-slate-100/60 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 inline-flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              <span>AR Typing Platform</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-black">
              Explore AR Typing - Try Our Demo Now
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              Select your target typing language, keyboard font layout, and exam passage for a 5-minute online typing test.
            </p>
          </div>
        </div>

        {/* Option Selection Form (Shown when test not active) */}
        {!isStarted && !resultMetrics && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-8">
            <div className="border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-900">
                1. Select Language & Keyboard Layout:
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                {[
                  'English',
                  'Hindi - Krutidev',
                  'Hindi - Inscript',
                  'Hindi - Remington Gail',
                ].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => handleLanguageChange(lang)}
                    className={`p-4 rounded-2xl border text-left font-bold transition-all flex items-center justify-between ${
                      selectedLanguage === lang
                        ? 'border-blue-600 bg-blue-50/70 text-blue-900 ring-2 ring-blue-500/20'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span>{lang}</span>
                    {selectedLanguage === lang && (
                      <Check className="w-5 h-5 text-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-900">
                2. Select Exam Passage:
              </h2>
              <div className="grid grid-cols-1 gap-3 mt-4">
                {passageList.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPassageId(p.id)}
                    className={`p-4 rounded-xl border text-left font-semibold transition-all flex items-center justify-between ${
                      selectedPassageId === p.id
                        ? 'border-indigo-600 bg-indigo-50/70 text-indigo-950 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold">{p.title}</div>
                      <div className="text-xs text-slate-500 truncate max-w-xl mt-0.5">
                        {p.text}
                      </div>
                    </div>
                    {selectedPassageId === p.id && (
                      <Check className="w-5 h-5 text-indigo-600 shrink-0 ml-4" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setSelectedLanguage('English')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Clear Selection
              </button>

              <button
                onClick={handleStartDemo}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold px-8 py-4 rounded-2xl shadow-lg hover:shadow-amber-500/20 transition-all text-base"
              >
                <Play className="w-5 h-5 fill-slate-950" />
                <span>Start Demo Test Now</span>
              </button>
            </div>
          </div>
        )}

        {/* Active Test Screen */}
        {isStarted && !resultMetrics && (
          <div className="space-y-4">
            <button
              onClick={() => setIsStarted(false)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center space-x-1"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Back to Selection</span>
            </button>
            <TypingTestWindow
              passageTitle={selectedPassage.title}
              passageText={selectedPassage.text}
              language={selectedLanguage}
              durationMinutes={5}
              onFinish={handleFinishTest}
            />
          </div>
        )}

        {/* Result Breakdown Screen */}
        {resultMetrics && (
          <ResultDashboard
            metrics={resultMetrics}
            language={selectedLanguage}
            passageTitle={selectedPassage.title}
            onRetake={handleRetake}
          />
        )}
      </div>
    </div>
  );
}
