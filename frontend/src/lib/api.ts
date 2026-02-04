import axios from 'axios';

// Configuration de l'URL de base depuis les variables d'environnement
const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

// Instance Axios configurée pour Laravel Sanctum
export const api = axios.create({
  baseURL: API_URL,
  withCredentials: false, // Pas de cookies pour l'authentification par token
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Intercepteur pour ajouter le token à chaque requête
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs de réponse
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si erreur 401 (non authentifié), nettoyer le token
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      // Rediriger vers la page de connexion si nécessaire
      if (window.location.pathname !== '/auth') {
        window.location.href = '/auth';
      }
    }
    return Promise.reject(error);
  }
);

// Types pour les réponses paginées Laravel
export interface LaravelPaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

// Services API

// Auth
export const authService = {
  login: async (email: string, password: string) => {
    const response = await api.post('/api/login', { email, password });
    return response.data;
  },
  
  register: async (name: string, email: string, password: string, password_confirmation: string) => {
    const response = await api.post('/api/register', { 
      name, 
      email, 
      password, 
      password_confirmation 
    });
    return response.data;
  },
  
  logout: async () => {
    const response = await api.post('/api/logout');
    return response.data;
  },
  
  me: async () => {
    const response = await api.get('/api/user');
    return response.data;
  },
};

// Visitor (routes publiques)
export const visitorService = {
  getShops: async (page = 1) => {
    const response = await api.get<LaravelPaginatedResponse<any>>(`/api/visitor/shops?page=${page}`);
    return response.data;
  },
  
  getShop: async (shopId: string) => {
    const response = await api.get(`/api/visitor/shops/${shopId}`);
    return response.data;
  },
  
  getProducts: async (page = 1) => {
    const response = await api.get<LaravelPaginatedResponse<any>>(`/api/visitor/products?page=${page}`);
    return response.data;
  },
  
  getProduct: async (productId: string) => {
    const response = await api.get(`/api/visitor/products/${productId}`);
    return response.data;
  },
};

// Client (routes authentifiées)
export const clientService = {
  // Panier
  getCart: async () => {
    const response = await api.get('/api/client/cart');
    return response.data;
  },
  
  addToCart: async (product_id: string, quantity: number, selected_size?: string, selected_color?: string) => {
    const response = await api.post('/api/client/cart/items', {
      product_id,
      quantity,
      selected_size,
      selected_color,
    });
    return response.data;
  },
  
  updateCartItem: async (itemId: string, quantity: number) => {
    const response = await api.patch(`/api/client/cart/items/${itemId}`, { quantity });
    return response.data;
  },
  
  removeCartItem: async (itemId: string) => {
    const response = await api.delete(`/api/client/cart/items/${itemId}`);
    return response.data;
  },
  
  clearCart: async () => {
    const response = await api.delete('/api/client/cart/clear');
    return response.data;
  },
  
  // Favoris
  toggleFavorite: async (productId: string) => {
    const response = await api.post(`/api/client/favorites/${productId}`);
    return response.data;
  },
  
  getFavorites: async () => {
    const response = await api.get('/api/client/favorites');
    return response.data;
  },
  
  // Commandes
  getOrders: async () => {
    const response = await api.get('/api/client/orders');
    return response.data;
  },
  
  getOrder: async (orderId: string) => {
    const response = await api.get(`/api/client/orders/${orderId}`);
    return response.data;
  },
  
  cancelOrder: async (orderId: string) => {
    const response = await api.post(`/api/client/orders/${orderId}/cancel`);
    return response.data;
  },
  
  checkout: async (shipping_address: string) => {
    const response = await api.post('/api/client/checkout', { shipping_address });
    return response.data;
  },
  
  // Profil
  getProfile: async () => {
    const response = await api.get('/api/client/profile');
    return response.data;
  },
  
  updateProfile: async (data: any) => {
    const response = await api.put('/api/client/profile', data);
    return response.data;
  },
};

export default api;
