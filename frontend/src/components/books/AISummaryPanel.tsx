'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Sparkles, Loader2 } from 'lucide-react';

interface AISummaryPanelProps {
  summary: string | null;
}

export const AISummaryPanel = ({ summary }: AISummaryPanelProps) => {
  return (
    <Card className="bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900/50">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
        <h3 className="font-bold text-lg text-indigo-900 dark:text-indigo-100">
          AI Book Summary
        </h3>
      </div>

      {summary ? (
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed italic">
          "{summary}"
        </p>
      ) : (
        <div className="flex flex-col items-center py-6 text-center">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-3" />
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Lumina AI is currently reading and summarizing this book contents...
          </p>
        </div>
      )}
    </Card>
  );
};
