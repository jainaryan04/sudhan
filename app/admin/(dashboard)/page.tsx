'use client';

import Link from 'next/link';
import { FolderOpen, Package, MessageSquare, Plus } from 'lucide-react';
import { useAdminCategories, useAdminProducts, useAdminSubcategories } from '@/hooks/admin';

export default function AdminDashboardPage() {
  const { data: categories } = useAdminCategories();
  const { data: subcategories } = useAdminSubcategories();
  const { data: products } = useAdminProducts();

  const cards = [
    {
      title: 'Categories',
      count: categories?.length ?? '—',
      href: '/admin/categories',
      icon: FolderOpen,
      action: { label: 'Add category', href: '/admin/categories/new' },
    },
    {
      title: 'Subcategories',
      count: subcategories?.length ?? '—',
      href: '/admin/subcategories',
      icon: FolderOpen,
      action: { label: 'Add subcategory', href: '/admin/subcategories/new' },
    },
    {
      title: 'Products',
      count: products?.length ?? '—',
      href: '/admin/products',
      icon: Package,
      action: { label: 'Add product', href: '/admin/products/new' },
    },
    {
      title: 'Inquiries',
      count: 'View',
      href: '/admin/inquiries',
      icon: MessageSquare,
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
      <p className="text-gray-600 mb-8">Manage categories, products, and customer inquiries.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map(({ title, count, href, icon: Icon, action }) => (
          <Link
            key={title}
            href={href}
            className="block p-6 bg-white rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500">{title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{count}</p>
              </div>
              <Icon className="text-orange-600" size={28} />
            </div>
            {action && (
              <span className="mt-4 inline-flex items-center gap-1 text-sm text-orange-600 font-medium">
                <Plus size={14} />
                {action.label}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
