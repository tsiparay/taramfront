import type { Article } from '../types/entities';

export type ListArticlesParams = {
  query?: string;
  categoryId?: number;
  featured?: boolean;
  status?: 'draft' | 'published';
  sort?: string[];
};

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL ?? 'http://localhost:3001/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!res.ok) {
    throw new Error(`API error ${res.status}`);
  }

  return (await res.json()) as T;
}

export const api = {
  listArticles: (params?: ListArticlesParams) => {
    const sp = new URLSearchParams();

    if (params?.query) sp.set('query', params.query);
    if (params?.categoryId !== undefined) sp.set('categoryId', String(params.categoryId));
    if (params?.featured !== undefined) sp.set('featured', String(params.featured));
    if (params?.status) sp.set('status', params.status);
    if (params?.sort?.length) sp.set('sort', params.sort.join(','));

    const q = sp.toString();
    return request<Article[]>(`/articles${q ? `?${q}` : ''}`);
  },

  getArticle: (id: number) => request<Article>(`/articles/${id}`),
};
