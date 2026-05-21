'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useAdminSubcategories, useAdminCategories, useDeleteSubcategory } from '@/hooks/admin';
import { Button } from '@/components/Button';

export default function AdminSubcategoriesPage() {
  const { data: subcategories, isLoading } = useAdminSubcategories();
  const { data: categories } = useAdminCategories();
  const deleteSubcategory = useDeleteSubcategory();

  const categoryName = (id: string) =>
    categories?.find((c) => c.id === id)?.name || id;

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete subcategory "${name}"? This only works if it has no products.`)) return;
    await deleteSubcategory.mutateAsync(id);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Subcategories</h1>
          <p className="text-gray-600 text-sm mt-1">Manage subcategories under your main categories</p>
        </div>
        <Link href="/admin/subcategories/new">
          <Button>
            <Plus size={18} />
            Add subcategory
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="grid gap-4">
          {subcategories?.map((sub) => (
            <div
              key={sub.id}
              className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200"
            >
              <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                {sub.image && (
                  <Image src={sub.image} alt="" fill className="object-cover" unoptimized />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-gray-900">{sub.name}</h2>
                <p className="text-sm text-gray-500">{sub.description}</p>
                <p className="text-xs text-gray-400 mt-1">Category: {categoryName(sub.categoryId)}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Link
                  href={`/admin/subcategories/${sub.id}/edit`}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <Pencil size={18} />
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(sub.id, sub.name)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          {!subcategories?.length && (
            <p className="text-gray-500 text-center py-12">No subcategories yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
