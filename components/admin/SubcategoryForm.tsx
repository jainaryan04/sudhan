'use client';

import { useState } from 'react';
import { Category, Subcategory } from '@/types';
import { ImageUpload } from './ImageUpload';
import { Button } from '@/components/Button';

interface SubcategoryFormProps {
  categories: Category[];
  initial?: Partial<Subcategory>;
  onSubmit: (data: Omit<Subcategory, 'id'>) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
}

export function SubcategoryForm({
  categories,
  initial,
  onSubmit,
  onCancel,
  submitLabel = 'Save subcategory',
}: SubcategoryFormProps) {
  const [name, setName] = useState(initial?.name || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [image, setImage] = useState(initial?.image || '');
  const [icon, setIcon] = useState(initial?.icon || '');
  const [categoryId, setCategoryId] = useState(initial?.categoryId || categories[0]?.id || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !image.trim() || !categoryId) {
      setError('Name, description, image, and category are required.');
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        image: image.trim(),
        icon: icon.trim() || undefined,
        categoryId,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6 bg-white p-6 rounded-xl border border-gray-200 text-black">
      {error && (
        <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg">{error}</div>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          required
        >
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Icon name (optional)</label>
        <input
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
          placeholder="e.g. layers"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <ImageUpload value={image} onChange={setImage} folder="categories" label="Subcategory image *" />
      <div className="flex gap-3 pt-4">
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving...' : submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
