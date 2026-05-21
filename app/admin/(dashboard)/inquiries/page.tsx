'use client';

import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/services/adminApi';
import { useAuth } from '@/context/AuthContext';
import { useEffect } from 'react';

export default function AdminInquiriesPage() {
  const { getToken, email } = useAuth();

  useEffect(() => {
    if (email) adminApi.setTokenGetter(getToken);
  }, [email, getToken]);

  const { data: contacts, isLoading: contactsLoading } = useQuery({
    queryKey: ['admin', 'contacts'],
    queryFn: () => adminApi.getContacts(),
    enabled: !!email,
  });

  const { data: enquiries, isLoading: enquiriesLoading } = useQuery({
    queryKey: ['admin', 'enquiries'],
    queryFn: () => adminApi.getEnquiries(),
    enabled: !!email,
  });

  const formatDate = (val: unknown) => {
    if (!val) return '—';
    if (typeof val === 'object' && val !== null && '_seconds' in val) {
      return new Date((val as { _seconds: number })._seconds * 1000).toLocaleString();
    }
    return new Date(String(val)).toLocaleString();
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Inquiries</h1>
        <p className="text-gray-600 text-sm">Contact form submissions and product enquiries</p>
      </div>

      <section>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact messages</h2>
        {contactsLoading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <div className="space-y-3">
            {(contacts as Record<string, unknown>[])?.map((c) => (
              <div key={String(c.id)} className="p-4 bg-white rounded-xl border border-gray-200">
                <div className="flex justify-between text-sm text-gray-500 mb-2">
                  <span>{String(c.name)} — {String(c.email)}</span>
                  <span>{formatDate(c.createdAt)}</span>
                </div>
                <p className="text-gray-900 font-medium">{String(c.phone)}</p>
                {c.company ? (
                  <p className="text-sm text-gray-600">{String(c.company)}</p>
                ) : null}
                <p className="mt-2 text-gray-700">{String(c.message)}</p>
              </div>
            ))}
            {!contacts?.length && <p className="text-gray-500">No contact messages yet.</p>}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Product enquiries</h2>
        {enquiriesLoading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <div className="space-y-3">
            {(enquiries as Record<string, unknown>[])?.map((e) => (
              <div key={String(e.id)} className="p-4 bg-white rounded-xl border border-gray-200">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-orange-700">
                    {String(e.productName || e.productId)}
                  </span>
                  <span className="text-gray-500">{formatDate(e.createdAt)}</span>
                </div>
                <p className="text-sm text-gray-600">
                  {String(e.name)} — {String(e.email)} — {String(e.phone)}
                </p>
                <p className="mt-2 text-gray-700">{String(e.message)}</p>
              </div>
            ))}
            {!enquiries?.length && <p className="text-gray-500">No product enquiries yet.</p>}
          </div>
        )}
      </section>
    </div>
  );
}
