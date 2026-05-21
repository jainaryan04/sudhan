'use client';

import { useParams, useRouter } from 'next/navigation';
import { CategoryForm } from '@/components/admin/CategoryForm';
import { useAdminCategory, useUpdateCategory } from '@/hooks/admin';

export default function EditCategoryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: category, isLoading } = useAdminCategory(id);
  const updateCategory = useUpdateCategory();

  if (isLoading) return <p className="text-gray-500">Loading...</p>;
  if (!category) return <p className="text-red-600">Category not found</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit category</h1>
      <CategoryForm
        initial={category}
        onSubmit={async (data) => {
          await updateCategory.mutateAsync({ id, data });
          router.push('/admin/categories');
        }}
        onCancel={() => router.back()}
        submitLabel="Update category"
      />
    </div>
  );
}
