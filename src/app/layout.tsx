import './globals.css';
import React from 'react';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'AR Typing Platform - Government Exam Typing Practice & Test',
  description: 'Online English & Hindi typing platform for all Government Exams (MP CPCT, UP Police, High Court, SSC, NTPC, BSF) with exact exam interface and error calculation.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
