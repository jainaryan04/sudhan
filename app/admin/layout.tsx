'use client';

import { AuthProvider } from '@/context/AuthContext';
import { AdminGuard } from '@/components/admin/AdminGuard';

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <AdminGuard>{children}</AdminGuard>
    </AuthProvider>
  );
}
