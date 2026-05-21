'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Upload, X, Loader2 } from 'lucide-react';
import { adminApi } from '@/services/adminApi';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  folder: 'categories' | 'products';
  resourceId?: string;
  label?: string;
  className?: string;
}

export function ImageUpload({
  value,
  onChange,
  folder,
  resourceId,
  label = 'Image',
  className,
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { getToken, email } = useAuth();

  const handleFile = async (file: File) => {
    if (!email) return;
    setUploading(true);
    setError(null);
    try {
      adminApi.setTokenGetter(getToken);
      const url = await adminApi.uploadImage(file, folder, resourceId);
      onChange(url);
    } catch {
      setError('Upload failed. Check Firebase Storage rules and API connection.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={cn('space-y-2', className)}>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {value ? (
        <div className="relative w-full max-w-xs aspect-video rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
          <Image src={value} alt="Preview" fill className="object-cover" unoptimized />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow hover:bg-gray-100"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex flex-col items-center justify-center w-full max-w-xs aspect-video border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-400 hover:bg-orange-50/50 transition-colors"
        >
          {uploading ? (
            <Loader2 className="animate-spin text-orange-600" size={32} />
          ) : (
            <>
              <Upload className="text-gray-400 mb-2" size={28} />
              <span className="text-sm text-gray-600">Click to upload</span>
            </>
          )}
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      <div className="flex gap-2">
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Or paste image URL"
          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent"
        />
        {!value && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Browse
          </button>
        )}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
