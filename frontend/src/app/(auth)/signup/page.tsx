'use client';

import React from 'react';
import { SignupForm } from '@/components/auth/SignupForm';
import { BookBookmark } from 'lucide-react';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-zinc-50 dark:bg-zinc-950 font-sans">
      <div className="mb-12 flex flex-col items-center gap-2">
        <Link href="/" className="flex items-center gap-2">
          <BookBookmark className="w-10 h-10 text-indigo-600" />
          <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight">
            LuminaLib
          </span>
        </Link>
        <p className="text-zinc-500 font-medium">The Intelligent Library System</p>
      </div>

      <SignupForm />
    </div>
  );
}

function BookBookmark({ className }: { className?: string }) {
  return (
    <svg 
      className={className}
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}
