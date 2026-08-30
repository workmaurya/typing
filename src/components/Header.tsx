'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Keyboard, UserCheck, LogIn, Menu, X, Sparkles } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-tr from-blue-700 to-indigo-600 text-white p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform duration-200">
              <Keyboard className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-extrabold bg-gradient-to-r from-blue-900 to-indigo-800 bg-clip-text text-transparent tracking-tight">
                AR TYPING
              </span>
              <span className="block text-[10px] font-semibold tracking-widest text-indigo-600 uppercase">
                Platform
              </span>
            </div>
          </Link>

          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/exams"
              className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              Exams
            </Link>
            <Link
              href="/blog"
              className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              Typing Tips & Rules
            </Link>
            <Link
              href="/demo"
              className="text-sm font-semibold text-blue-700 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg border border-blue-200 transition-all flex items-center space-x-1"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Demo Typing</span>
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
            >
              Pricing
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              href="/demo"
              className="flex items-center space-x-1 text-sm font-semibold text-slate-700 hover:text-blue-700 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              <LogIn className="w-4 h-4 text-slate-500" />
              <span>Login</span>
            </Link>
            <Link
              href="/demo"
              className="flex items-center space-x-1 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 px-4 py-2 rounded-lg shadow-sm hover:shadow transition-all"
            >
              <UserCheck className="w-4 h-4" />
              <span>New User</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900 p-2 rounded-md focus:outline-none"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-2 shadow-lg">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
          >
            Home
          </Link>
          <Link
            href="/exams"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
          >
            Exams
          </Link>
          <Link
            href="/blog"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
          >
            Typing Tips & Rules
          </Link>
          <Link
            href="/demo"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-semibold text-blue-700 bg-blue-50"
          >
            Demo Typing
          </Link>
          <Link
            href="/pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
          >
            Pricing
          </Link>
          <div className="pt-3 border-t border-slate-200 flex flex-col space-y-2">
            <Link
              href="/demo"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 border border-slate-300 rounded-lg font-semibold text-slate-700"
            >
              Login
            </Link>
            <Link
              href="/demo"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 bg-blue-600 text-white rounded-lg font-semibold"
            >
              New User
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
