'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useAdminProducts, useAdminCategories, useAdminSubcategories, useDeleteProduct } from '@/hooks/admin';
import { Button } from '@/components/Button';

export default function AdminProductsPage() {
  const { data: products, isLoading } = useAdminProducts();
  const { data: categories } = useAdminCategories();
  const { data: subcategories } = useAdminSubcategories();
  const deleteProduct = useDeleteProduct();

  const categoryName = (id: string) =>
    categories?.find((c) => c.id === id)?.name || id;
  const subcategoryName = (id: string) =>
    subcategories?.find((sub) => sub.id === id)?.name || id;

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete product "${name}"?`)) return;
    await deleteProduct.mutateAsync(id);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600 text-sm mt-1">Full product details as shown on the product page</p>
        </div>
        <Link href="/admin/products/new">
          <Button>
            <Plus size={18} />
            Add product
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <div className="grid gap-4">
          {products?.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200"
            >
              <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                {product.images[0] && (
                  <Image
                    src={product.images[0]}
                    alt=""
                    fill
                    className="object-cover"
                    unoptimized
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-gray-900">{product.name}</h2>
                <p className="text-sm text-gray-500">
                  {product.subcategoryId
                    ? subcategoryName(product.subcategoryId)
                    : categoryName(product.categoryId)}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Link
                  href={`/admin/products/${product.id}/edit`}
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <Pencil size={18} />
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(product.id, product.name)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          {!products?.length && (
            <p className="text-gray-500 text-center py-12">No products yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
