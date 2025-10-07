import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// ===== PRODUITS =====
export const getProducts = (params = {}) => api.get('/products/', { params });
export const getProduct = (slug) => api.get(`/products/${slug}/`);
export const getFeaturedProducts = () => api.get('/products/', { params: { featured: true } });

// ===== CATÉGORIES =====
export const getCategories = () => api.get('/categories/');

// ===== COMMANDES =====
export const createOrder = (orderData) => api.post('/orders/create/', orderData);

// ===== CMS =====
export const getSiteSettings = () => api.get('/settings/');
export const getHomepageContent = () => api.get('/homepage/');
export const getPage = (slug) => api.get(`/pages/${slug}/`);

export default api;