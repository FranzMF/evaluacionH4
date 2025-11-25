// src/Servicio/TS/API/api.js
import axios from 'axios';

// URL base del backend
const API_URL = 'http://localhost:5000/api';

// Crear instancia de axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ========== SERVICIOS DE NOTICIAS ==========

export const newsService = {
  // Obtener todas las noticias
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/news', { params });
      return response.data;
    } catch (error) {
      console.error('Error al obtener noticias:', error);
      throw error;
    }
  },

  // Obtener noticia por ID
  getById: async (id) => {
    try {
      const response = await api.get(`/news/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener noticia:', error);
      throw error;
    }
  },

  // Crear nueva noticia
  create: async (newsData) => {
    try {
      const response = await api.post('/news', newsData);
      return response.data;
    } catch (error) {
      console.error('Error al crear noticia:', error);
      throw error;
    }
  },

  // Actualizar noticia
  update: async (id, newsData) => {
    try {
      const response = await api.put(`/news/${id}`, newsData);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar noticia:', error);
      throw error;
    }
  },

  // Eliminar noticia
  delete: async (id) => {
    try {
      const response = await api.delete(`/news/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al eliminar noticia:', error);
      throw error;
    }
  },

  // Obtener noticias por categoría
  getByCategory: async (categoria) => {
    try {
      const response = await api.get(`/news/category/${categoria}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener noticias por categoría:', error);
      throw error;
    }
  },

  // Obtener noticias más vistas
  getMostViewed: async (limit = 5) => {
    try {
      const response = await api.get(`/news/most-viewed?limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener noticias más vistas:', error);
      throw error;
    }
  },

  // Buscar noticias
  search: async (query) => {
    try {
      const response = await api.get('/news', {
        params: { search: query }
      });
      return response.data;
    } catch (error) {
      console.error('Error al buscar noticias:', error);
      throw error;
    }
  }
};

// ========== SERVICIOS DE CATEGORÍAS ==========

export const categoryService = {
  // Obtener todas las categorías
  getAll: async () => {
    try {
      const response = await api.get('/categories');
      return response.data;
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      throw error;
    }
  },

  // Obtener estadísticas por categoría
  getStats: async () => {
    try {
      const response = await api.get('/categories/stats');
      return response.data;
    } catch (error) {
      console.error('Error al obtener estadísticas:', error);
      throw error;
    }
  }
};

export default api;