'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Library,
  Star,
  Upload,
  User,
  History,
  TrendingUp,
  LayoutDashboard,
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/books' },
    { label: 'Library', icon: Library, href: '/books' },
    { label: 'Recommended', icon: Star, href: '/recommendations' },
    { label: 'Upload Book', icon: Upload, href: '/books/upload' },
  ];

  const categoryItems = [
    { label: 'Fiction', count: 12 },
    { label: 'Non-Fiction', count: 8 },
    { label: 'Science', count: 15 },
    { label: 'History', count: 5 },
  ];

  return (
    <aside className="w-64 flex flex-col h-[calc(100vh-4rem)] border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/20 backdrop-blur-sm hidden lg:flex">
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8">
        <div className="space-y-1">
          <h4 className="px-3 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4">
            Navigation
          </h4>
          {navItems.map((item) => {
             const isActive = pathname === item.href;
             return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                    isActive
                       ? 'bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                       : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900/50'
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
             );
          })}
        </div>

        <div className="space-y-1">
          <h4 className="px-3 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4">
            Categories
          </h4>
          {categoryItems.map((category) => (
             <button
               key={category.label}
               className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900/50 transition-colors"
             >
               <div className="flex items-center gap-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/50" />
                 {category.label}
               </div>
               <span className="text-[10px] bg-zinc-200 dark:bg-zinc-800 px-1.5 py-0.5 rounded-full">
                 {category.count}
               </span>
             </button>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
        <Link
          href="/profile"
          className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900/50 transition-colors"
        >
          <User className="w-4 h-4" />
          My Profile
        </Link>
      </div>
    </aside>
  );
};
