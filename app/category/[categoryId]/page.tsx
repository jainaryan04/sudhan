'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Search, ChevronLeft } from 'lucide-react';
import { useCategory, useCategoryProducts, useSubcategoryProducts } from '@/hooks';
import { ProductCardSkeletons, ProductCard, ErrorMessage, Breadcrumb } from '@/components';
import { cn } from '@/utils';
import ErrorBoundary from '@/components/ErrorBoundary';

export default function CategoryProductsPage() {
  return (
    <ErrorBoundary>
      <CategoryProductsContent />
    </ErrorBoundary>
  );
}

function CategoryProductsContent() {
  const params = useParams();
  const router = useRouter();
  const categoryId = params.categoryId as string;

  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const { data: category, isLoading: categoryLoading } = useCategory(categoryId);

  const categorySubcategories = category?.subcategories || [];
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string>(() =>
    categorySubcategories[0]?.id || ''
  );

  useEffect(() => {
    if (!selectedSubcategoryId && categorySubcategories.length > 0) {
      setSelectedSubcategoryId(categorySubcategories[0].id);
    }

    if (
      selectedSubcategoryId &&
      !categorySubcategories.some((sub) => sub.id === selectedSubcategoryId)
    ) {
      setSelectedSubcategoryId(categorySubcategories[0]?.id || '');
    }
  }, [categorySubcategories, selectedSubcategoryId]);

  const hasSubcategories = categorySubcategories.length > 0;

  const { data: subcategoryProducts, isLoading: subcategoryLoading, error: subcategoryError } = useSubcategoryProducts(
    selectedSubcategoryId,
    searchTerm,
    page,
    pageSize
  );

  const { data: categoryProducts, isLoading: categoryProductsLoading, error: categoryProductsError } = useCategoryProducts(
    categoryId,
    searchTerm,
    page,
    pageSize,
    !hasSubcategories
  );

  const productsData = hasSubcategories ? subcategoryProducts : categoryProducts;
  const isLoading = hasSubcategories ? subcategoryLoading : categoryProductsLoading;
  const error = hasSubcategories ? subcategoryError : categoryProductsError;

  const totalPages = productsData ? Math.ceil(productsData.total / pageSize) : 0;

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleFilter = (f: string) => {
    // Implement filter logic
    console.log('Filter:', f);
  };

  return (
    <div className="min-h-screen bg-white py-8 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Breadcrumb
            items={[
              { label: 'Categories', href: '/categories' },
              { label: category?.name || 'Products' },
            ]}
          />
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft size={24} className="text-gray-600" />
            </button>
            <h1 className="text-4xl font-bold text-gray-900 flex-1">
              {category?.name || 'Loading...'}
            </h1>
          </div>
          {category && <p className="text-gray-600">{category.description}</p>}
        </div>

        {/* Subcategories */}
        {categorySubcategories.length > 0 && (
          <div className="mb-8">
            <div className="flex flex-wrap gap-3">
              {categorySubcategories.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => {
                    setSelectedSubcategoryId(sub.id);
                    setPage(1);
                  }}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-medium transition',
                    selectedSubcategoryId === sub.id
                      ? 'bg-orange-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  )}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={
                selectedSubcategoryId
                  ? 'Search products in this subcategory...'
                  : 'Search products...'
              }
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 text-black focus:ring-orange-600 focus:border-transparent"
            />
          </div>
        </div>

        {/* Products Section */}
        {isLoading && <ProductCardSkeletons count={pageSize} />}

        {error && (
          <ErrorMessage
            title="Failed to Load Products"
            message="We couldn't load the products at this time. Please try again."
            onRetry={() => window.location.reload()}
          />
        )}

        {!isLoading && !error && productsData && productsData.items && (
          <>
            {productsData.items.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                  {productsData.items.map((product) => (
                    <ProductCard
                      key={product.id}
                      image={product.images[0] || 'https://via.placeholder.com/300'}
                      title={product.name}
                      description={product.description}
                      onClick={() => {
                        router.push(`/product/${product.id}`);
                      }}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 py-8">
                    <button
                      onClick={() => setPage(Math.max(1, page - 1))}
                      disabled={page === 1}
                      className={cn(
                        'px-4 py-2 rounded-lg border transition-colors',
                        page === 1
                          ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                          : 'border-orange-600 text-orange-600 hover:bg-orange-50'
                      )}
                    >
                      Previous
                    </button>

                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => setPage(i + 1)}
                        className={cn(
                          'px-3 py-2 rounded-lg transition-colors',
                          page === i + 1
                            ? 'bg-orange-600 text-white'
                            : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                        )}
                      >
                        {i + 1}
                      </button>
                    ))}

                    <button
                      onClick={() => setPage(Math.min(totalPages, page + 1))}
                      disabled={page === totalPages}
                      className={cn(
                        'px-4 py-2 rounded-lg border transition-colors',
                        page === totalPages
                          ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                          : 'border-orange-600 text-orange-600 hover:bg-orange-50'
                      )}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  No products found matching your search
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
