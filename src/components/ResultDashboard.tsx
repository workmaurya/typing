'use client';

import React from 'react';
import { Award, RotateCcw, CheckCircle2, XCircle, ArrowRight, Activity, Zap, ShieldAlert } from 'lucide-react';
import { TypingMetrics } from '@/utils/typingEngine';

interface Props {
  metrics: TypingMetrics;
  language: string;
  passageTitle: string;
  onRetake: () => void;
}

export default function ResultDashboard({
  metrics,
  language,
  passageTitle,
  onRetake,
}: Props) {
  const isPassed = metrics.netWpm >= 30 && metrics.accuracy >= 85;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-w-4xl mx-auto my-8">
      {/* Result Status Header */}
      <div
        className={`p-8 text-white ${
          isPassed
            ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700'
            : 'bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl">
              {isPassed ? (
                <CheckCircle2 className="w-10 h-10 text-emerald-300" />
              ) : (
                <XCircle className="w-10 h-10 text-amber-400" />
              )}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Official Exam Assessment Result
              </span>
              <h2 className="text-2xl sm:text-3xl font-black">
                {isPassed ? 'Exam Qualified!' : 'Needs Practice'}
              </h2>
              <p className="text-sm text-slate-200 mt-1">{passageTitle}</p>
            </div>
          </div>

          <div className="text-center sm:text-right bg-white/10 px-6 py-3 rounded-2xl border border-white/10">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Net Speed
            </div>
            <div className="text-4xl font-black text-amber-300">
              {metrics.netWpm} <span className="text-sm font-semibold">WPM</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Main Metric Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-center">
            <div className="flex items-center justify-center space-x-1 text-slate-500 text-xs font-semibold uppercase mb-1">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Gross Speed</span>
            </div>
            <div className="text-3xl font-extrabold text-slate-900">{metrics.grossWpm}</div>
            <div className="text-[11px] text-slate-500 mt-1">Words / Minute</div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-center">
            <div className="flex items-center justify-center space-x-1 text-slate-500 text-xs font-semibold uppercase mb-1">
              <Activity className="w-3.5 h-3.5 text-blue-500" />
              <span>Accuracy</span>
            </div>
            <div className="text-3xl font-extrabold text-blue-600">{metrics.accuracy}%</div>
            <div className="text-[11px] text-slate-500 mt-1">Correct Keystrokes</div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-center">
            <div className="flex items-center justify-center space-x-1 text-slate-500 text-xs font-semibold uppercase mb-1">
              <Award className="w-3.5 h-3.5 text-emerald-500" />
              <span>Keystrokes</span>
            </div>
            <div className="text-3xl font-extrabold text-slate-900">{metrics.totalTypedChars}</div>
            <div className="text-[11px] text-slate-500 mt-1">Total Key Depressions</div>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-center">
            <div className="flex items-center justify-center space-x-1 text-slate-500 text-xs font-semibold uppercase mb-1">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
              <span>Time Taken</span>
            </div>
            <div className="text-3xl font-extrabold text-slate-900">{metrics.elapsedSeconds}s</div>
            <div className="text-[11px] text-slate-500 mt-1">Elapsed Duration</div>
          </div>
        </div>

        {/* Rule-Based Error Breakdown */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-indigo-600" />
            <span>Rule-Based Error Analysis</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-500 font-medium">Full Mistakes</div>
                <div className="text-lg font-bold text-red-600">{metrics.fullMistakes} Words</div>
              </div>
              <span className="text-xs font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                -1 WPM Penalty
              </span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-500 font-medium">Half Mistakes</div>
                <div className="text-lg font-bold text-amber-600">{metrics.halfMistakes} Words</div>
              </div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                -0.5 WPM Penalty
              </span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-500 font-medium">Backspace Usage</div>
                <div className="text-lg font-bold text-slate-800">{metrics.backspaceCount} Times</div>
              </div>
              <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                Logged
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <button
            onClick={onRetake}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-md"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Try Another Test</span>
          </button>

          <a
            href="https://wa.me/+919142793580"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md"
          >
            <span>Share Result & Get Feedback</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
}
