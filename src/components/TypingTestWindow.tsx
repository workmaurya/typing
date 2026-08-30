'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Timer, RotateCcw, CheckCircle, AlertCircle, Keyboard, Play } from 'lucide-react';
import { calculateTypingMetrics, TypingMetrics } from '@/utils/typingEngine';

interface Props {
  passageTitle: string;
  passageText: string;
  language: string;
  durationMinutes?: number;
  onFinish: (metrics: TypingMetrics) => void;
}

export default function TypingTestWindow({
  passageTitle,
  passageText,
  language,
  durationMinutes = 5,
  onFinish,
}: Props) {
  const [typedText, setTypedText] = useState('');
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [backspaceCount, setBackspaceCount] = useState(0);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalTimeSeconds = durationMinutes * 60;
  const elapsedSeconds = totalTimeSeconds - timeLeft;

  // Realtime metric calculations
  const currentMetrics = calculateTypingMetrics(
    passageText,
    typedText,
    Math.max(1, elapsedSeconds),
    backspaceCount
  );

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current as NodeJS.Timeout);
            setIsActive(false);
            setIsCompleted(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setIsCompleted(true);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!isActive && !isCompleted && e.key.length === 1) {
      setIsActive(true);
    }

    if (e.key === 'Backspace') {
      setBackspaceCount((prev) => prev + 1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (isCompleted) return;
    setTypedText(e.target.value);

    // Auto complete if target text reached
    if (e.target.value.length >= passageText.length) {
      setIsActive(false);
      setIsCompleted(true);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const handleFinishEarly = () => {
    setIsActive(false);
    setIsCompleted(true);
    if (timerRef.current) clearInterval(timerRef.current);
    onFinish(currentMetrics);
  };

  const handleReset = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTypedText('');
    setTimeLeft(durationMinutes * 60);
    setIsActive(false);
    setIsCompleted(false);
    setBackspaceCount(0);
    if (textareaRef.current) textareaRef.current.focus();
  };

  useEffect(() => {
    if (isCompleted) {
      onFinish(currentMetrics);
    }
  }, [isCompleted]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const isHindi = language.toLowerCase().includes('hindi');
  const fontClass = language.includes('Krutidev')
    ? 'krutidev-font text-lg'
    : isHindi
    ? 'remington-font text-lg'
    : 'font-mono text-base';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Top Header Bar */}
      <div className="bg-slate-900 text-white p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider bg-blue-600 px-2.5 py-0.5 rounded text-white">
              {language}
            </span>
            <span className="text-xs text-slate-400 font-medium">Exam Window Simulation</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold mt-1 text-slate-100">{passageTitle}</h2>
        </div>

        {/* Live Counters */}
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 bg-slate-800 px-4 py-2 rounded-xl border border-slate-700">
            <Timer className={`w-5 h-5 ${timeLeft < 60 ? 'text-red-400 animate-pulse' : 'text-amber-400'}`} />
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Time Left</div>
              <div className="text-xl font-mono font-extrabold text-white">{formattedTime}</div>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-center">
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Gross WPM</div>
              <div className="text-lg font-bold text-amber-400">{currentMetrics.grossWpm}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Net WPM</div>
              <div className="text-lg font-bold text-emerald-400">{currentMetrics.netWpm}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Accuracy</div>
              <div className="text-lg font-bold text-blue-400">{currentMetrics.accuracy}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Typing Area */}
      <div className="p-6 space-y-6">
        {/* Given Passage Display Box */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>ORIGINAL EXAM PASSAGE (READ & TYPE BELOW)</span>
            <span>Character Count: {passageText.length}</span>
          </div>

          <div className={`p-5 bg-slate-50 border border-slate-200 rounded-xl leading-relaxed select-none max-h-48 overflow-y-auto ${fontClass}`}>
            {passageText.split('').map((char, idx) => {
              let charStyle = 'text-slate-700';
              if (idx < typedText.length) {
                if (typedText[idx] === char) {
                  charStyle = 'bg-emerald-100 text-emerald-800 font-bold';
                } else {
                  charStyle = 'bg-red-200 text-red-900 font-bold underline';
                }
              } else if (idx === typedText.length) {
                charStyle = 'bg-amber-300 text-slate-900 animate-pulse font-bold';
              }

              return (
                <span key={idx} className={charStyle}>
                  {char}
                </span>
              );
            })}
          </div>
        </div>

        {/* User Interactive Typing Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span className="flex items-center space-x-1">
              <Keyboard className="w-4 h-4 text-blue-600" />
              <span>TYPE YOUR RESPONSE HERE:</span>
            </span>
            <span>Typed Characters: {typedText.length} / {passageText.length}</span>
          </div>

          <textarea
            ref={textareaRef}
            value={typedText}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={isCompleted}
            placeholder={isCompleted ? 'Test Completed!' : 'Start typing here to trigger the timer...'}
            rows={5}
            className={`w-full p-4 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all leading-relaxed ${
              isCompleted
                ? 'bg-slate-100 border-slate-300 text-slate-500 cursor-not-allowed'
                : 'bg-white border-slate-300 text-slate-900'
            } ${fontClass}`}
          />
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <button
            onClick={handleReset}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Test</span>
          </button>

          {!isCompleted && (
            <button
              onClick={handleFinishEarly}
              className="flex items-center space-x-1.5 px-6 py-2 rounded-lg text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow transition-all"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Submit & View Results</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
