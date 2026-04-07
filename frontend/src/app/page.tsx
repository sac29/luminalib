'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Sparkles, Shield, Rocket, ArrowRight, Zap, BrainCircuit, Users } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Hero Section */}
      <header className="relative isolate pt-14 h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 flex justify-center">
              <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-zinc-600 ring-1 ring-zinc-900/10 hover:ring-zinc-900/20 dark:text-zinc-400 dark:ring-zinc-100/10 dark:hover:ring-zinc-100/20">
                Announcing LuminaLib v1.0.0.{' '}
                <a href="#" className="font-semibold text-indigo-600">
                  <span className="absolute inset-0" aria-hidden="true" />
                  Read more <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
            
            <div className="flex justify-center mb-10">
              <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-indigo-500/50 rotate-3 hover:rotate-0 transition-transform duration-500">
                <BookBookmark className="w-12 h-12 text-white" />
              </div>
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-7xl">
              Knowledge, Enhanced by <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Intelligence.</span>
            </h1>
            
            <p className="mt-8 text-lg leading-8 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              LuminaLib is a next-generation library system that doesn't just store books—it understands them. 
              Get AI-powered summaries, sentiment-aware reviews, and personalized recommendations.
            </p>
            
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link href={mounted && isAuthenticated ? "/books" : "/signup"}>
                <Button size="lg" className="rounded-full h-14 px-8 text-lg shadow-xl shadow-indigo-500/20 group">
                  {mounted && isAuthenticated ? "Go to Dashboard" : "Get Started for Free"}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/login">
                 <Button variant="ghost" size="lg" className="text-zinc-600 dark:text-zinc-400">
                   Sign In
                 </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
          <div className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]" />
        </div>
      </header>

      {/* Features Section */}
      <section className="py-24 sm:py-32 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-base font-semibold leading-7 text-indigo-600 uppercase tracking-widest">Everything you need</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
              Built for the Modern Reader
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard 
              icon={Zap}
              title="Instant Summaries"
              description="Lumina AI reads your books upon upload and generates concise summaries so you can grasp the core concepts instantly."
            />
            <FeatureCard 
              icon={BrainCircuit}
              title="Review Synthesis"
              description="Our system analyzes all user reviews to create a rolling consensus on how readers feel about a book."
            />
            <FeatureCard 
              icon={Users}
              title="Smart Discovery"
              description="Personalized recommendations driven by machine learning that understands your unique reading taste."
            />
          </div>
        </div>
      </section>

      <footer className="bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 py-12">
         <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
               <BookBookmark className="w-6 h-6 text-indigo-600" />
               <span className="text-xl font-bold text-zinc-900 dark:text-zinc-50">LuminaLib</span>
            </div>
            <p className="text-sm text-zinc-500">© 2024 LuminaLib Intelligent Systems. All rights reserved.</p>
         </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="flex flex-col gap-4 p-8 bg-white dark:bg-zinc-950 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 hover:border-indigo-500/50 transition-colors group">
      <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
      </div>
      <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{title}</h3>
      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">{description}</p>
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
