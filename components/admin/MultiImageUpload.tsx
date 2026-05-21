'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Upload, X, Loader2, GripVertical } from 'lucide-react';
import { adminApi } from '@/services/adminApi';
import { useAuth } from '@/context/AuthContext';

interface MultiImageUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
  resourceId?: string;
}

export function MultiImageUpload({ value, onChange, resourceId }: MultiImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { getToken, email } = useAuth();

  const addUrl = (url: string) => {
    if (url.trim()) onChange([...value, url.trim()]);
  };

  const removeAt = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const handleFiles = async (files: FileList) => {
    if (!email) return;
    setUploading(true);
    adminApi.setTokenGetter(getToken);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        const url = await adminApi.uploadImage(file, 'products', resourceId);
        urls.push(url);
      }
      onChange([...value, ...urls]);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">Product images</label>
      <div className="flex flex-wrap gap-3">
        {value.map((url, i) => (
          <div
            key={`${url}-${i}`}
            className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200 group"
          >
            <Image src={url} alt="" fill className="object-cover" unoptimized />
            <button
              type="button"
              onClick={() => removeAt(i)}
              className="absolute top-1 right-1 p-0.5 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X size={14} />
            </button>
            {i === 0 && (
              <span className="absolute bottom-0 left-0 right-0 bg-orange-600 text-white text-[10px] text-center py-0.5">
                Main
              </span>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="w-24 h-24 flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-400 text-gray-500 text-xs"
        >
          {uploading ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
          Add
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => e.target.files && handleFiles(e.target.files)}
      />
      {/* <div className="flex gap-2">
        <input
          type="url"
          placeholder="Paste image URL and press Enter"
          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addUrl((e.target as HTMLInputElement).value);
              (e.target as HTMLInputElement).value = '';
            }
          }}
        />
      </div> */}
      {value.length > 1 && (
        <p className="text-xs text-gray-500 flex items-center gap-1">
          <GripVertical size={12} /> First image is shown as the main product image on listings.
        </p>
      )}
    </div>
  );
}
