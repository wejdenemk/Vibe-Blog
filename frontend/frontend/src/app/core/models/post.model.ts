// ===== Cours 2 - TypeScript : interfaces =====

export interface Post {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  author_id: number;
  author: string;
  published: number;
  created_at: string;
  updated_at: string;
}

export interface PostFormData {
  title: string;
  content: string;
  excerpt?: string;
  published?: boolean;
}
