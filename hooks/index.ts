import { useQuery, useMutation, UseQueryResult, UseMutationResult } from '@tanstack/react-query';
import { apiService } from '@/services/api';
import { Category, Product, ProductDetails, ContactFormData, PaginatedResponse } from '@/types';

// Category Hooks
export const useCategories = (): UseQueryResult<Category[]> => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => apiService.getCategories(),
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
  });
};

export const useCategory = (id: string): UseQueryResult<Category> => {
  return useQuery({
    queryKey: ['category', id],
    queryFn: () => apiService.getCategory(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });
};

// Product Hooks
export const useProducts = (
  categoryId?: string,
  search?: string,
  page: number = 1,
  limit: number = 12
): UseQueryResult<PaginatedResponse<Product>> => {
  return useQuery({
    queryKey: ['products', categoryId, search, page, limit],
    queryFn: () => apiService.getCategoryProducts(categoryId || '', search, page, limit),
    enabled: !!categoryId,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });
};

export const useCategoryProducts = (
  categoryId: string,
  search?: string,
  page: number = 1,
  limit: number = 12,
  enabled: boolean = true
): UseQueryResult<PaginatedResponse<Product>> => {
  return useQuery({
    queryKey: ['categoryProducts', categoryId, search, page, limit],
    queryFn: () => apiService.getCategoryProducts(categoryId, search, page, limit),
    enabled: !!categoryId && enabled,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });
};

export const useSubcategoryProducts = (
  subcategoryId: string,
  search?: string,
  page: number = 1,
  limit: number = 12
): UseQueryResult<PaginatedResponse<Product>> => {
  return useQuery({
    queryKey: ['subcategoryProducts', subcategoryId, search, page, limit],
    queryFn: () => apiService.getSubcategoryProducts(subcategoryId, search, page, limit),
    enabled: !!subcategoryId,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });
};

export const useProduct = (id: string): UseQueryResult<ProductDetails> => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => apiService.getProduct(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });
};

export const useRelatedProducts = (productId: string, limit: number = 4): UseQueryResult<Product[]> => {
  return useQuery({
    queryKey: ['relatedProducts', productId, limit],
    queryFn: () => apiService.getRelatedProducts(productId, limit),
    enabled: !!productId,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });
};

// Contact Hooks
export const useSubmitContact = (): UseMutationResult<
  { success: boolean; message: string },
  Error,
  ContactFormData
> => {
  return useMutation({
    mutationFn: (data) => apiService.submitContactForm(data),
  });
};

export const useSubmitEnquiry = (
  productId: string
): UseMutationResult<
  { success: boolean; message: string },
  Error,
  Omit<ContactFormData, 'productInterest'>
> => {
  return useMutation({
    mutationFn: (data) => apiService.submitEnquiry(productId, data),
  });
};
