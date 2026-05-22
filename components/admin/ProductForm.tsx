'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Category, ProductDetails, Subcategory } from '@/types';
import { adminApi } from '@/services/adminApi';
import { useAuth } from '@/context/AuthContext';
import { MultiImageUpload } from './MultiImageUpload';
import { StringListEditor } from './StringListEditor';
import { KeyValueEditor } from './KeyValueEditor';
import { Button } from '@/components/Button';

interface ProductFormProps {
  categories: Category[];
  subcategories: Subcategory[];
  initial?: Partial<ProductDetails>;
  defaultSubcategoryId?: string;
  onSubmit: (data: Omit<ProductDetails, 'id'>) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
}

interface DownloadFile {
  name: string;
  url: string;
}

export function ProductForm({
  categories,
  subcategories,
  initial,
  defaultSubcategoryId,
  onSubmit,
  onCancel,
  submitLabel = 'Save product',
}: ProductFormProps) {
  const [name, setName] = useState(initial?.name || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [longDescription, setLongDescription] = useState(initial?.longDescription || '');

  const initialCategoryId =
    initial?.categoryId ||
    subcategories.find((sub) => sub.id === defaultSubcategoryId)?.categoryId ||
    categories[0]?.id ||
    '';

  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [subcategoryId, setSubcategoryId] = useState(
    initial?.subcategoryId || defaultSubcategoryId || ''
  );
  const [images, setImages] = useState<string[]>(initial?.images || []);
  const [specifications, setSpecifications] = useState<Record<string, string>>(
    Object.fromEntries(
      Object.entries(initial?.specifications || {}).map(([k, v]) => [k, String(v)])
    )
  );
  const [features, setFeatures] = useState<string[]>(initial?.features || []);
  const [applications, setApplications] = useState<string[]>(initial?.applications || []);
  const [certifications, setCertifications] = useState<string[]>(
    initial?.certifications || []
  );
  const [downloadableFiles, setDownloadableFiles] = useState<DownloadFile[]>(
    initial?.downloadableFiles || []
  );

  const productId = initial?.id;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingFileIndex, setUploadingFileIndex] = useState<number | null>(null);
  const fileInputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const { getToken, email } = useAuth();

  useEffect(() => {
    if (email) {
      adminApi.setTokenGetter(getToken);
    }
  }, [email, getToken]);

  const filteredSubcategories = useMemo(
    () => subcategories.filter((sub) => sub.categoryId === categoryId),
    [subcategories, categoryId]
  );

  useEffect(() => {
    if (!filteredSubcategories.some((sub) => sub.id === subcategoryId)) {
      setSubcategoryId(filteredSubcategories[0]?.id || '');
    }
  }, [filteredSubcategories, subcategoryId]);

  const uploadDownloadableFile = async (
    index: number,
    files: FileList | null
  ) => {
    if (!files?.length || !email) return;
    const file = files[0];
    setUploadingFileIndex(index);
    try {
      const url = await adminApi.uploadImage(file, 'products', productId);
      setDownloadableFiles((prev) => {
        const next = [...prev];
        next[index] = {
          name: next[index]?.name || file.name,
          url,
        };
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'File upload failed');
    } finally {
      setUploadingFileIndex(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !subcategoryId) {
      setError('Name, description, category, and subcategory are required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const specs = Object.fromEntries(
        Object.entries(specifications).filter(([k]) => k.trim())
      );
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
        longDescription: longDescription.trim() || undefined,
        categoryId,
        subcategoryId,
        images: images.filter(Boolean),
        specifications: Object.keys(specs).length ? specs : undefined,
        features: features.filter(Boolean),
        applications: applications.filter(Boolean),
        certifications: certifications.filter(Boolean),
        downloadableFiles: downloadableFiles.filter((f) => f.name && f.url),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const addFile = () =>
    setDownloadableFiles([...downloadableFiles, { name: '', url: '' }]);

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl space-y-8 bg-white p-6 rounded-xl border border-gray-200"
    >
      {error && (
        <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg">{error}</div>
      )}

      <section className="space-y-4 text-black">
        <h2 className="text-lg font-semibold border-b pb-2">Basic info</h2>
        <div>
          <label className="block text-sm font-medium mb-1">Name *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Category *</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            required
          >
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Subcategory *</label>
          <select
            value={subcategoryId}
            onChange={(e) => setSubcategoryId(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            required
          >
            <option value="">Select subcategory</option>
            {filteredSubcategories.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>
          {!filteredSubcategories.length && (
            <p className="text-sm text-gray-500 mt-2">
              No subcategories available for this category.
            </p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Short description *</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Long description</label>
          <textarea
            value={longDescription}
            onChange={(e) => setLongDescription(e.target.value)}
            rows={5}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            placeholder="Detailed description shown on product page"
          />
        </div>
        <MultiImageUpload value={images} onChange={setImages} resourceId={productId} />
      </section>

      <section className="space-y-4 text-black">
        <h2 className="text-lg font-semibold text-black border-b pb-2">Details</h2>
        <KeyValueEditor
          label="Specifications"
          value={specifications}
          onChange={setSpecifications}
        />
        <StringListEditor label="Features" value={features} onChange={setFeatures} />
        <StringListEditor
          label="Applications"
          value={applications}
          onChange={setApplications}
        />
        <StringListEditor
          label="Certifications"
          value={certifications}
          onChange={setCertifications}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold border-b pb-2 text-black">Downloads</h2>
        {downloadableFiles.map((file, i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <input
                value={file.name}
                onChange={(e) => {
                  const next = [...downloadableFiles];
                  next[i] = { ...next[i], name: e.target.value };
                  setDownloadableFiles(next);
                }}
                placeholder="File name"
                className="w-1/3 px-3 py-2 text-sm border rounded-lg text-black"
              />
              <input
                value={file.url}
                onChange={(e) => {
                  const next = [...downloadableFiles];
                  next[i] = { ...next[i], url: e.target.value };
                  setDownloadableFiles(next);
                }}
                placeholder="PDF URL"
                className="flex-1 px-3 py-2 text-sm border rounded-lg text-black"
              />
              <button
                type="button"
                onClick={() => fileInputRefs.current[i]?.click()}
                className="text-sm text-orange-600 px-3 py-2 border border-orange-200 rounded-lg hover:bg-orange-50"
              >
                {uploadingFileIndex === i ? 'Uploading...' : 'Upload file'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setDownloadableFiles(downloadableFiles.filter((_, j) => j !== i))
                }
                className="text-sm text-red-600 px-2"
              >
                Remove
              </button>
            </div>
            <input
              ref={(el) => {
                fileInputRefs.current[i] = el;
              }}
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={(e) => uploadDownloadableFile(i, e.target.files)}
            />
          </div>
        ))}
        <button
          type="button"
          onClick={addFile}
          className="text-sm text-orange-600 font-medium"
        >
          + Add downloadable file
        </button>
      </section>

      <div className="flex gap-3 pt-4 border-t">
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
