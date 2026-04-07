'use client';

import React from 'react';
import { useRecommendations } from '@/hooks/useRecommendations';
import { BookGrid } from '@/components/books/BookGrid';
import { Sparkles, BarChart, History } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export default function RecommendationsPage() {
  const { data: recommendations, isLoading } = useRecommendations();

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
              AI Recommendations
            </h1>
            <p className="text-zinc-500 font-medium">
              Lumina AI has curated these selections based on your reading preferences and history.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card padding="sm" className="bg-indigo-50/50 dark:bg-zinc-900/50 flex flex-col gap-2">
            <BarChart className="w-5 h-5 text-indigo-500" />
            <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-wider">Top Match</p>
            <p className="text-xs text-zinc-500">Based on your highest rated genres.</p>
          </Card>
          <Card padding="sm" className="bg-purple-50/50 dark:bg-zinc-900/50 flex flex-col gap-2">
            <History className="w-5 h-5 text-purple-500" />
            <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-wider">Similar to Recent</p>
            <p className="text-xs text-zinc-500">Books related to your last borrowed item.</p>
          </Card>
          <Card padding="sm" className="bg-emerald-50/50 dark:bg-zinc-900/50 flex flex-col gap-2">
            <Sparkles className="w-5 h-5 text-emerald-500" />
            <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50 uppercase tracking-wider">Discovery</p>
            <p className="text-xs text-zinc-500">Expanding your horizons with new topics.</p>
          </Card>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">Lumina Selection</h2>
          <span className="text-sm text-zinc-400 font-medium">{recommendations?.length || 0} Suggestions</span>
        </div>
        
        <BookGrid books={recommendations || []} isLoading={isLoading} />
      </div>

      {!isLoading && recommendations && recommendations.length === 0 && (
         <Card className="text-center py-20 bg-zinc-50/30 border-dashed">
            <h3 className="text-lg font-bold mb-1">Our AI is still learning...</h3>
            <p className="text-sm text-zinc-500 max-w-sm mx-auto">
              Once you start borrowing and reviewing more books, Lumina will be able to provide personalized recommendations for you.
            </p>
         </Card>
      )}
    </div>
  );
}
