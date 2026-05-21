'use client';

import { useParams, useRouter } from 'next/navigation';
import { SubcategoryForm } from '@/components/admin/SubcategoryForm';
import { useAdminCategories, useAdminSubcategory, useUpdateSubcategory } from '@/hooks/admin';

export default function EditSubcategoryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: subcategory, isLoading: subLoading } = useAdminSubcategory(id);
  const { data: categories, isLoading: catLoading } = useAdminCategories();
  const updateSubcategory = useUpdateSubcategory();

  if (subLoading || catLoading) return <p className="text-gray-500">Loading...</p>;
  if (!subcategory || !categories) return <p className="text-red-600">Subcategory not found</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit subcategory</h1>
      <SubcategoryForm
        categories={categories}
        initial={subcategory}
        onSubmit={async (data) => {
          await updateSubcategory.mutateAsync({ id, data });
          router.push('/admin/subcategories');
        }}
        onCancel={() => router.back()}
        submitLabel="Update subcategory"
      />
    </div>
  );
}
