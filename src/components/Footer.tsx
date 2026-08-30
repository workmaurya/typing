import React from 'react';
import Link from 'next/link';
import { Keyboard, Phone, Mail, Shield, BookOpen, Award, CheckCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          {/* Col 1: Brand info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <Keyboard className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                AR TYPING
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Inspire Typing. The AR Team is dedicated to provide online English & Hindi typing platform for all Government Exams with exam based typing interface and error calculation.
            </p>
            <div className="flex space-x-3 text-slate-400">
              <a href="https://wa.me/+919142793580" target="_blank" rel="noreferrer" className="hover:text-amber-400 text-sm flex items-center space-x-1">
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>+91 9142793580</span>
              </a>
            </div>
          </div>

          {/* Col 2: Useful Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span>Links</span>
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/exams" className="hover:text-amber-400 transition-colors">
                  Exams Directory
                </Link>
              </li>
              <li>
                <Link href="/demo" className="hover:text-amber-400 transition-colors">
                  Demo Typing Window
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-400 transition-colors">
                  Typing Tips & Rules
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-amber-400 transition-colors">
                  Pricing & Subscriptions
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Legals */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase flex items-center space-x-2">
              <Shield className="w-4 h-4 text-indigo-400" />
              <span>Legals</span>
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/blog" className="hover:text-amber-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-400 transition-colors">
                  Declaration & Assessment Rules
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Support */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase flex items-center space-x-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Support & Contact</span>
            </h3>
            <p className="text-sm text-slate-400 mb-3">
              Follow only for Exams and Typing related matters. Get live feedback on WhatsApp & Telegram.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2 text-slate-300">
                <Mail className="w-4 h-4 text-blue-400" />
                <span>ar.typingplatform@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>100% Exam Pattern Passages</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400">
          <p>Copyright © 2026 AR Typing Platform. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>English & Hindi Typing Assessment</span>
            <span>Krutidev / Inscript / Remington Gail</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
