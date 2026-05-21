import axios, { AxiosInstance } from 'axios';
import { Category, Product, ProductDetails, Subcategory } from '@/types';

class AdminApiService {
  private api: AxiosInstance;
  private tokenGetter:
    | ((forceRefresh?: boolean) => Promise<string | null>)
    | null = null;
  private tokenCache: { token: string; expiresAt: number } | null = null;

  constructor() {
    const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    this.api = axios.create({ baseURL });
  }

  setTokenGetter(getter: (forceRefresh?: boolean) => Promise<string | null>) {
    this.tokenGetter = getter;
  }

  private async getToken(forceRefresh = false) {
    if (!this.tokenGetter) throw new Error('Not authenticated');

    const now = Date.now();
    if (!forceRefresh && this.tokenCache && this.tokenCache.expiresAt > now) {
      return this.tokenCache.token;
    }

    const token = await this.tokenGetter(forceRefresh);
    if (!token) throw new Error('Not authenticated');

    this.tokenCache = {
      token,
      expiresAt: now + 1000 * 60 * 60,
    };

    return token;
  }

  /** Check Google email exists as document ID in admins collection. */
  async login(email: string): Promise<{ admin: { email: string } }> {
    const response = await this.api.post<{
      success: boolean;
      admin: { email: string };
      message?: string;
    }>('/admin/login', { email: email.trim().toLowerCase() });

    if (!response.data.success || !response.data.admin) {
      throw new Error(response.data.message || 'Login failed');
    }

    return { admin: response.data.admin };
  }

  private async authHeaders() {
    const token = await this.getToken(true);
    return { Authorization: `Bearer ${token}` };
  }

  async uploadImage(
    file: File,
    folder: 'categories' | 'products',
    resourceId?: string
  ): Promise<string> {
    const headers = await this.authHeaders();
    const form = new FormData();
    form.append('file', file);
    form.append('folder', folder);
    if (resourceId) {
      form.append('resourceId', resourceId);
    }
    const response = await this.api.post<{ url: string }>('/admin/upload', form, {
      headers: { ...headers, 'Content-Type': 'multipart/form-data' },
    });
    return response.data.url;
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    const headers = await this.authHeaders();
    const res = await this.api.get<Category[]>('/admin/categories', { headers });
    return res.data;
  }

  async getCategory(id: string): Promise<Category> {
    const headers = await this.authHeaders();
    const res = await this.api.get<Category>(`/admin/categories/${id}`, { headers });
    return res.data;
  }

  async createCategory(data: Omit<Category, 'id'>): Promise<Category> {
    const headers = await this.authHeaders();
    const res = await this.api.post<Category>('/admin/categories', data, { headers });
    return res.data;
  }

  async updateCategory(id: string, data: Partial<Omit<Category, 'id'>>): Promise<Category> {
    const headers = await this.authHeaders();
    const res = await this.api.put<Category>(`/admin/categories/${id}`, data, { headers });
    return res.data;
  }

  async deleteCategory(id: string): Promise<void> {
    const headers = await this.authHeaders();
    await this.api.delete(`/admin/categories/${id}`, { headers });
  }

  // Subcategories
  async getSubcategories(): Promise<Subcategory[]> {
    const headers = await this.authHeaders();
    const res = await this.api.get<Subcategory[]>('/admin/subcategories', { headers });
    return res.data;
  }

  async getSubcategory(id: string): Promise<Subcategory> {
    const headers = await this.authHeaders();
    const res = await this.api.get<Subcategory>(`/admin/subcategories/${id}`, { headers });
    return res.data;
  }

  async createSubcategory(data: Omit<Subcategory, 'id'>): Promise<Subcategory> {
    const headers = await this.authHeaders();
    const res = await this.api.post<Subcategory>('/admin/subcategories', data, { headers });
    return res.data;
  }

  async updateSubcategory(
    id: string,
    data: Partial<Omit<Subcategory, 'id'>>
  ): Promise<Subcategory> {
    const headers = await this.authHeaders();
    const res = await this.api.put<Subcategory>(`/admin/subcategories/${id}`, data, {
      headers,
    });
    return res.data;
  }

  async deleteSubcategory(id: string): Promise<void> {
    const headers = await this.authHeaders();
    await this.api.delete(`/admin/subcategories/${id}`, { headers });
  }

  // Products
  async getProducts(categoryId?: string, subcategoryId?: string): Promise<Product[]> {
    const headers = await this.authHeaders();
    const params: Record<string, string> = {};
    if (categoryId) params.categoryId = categoryId;
    if (subcategoryId) params.subcategoryId = subcategoryId;
    const res = await this.api.get<Product[]>('/admin/products', { headers, params });
    return res.data;
  }

  async getProduct(id: string): Promise<ProductDetails> {
    const headers = await this.authHeaders();
    const res = await this.api.get<ProductDetails>(`/admin/products/${id}`, { headers });
    return res.data;
  }

  async createProduct(data: Omit<ProductDetails, 'id'>): Promise<ProductDetails> {
    const headers = await this.authHeaders();
    const res = await this.api.post<ProductDetails>('/admin/products', data, { headers });
    return res.data;
  }

  async updateProduct(
    id: string,
    data: Partial<Omit<ProductDetails, 'id'>>
  ): Promise<ProductDetails> {
    const headers = await this.authHeaders();
    const res = await this.api.put<ProductDetails>(`/admin/products/${id}`, data, {
      headers,
    });
    return res.data;
  }

  async deleteProduct(id: string): Promise<void> {
    const headers = await this.authHeaders();
    await this.api.delete(`/admin/products/${id}`, { headers });
  }

  // Inquiries
  async getContacts() {
    const headers = await this.authHeaders();
    const res = await this.api.get('/admin/contacts', { headers });
    return res.data;
  }

  async getEnquiries() {
    const headers = await this.authHeaders();
    const res = await this.api.get('/admin/enquiries', { headers });
    return res.data;
  }
}

export const adminApi = new AdminApiService();
