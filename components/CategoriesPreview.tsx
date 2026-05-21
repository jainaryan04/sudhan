'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCategories } from '@/hooks';
import { CategoryCardSkeletons, CategoryCard, ErrorMessage } from '@/components';

export default function CategoriesPreview() {
  const router = useRouter();
  const { data: categories, isLoading, error } = useCategories();

  if (isLoading) {
    return <CategoryCardSkeletons count={3} />;
  }

  if (error) {
    return (
      <ErrorMessage
        title="Failed to Load Categories"
        message="We couldn't load the categories. Please try again later."
      />
    );
  }

  if (!categories || categories.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">No categories available at the moment</p>
      </div>
    );
  }

  // Show only first 3 categories on homepage
  const previewCategories = categories.slice(0, 3);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
  );
}
