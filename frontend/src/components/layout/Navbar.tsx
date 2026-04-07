'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { BookMarked, User, LogOut, Upload, Sparkles } from 'lucide-react';

export const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <BookMarked className="w-8 h-8 text-indigo-600" />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                LuminaLib
              </span>
            </Link>

            <div className="hidden md:flex gap-6">
              <Link href="/books" className="text-sm font-medium text-zinc-600 hover:text-indigo-600 transition-colors">
                Library
              </Link>
              {mounted && isAuthenticated && (
                <Link href="/recommendations" className="text-sm font-medium text-zinc-600 hover:text-indigo-600 transition-colors">
                  Recommended
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {mounted ? (
              isAuthenticated ? (
                <>
                  <Link href="/books/upload">
                    <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      Upload
                    </Button>
                  </Link>
                  <div className="flex items-center gap-3 pl-4 border-l border-zinc-200 dark:border-zinc-800">
                    <div className="flex flex-col items-end hidden sm:flex">
                      <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-50">{user?.full_name || 'User'}</span>
                      <span className="text-[10px] text-zinc-500 uppercase tracking-tighter">Reader</span>
                    </div>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={logout}
                      className="h-8 w-8 text-zinc-500 hover:text-red-600 hover:border-red-200"
                    >
                      <LogOut className="w-4 h-4" />
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <Button variant="ghost" size="sm">
                      Login
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button size="sm">
                      Register
                    </Button>
                  </Link>
                </>
              )
            ) : (
              <div className="h-8 w-24 bg-zinc-100 dark:bg-zinc-800 animate-pulse rounded-md" />
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
