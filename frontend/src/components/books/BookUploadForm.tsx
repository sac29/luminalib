'use client';

import React, { useState } from 'react';
import { useUploadBook } from '@/hooks/useBooks';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Upload, FileText, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const BookUploadForm = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const { mutate: upload, isPending } = useUploadBook();
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    if (isbn) formData.append('isbn', isbn);
    formData.append('file', file);

    upload(formData, {
      onSuccess: () => {
        router.push('/books');
      },
    });
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Upload New Book</h1>
        <p className="text-zinc-500 mt-2">Add a new book to the library system and let Lumina AI analyze it.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="space-y-6">
          <Input
            label="Book Title"
            placeholder="e.g. The Great Gatsby"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Input
            label="Author Name"
            placeholder="e.g. F. Scott Fitzgerald"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
          <Input
            label="ISBN (Optional)"
            placeholder="e.g. 978-3-16-148410-0"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
          />
        </Card>

        <Card className="border-dashed border-2 flex flex-col items-center justify-center p-12 hover:border-indigo-400 transition-colors group cursor-pointer relative">
          <input
            type="file"
            accept=".pdf,.txt"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            required
          />
          
          {file ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center mb-2">
                <FileText className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
              </div>
              <p className="font-semibold text-zinc-900 dark:text-zinc-50">{file.name}</p>
              <p className="text-xs text-zinc-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
              <Button
                variant="ghost"
                size="sm"
                className="mt-2 text-red-500 hover:text-red-600 hover:bg-red-50"
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                }}
              >
                <X className="w-4 h-4 mr-1" />
                Remove
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-zinc-400 group-hover:text-indigo-500 transition-colors" />
              </div>
              <p className="text-lg font-medium text-zinc-900 dark:text-zinc-50">Click to upload file</p>
              <p className="text-sm text-zinc-500 mt-1">PDF or TXT files only (max 10MB)</p>
            </div>
          )}
        </Card>

        <div className="flex items-center justify-end gap-4">
           <Button type="button" variant="ghost" onClick={() => router.back()}>
             Cancel
           </Button>
           <Button type="submit" className="px-8" isLoading={isPending} disabled={!file}>
             Upload Book
           </Button>
        </div>
      </form>
    </div>
  );
};
