'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useAdminCategories, useDeleteCategory } from '@/hooks/admin';
import { Button } from '@/components/Button';

export default function AdminCategoriesPage() {
  const { data: categories, isLoading } = useAdminCategories();
  const deleteCategory = useDeleteCategory();

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete category "${name}"? This only works if it has no products.`)) return;
    try {
      await deleteCategory.mutateAsync(id);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600 text-sm mt-1">Manage product categories and images</p>
        </div>
        <Link href="/admin/categories/new">
          <Button>
            <Plus size={18} />
            Add category
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="grid gap-4">
          {categories?.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200"
            >
              <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                {cat.image && (
                  <Image src={cat.image} alt="" fill className="object-cover" unoptimized />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-gray-900">{cat.name}</h2>
                <p className="text-sm text-gray-500 truncate">{cat.description}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Link
                  href={`/admin/categories/${cat.id}/edit`}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <Pencil size={18} />
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(cat.id, cat.name)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          {!categories?.length && (
            <p className="text-gray-500 text-center py-12">No categories yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
