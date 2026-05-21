'use client';

import { useRouter } from 'next/navigation';
import { CategoryForm } from '@/components/admin/CategoryForm';
import { useCreateCategory } from '@/hooks/admin';

export default function NewCategoryPage() {
  const router = useRouter();
  const createCategory = useCreateCategory();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Add category</h1>
      <CategoryForm
        onSubmit={async (data) => {
          await createCategory.mutateAsync(data);
          router.push('/admin/categories');
        }}
        onCancel={() => router.back()}
        submitLabel="Create category"
      />
    </div>
  );
}
