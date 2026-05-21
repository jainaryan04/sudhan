import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryResult,
  UseMutationResult,
} from '@tanstack/react-query';
import { adminApi } from '@/services/adminApi';
import { Category, Product, ProductDetails, Subcategory } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { useEffect } from 'react';

export function useAdminApiSetup() {
  const { getToken, email } = useAuth();

  useEffect(() => {
    if (email) adminApi.setTokenGetter(getToken);
  }, [email, getToken]);
}

export const useAdminCategories = (): UseQueryResult<Category[]> => {
  useAdminApiSetup();
  const { email } = useAuth();
  return useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: () => adminApi.getCategories(),
    enabled: !!email,
  });
};

export const useAdminCategory = (id: string): UseQueryResult<Category> => {
  useAdminApiSetup();
  const { email } = useAuth();
  return useQuery({
    queryKey: ['admin', 'category', id],
    queryFn: () => adminApi.getCategory(id),
    enabled: !!email && !!id,
  });
};

export const useAdminSubcategories = (): UseQueryResult<Subcategory[]> => {
  useAdminApiSetup();
  const { email } = useAuth();
  return useQuery({
    queryKey: ['admin', 'subcategories'],
    queryFn: () => adminApi.getSubcategories(),
    enabled: !!email,
  });
};

export const useAdminSubcategory = (id: string): UseQueryResult<Subcategory> => {
  useAdminApiSetup();
  const { email } = useAuth();
  return useQuery({
    queryKey: ['admin', 'subcategory', id],
    queryFn: () => adminApi.getSubcategory(id),
    enabled: !!email && !!id,
  });
};

export const useAdminProducts = (
  categoryId?: string,
  subcategoryId?: string
): UseQueryResult<Product[]> => {
  useAdminApiSetup();
  const { email } = useAuth();
  return useQuery({
    queryKey: ['admin', 'products', categoryId, subcategoryId],
    queryFn: () => adminApi.getProducts(categoryId, subcategoryId),
    enabled: !!email,
  });
};

export const useAdminProduct = (id: string): UseQueryResult<ProductDetails> => {
  useAdminApiSetup();
  const { email } = useAuth();
  return useQuery({
    queryKey: ['admin', 'product', id],
    queryFn: () => adminApi.getProduct(id),
    enabled: !!email && !!id,
  });
};

export function useCreateCategory(): UseMutationResult<
  Category,
  Error,
  Omit<Category, 'id'>
> {
  const qc = useQueryClient();
  useAdminApiSetup();
  return useMutation({
    mutationFn: (data) => adminApi.createCategory(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'categories'] }),
  });
}

export function useUpdateCategory(): UseMutationResult<
  Category,
  Error,
  { id: string; data: Partial<Omit<Category, 'id'>> }
> {
  const qc = useQueryClient();
  useAdminApiSetup();
  return useMutation({
    mutationFn: ({ id, data }) => adminApi.updateCategory(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'categories'] });
      qc.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}

export function useDeleteCategory(): UseMutationResult<void, Error, string> {
  const qc = useQueryClient();
  useAdminApiSetup();
  return useMutation({
    mutationFn: (id) => adminApi.deleteCategory(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'categories'] }),
  });
}

export function useCreateSubcategory(): UseMutationResult<
  Subcategory,
  Error,
  Omit<Subcategory, 'id'>
> {
  const qc = useQueryClient();
  useAdminApiSetup();
  return useMutation({
    mutationFn: (data) => adminApi.createSubcategory(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'subcategories'] }),
  });
}

export function useUpdateSubcategory(): UseMutationResult<
  Subcategory,
  Error,
  { id: string; data: Partial<Omit<Subcategory, 'id'>> }
> {
  const qc = useQueryClient();
  useAdminApiSetup();
  return useMutation({
    mutationFn: ({ id, data }) => adminApi.updateSubcategory(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'subcategories'] });
    },
  });
}

export function useDeleteSubcategory(): UseMutationResult<void, Error, string> {
  const qc = useQueryClient();
  useAdminApiSetup();
  return useMutation({
    mutationFn: (id) => adminApi.deleteSubcategory(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'subcategories'] }),
  });
}

export function useCreateProduct(): UseMutationResult<
  ProductDetails,
  Error,
  Omit<ProductDetails, 'id'>
> {
  const qc = useQueryClient();
  useAdminApiSetup();
  return useMutation({
    mutationFn: (data) => adminApi.createProduct(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'products'] }),
  });
}

export function useUpdateProduct(): UseMutationResult<
  ProductDetails,
  Error,
  { id: string; data: Partial<Omit<ProductDetails, 'id'>> }
> {
  const qc = useQueryClient();
  useAdminApiSetup();
  return useMutation({
    mutationFn: ({ id, data }) => adminApi.updateProduct(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'products'] });
      qc.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useDeleteProduct(): UseMutationResult<void, Error, string> {
  const qc = useQueryClient();
  useAdminApiSetup();
  return useMutation({
    mutationFn: (id) => adminApi.deleteProduct(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'products'] }),
  });
}
