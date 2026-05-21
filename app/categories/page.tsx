'use client';

import { useCategories } from '@/hooks';
import { CategoryCardSkeletons, CategoryCard, ErrorMessage } from '@/components';
import ErrorBoundary from '@/components/ErrorBoundary';

export default function CategoriesPage() {
  return (
    <ErrorBoundary>
      <CategoriesContent />
    </ErrorBoundary>
  );
}

function CategoriesContent() {
  const { data: categories, isLoading, error } = useCategories();

  return (
    <div className="min-h-screen bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Product Categories
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Explore our comprehensive range of industrial products organized by category
          </p>
        </div>

        {/* Loading State */}
        {isLoading && <CategoryCardSkeletons count={6} />}

        {/* Error State */}
        {error && (
          <ErrorMessage
            title="Failed to Load Categories"
            message="We couldn't load the categories at this time. Please try again."
            onRetry={() => window.location.reload()}
          />
        )}

        {/* Categories Grid */}
        {!isLoading && !error && categories && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                image={category.image}
                title={category.name}
                description={category.description}
                onClick={() => {
                  window.location.href = `/category/${category.id}`;
                }}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && categories && categories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No categories available at the moment</p>
          </div>
        )}
      </div>
    </div>
  );
}
