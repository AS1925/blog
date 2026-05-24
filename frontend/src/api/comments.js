import api from './axios';

export const commentsAPI = {
  create: (postId, payload) => api.post(`/posts/${postId}/comments`, payload),
  delete: (postId, commentId) => api.delete(`/posts/${postId}/comments/${commentId}`),
};
