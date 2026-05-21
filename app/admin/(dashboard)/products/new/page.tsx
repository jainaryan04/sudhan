'use client';

import { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProductForm } from '@/components/admin/ProductForm';
import { useAdminCategories, useAdminSubcategories, useCreateProduct } from '@/hooks/admin';

function NewProductForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const subcategoryId = searchParams.get('subcategoryId') || undefined;
  const { data: categories, isLoading: categoriesLoading } = useAdminCategories();
  const { data: subcategories, isLoading: subcategoriesLoading } = useAdminSubcategories();
  const createProduct = useCreateProduct();

  const isLoading = categoriesLoading || subcategoriesLoading;

  if (isLoading) return <p className="text-gray-500">Loading...</p>;
  if (!categories?.length) {
    return (
      <p className="text-amber-700">
        Create a category first before adding products.{' '}
        <a href="/admin/categories/new" className="underline">
          Add category
        </a>
      </p>
    );
  }
  if (!subcategories?.length) {
    return (
      <p className="text-amber-700">
        Create a subcategory first before adding products.{' '}
        <a href="/admin/subcategories/new" className="underline">
          Add subcategory
        </a>
      </p>
    );
  }

  return (
    <ProductForm
      categories={categories}
      subcategories={subcategories}
      defaultSubcategoryId={subcategoryId}
      onSubmit={async (data) => {
        await createProduct.mutateAsync(data);
        router.push('/admin/products');
      }}
      onCancel={() => router.back()}
      submitLabel="Create product"
    />
  );
}

export default function NewProductPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-black mb-6">Add product</h1>
      <Suspense fallback={<p className="text-black">Loading...</p>}>
        <NewProductForm />
      </Suspense>
    </div>
  );
}
