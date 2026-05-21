'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { useCategories } from '@/hooks';
import { CategoryCardSkeletons, CategoryCard, ErrorMessage, Button } from '@/components';

export default function CategoriesSection() {
  const router = useRouter();
  const { data: categories, isLoading, error } = useCategories();

  if (isLoading) {
    return (
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Product Categories
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explore our comprehensive range of high-quality industrial products
            </p>
          </div>
          <CategoryCardSkeletons count={3} />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Product Categories
            </h2>
          </div>
          <ErrorMessage
            title="Failed to Load Categories"
            message="We couldn't load the categories at this time. Please try again."
            onRetry={() => window.location.reload()}
          />
        </div>
      </section>
    );
  }

  if (!categories || categories.length === 0) {
    return (
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Product Categories
            </h2>
            <p className="text-gray-600 text-lg">No categories available at the moment</p>
          </div>
        </div>
      </section>
    );
  }

  // Show only first 3 categories on homepage
  const previewCategories = categories.slice(0, 3);

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Product Categories
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our comprehensive range of high-quality industrial products
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {previewCategories.map((category) => (
            <CategoryCard
              key={category.id}
              image={category.image}
              title={category.name}
              description={category.description}
              onClick={() => {
                router.push(`/category/${category.id}`);
              }}
            />
          ))}
        </div>

        <div className="text-center">
          <Link href="/categories">
            <Button className="gap-2">
              View All Categories
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
