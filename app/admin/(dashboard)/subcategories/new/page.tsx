'use client';

import { useRouter } from 'next/navigation';
import { SubcategoryForm } from '@/components/admin/SubcategoryForm';
import { useAdminCategories, useCreateSubcategory } from '@/hooks/admin';

export default function NewSubcategoryPage() {
  const router = useRouter();
  const { data: categories, isLoading } = useAdminCategories();
  const createSubcategory = useCreateSubcategory();

  if (isLoading) return <p className="text-gray-500">Loading...</p>;
  if (!categories?.length) {
    return (
      <p className="text-amber-700">
        Create a category first before adding a subcategory.{' '}
        <a href="/admin/categories/new" className="underline">
          Add category
        </a>
      </p>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Add subcategory</h1>
      <SubcategoryForm
        categories={categories}
        onSubmit={async (data) => {
          await createSubcategory.mutateAsync(data);
          router.push('/admin/subcategories');
        }}
        onCancel={() => router.back()}
        submitLabel="Create subcategory"
      />
    </div>
  );
}
