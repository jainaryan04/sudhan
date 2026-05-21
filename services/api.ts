import axios, { AxiosInstance } from 'axios';
import { Category, Product, ProductDetails, ContactFormData, PaginatedResponse } from '@/types';

class ApiService {
  private api: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    
    this.api = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // Category endpoints
  async getCategories(): Promise<Category[]> {
    try {
      const response = await this.api.get<Category[]>('/categories');
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  }

  async getCategory(id: string): Promise<Category> {
    try {
      const response = await this.api.get<Category>(`/categories/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching category ${id}:`, error);
      throw error;
    }
  }

  // Product endpoints
  async getProducts(
    categoryId?: string,
    search?: string,
    page: number = 1,
    limit: number = 12
  ): Promise<PaginatedResponse<Product>> {
    try {
      const params = new URLSearchParams();
      if (categoryId) params.append('categoryId', categoryId);
      if (search) params.append('search', search);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const response = await this.api.get<PaginatedResponse<Product>>(
        `/products?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  async getCategoryProducts(
    categoryId: string,
    search?: string,
    page: number = 1,
    limit: number = 12
  ): Promise<PaginatedResponse<Product>> {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const response = await this.api.get<PaginatedResponse<Product>>(
        `/categories/${categoryId}/products?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching products for category ${categoryId}:`, error);
      throw error;
    }
  }

  async getSubcategoryProducts(
    subcategoryId: string,
    search?: string,
    page: number = 1,
    limit: number = 12
  ): Promise<PaginatedResponse<Product>> {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      params.append('page', page.toString());
      params.append('limit', limit.toString());

      const response = await this.api.get<PaginatedResponse<Product>>(
        `/subcategories/${subcategoryId}/products?${params.toString()}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching products for subcategory ${subcategoryId}:`, error);
      throw error;
    }
  }

  async getProduct(id: string): Promise<ProductDetails> {
    try {
      const response = await this.api.get<ProductDetails>(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  }

  async getRelatedProducts(productId: string, limit: number = 4): Promise<Product[]> {
    try {
      const response = await this.api.get<Product[]>(
        `/products/${productId}/related?limit=${limit}`
      );
      return response.data;
    } catch (error) {
      console.error(`Error fetching related products for ${productId}:`, error);
      throw error;
    }
  }

  // Contact endpoints
  async submitContactForm(data: ContactFormData): Promise<{ success: boolean; message: string }> {
    try {
      const response = await this.api.post('/contact', data);
      return response.data;
    } catch (error) {
      console.error('Error submitting contact form:', error);
      throw error;
    }
  }

  // Enquiry endpoint
  async submitEnquiry(productId: string, data: Omit<ContactFormData, 'productInterest'>): Promise<{ success: boolean; message: string }> {
    try {
      const response = await this.api.post(`/products/${productId}/enquiry`, data);
      return response.data;
    } catch (error) {
      console.error('Error submitting enquiry:', error);
      throw error;
    }
  }
}

export const apiService = new ApiService();
