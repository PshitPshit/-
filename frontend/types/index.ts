export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'author';
  bio?: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  author_id: number;
  author_name: string;
  category_id?: number;
  category_name?: string;
  preview_image_url?: string;
  publish_date?: string;
  status: 'draft' | 'published';
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  parent_id?: number;
  created_at: string;
  updated_at: string;
}

export interface Page {
  id: number;
  title: string;
  slug: string;
  content: string;
  meta_title?: string;
  meta_description?: string;
  created_at: string;
  updated_at: string;
}

export interface Media {
  id: number;
  file_path: string;
  file_name: string;
  mime_type: string;
  size: number;
  uploader_id: number;
  uploader_name: string;
  created_at: string;
}

export interface Menu {
  id: number;
  title: string;
  slug: string;
  type: 'page' | 'custom';
  target: string;
  position: 'header' | 'footer';
  order_index: number;
  created_at: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}