import api from './axios';

export const postsAPI = {
  getAll: (params = {}) => api.get('/posts', { params }),
  getMine: (params = {}) => api.get('/posts/mine', { params }),
  getById: (id) => api.get(`/posts/${id}`),
  create: (payload) => api.post('/posts', payload),
  update: (id, payload) => api.put(`/posts/${id}`, payload),
  delete: (id) => api.delete(`/posts/${id}`),
};
