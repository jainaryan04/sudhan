'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderOpen, Package, MessageSquare, LogOut } from 'lucide-react';
import { cn } from '@/utils';
import { useAuth } from '@/context/AuthContext';

const links = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/categories', label: 'Categories', icon: FolderOpen },
  { href: '/admin/subcategories', label: 'Subcategories', icon: FolderOpen },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/inquiries', label: 'Inquiries', icon: MessageSquare },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen flex flex-col shrink-0">
      <div className="p-6 border-b border-gray-800">
        <Link href="/admin" className="block">
          <span className="text-lg font-bold">Sudhan Admin</span>
          <span className="text-xs text-gray-400 block mt-1">Content management</span>
        </Link>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
                active
                  ? 'bg-orange-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-800 space-y-2">
        <Link
          href="/"
          className="block text-center text-sm text-gray-400 hover:text-white py-2"
        >
          View site
        </Link>
        <button
          type="button"
          onClick={() => logout()}
          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
        >
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
