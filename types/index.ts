/**
 * Global Type Definitions for Sudhan Polymers
 */

// Category Types
export interface Subcategory {
  id: string;
  name: string;
  description: string;
  image: string;
  icon?: string;
  categoryId: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  icon?: string;
  subcategories?: Subcategory[];
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  images: string[];
  categoryId: string;
  subcategoryId: string;
  specifications?: Record<string, string | number>;
  features?: string[];
  applications?: string[];
  relatedProducts?: string[]; // Array of product IDs
}

export interface ProductDetails extends Product {
  longDescription?: string;
  certifications?: string[];
  downloadableFiles?: {
    name: string;
    url: string;
  }[];
}

// Contact Types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
  productInterest?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

// Filter Types
export interface ProductFilter {
  categoryId?: string;
  search?: string;
  pageNumber?: number;
  pageSize?: number;
}
