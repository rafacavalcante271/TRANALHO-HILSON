import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Interceptor para adicionar token automaticamente
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Serviços de Autenticação
export const authService = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

// Serviços de Produtos
export const productService = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  create: (productData) => api.post('/products', productData),
};

// Serviços de Categorias
export const categoryService = {
  getAll: () => api.get('/categories'),
};

// Serviços de Carrinho
export const cartService = {
  getCart: () => api.get('/cart'),
  addItem: (productId, quantidade) => 
    api.post('/cart/items', { productId, quantidade }),
  removeItem: (itemId) => api.delete(`/cart/items/${itemId}`),
  updateQuantity: (itemId, quantidade) => 
    api.put(`/cart/items/${itemId}/quantity`, { quantidade }),
  clearCart: () => api.delete('/cart/clear'),
};

// Serviços de Pedidos
export const orderService = {
  create: () => api.post('/orders'),
  getUserOrders: () => api.get('/orders'),
  getOrderDetails: (orderId) => api.get(`/orders/${orderId}`),
};

export default api;