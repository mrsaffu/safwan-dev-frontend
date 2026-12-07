import { apiGet } from './client';

export function getBlogs({ category, search } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'All Posts') params.set('category', category);
  if (search) params.set('search', search);
  const query = params.toString();
  return apiGet(`/blogs${query ? `?${query}` : ''}`);
}

export function getBlogBySlug(slug) {
  return apiGet(`/blogs/${encodeURIComponent(slug)}`);
}

export default { getBlogs, getBlogBySlug };
