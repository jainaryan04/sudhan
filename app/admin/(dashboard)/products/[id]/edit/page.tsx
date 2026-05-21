'use client';

import { useParams, useRouter } from 'next/navigation';
import { ProductForm } from '@/components/admin/ProductForm';
import { useAdminCategories, useAdminProduct, useAdminSubcategories, useUpdateProduct } from '@/hooks/admin';

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: product, isLoading: productLoading } = useAdminProduct(id);
  const { data: categories, isLoading: categoriesLoading } = useAdminCategories();
  const { data: subcategories, isLoading: subsLoading } = useAdminSubcategories();
  const updateProduct = useUpdateProduct();

  if (productLoading || categoriesLoading || subsLoading) return <p className="text-gray-500">Loading...</p>;
  if (!product || !categories || !subcategories) return <p className="text-red-600">Product not found</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit product</h1>
      <ProductForm
        categories={categories}
        subcategories={subcategories}
        initial={product}
        onSubmit={async (data) => {
          await updateProduct.mutateAsync({ id, data });
          router.push('/admin/products');
        }}
        onCancel={() => router.back()}
        submitLabel="Update product"
      />
    </div>
  );
}
