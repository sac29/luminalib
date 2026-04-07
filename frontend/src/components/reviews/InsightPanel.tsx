'use client';

import React from 'react';
import { BookInsight } from '@/types/api.types';
import { Card } from '@/components/ui/Card';
import { BrainCircuit, RefreshCw } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface InsightPanelProps {
  insight: BookInsight | null;
  isLoading?: boolean;
}

export const InsightPanel = ({ insight, isLoading }: InsightPanelProps) => {
  if (isLoading && !insight) {
    return (
      <Card className="h-32 animate-pulse bg-indigo-50/30 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-900/30" />
    );
  }

  return (
    <Card className="bg-gradient-to-br from-indigo-50/50 to-purple-50/50 dark:from-indigo-950/20 dark:to-purple-950/20 border-indigo-100 dark:border-indigo-900/50">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
           <BrainCircuit className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
           <h3 className="font-bold text-lg text-indigo-900 dark:text-indigo-100 uppercase tracking-tight">
             Lumina Consensus
           </h3>
        </div>
        {insight && (
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 uppercase font-medium bg-white/50 dark:bg-black/20 px-2 py-0.5 rounded-full border border-zinc-100 dark:border-zinc-800">
            <RefreshCw className="w-3 h-3 animate-spin-slow" />
            Updated {formatDistanceToNow(new Date(insight.last_updated_at), { addSuffix: true })}
          </div>
        )}
      </div>

      <div className="relative">
        {insight?.consensus_sentiment ? (
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium italic">
            "{insight.consensus_sentiment}"
          </p>
        ) : (
          <div className="flex flex-col items-center py-4 text-center">
             <p className="text-sm text-zinc-500 max-w-xs">
               Lumina is still calculating the collective sentiment from reader reviews...
             </p>
          </div>
        )}
      </div>
    </Card>
  );
};
