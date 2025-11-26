import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Carrega os slides e configuração do servidor
 * @returns {Promise<{slides: Array, config: Object}>}
 */
export const getSlides = async () => {
  try {
    const response = await api.get('/api/slides');
    return response.data;
  } catch (error) {
    console.error('Erro ao carregar slides:', error);
    throw new Error('Não foi possível carregar os slides');
  }
};

/**
 * Salva os slides e configuração no servidor
 * @param {Array} slides - Array de slides
 * @param {Object} config - Configuração da apresentação
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const saveSlides = async (slides, config) => {
  try {
    const response = await api.post('/api/slides', {
      slides,
      config,
    });
    return response.data;
  } catch (error) {
    console.error('Erro ao salvar slides:', error);
    throw new Error('Não foi possível salvar os slides');
  }
};

/**
 * Faz upload de uma imagem
 * @param {File} file - Arquivo de imagem
 * @returns {Promise<{path: string}>}
 */
export const uploadImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append('image', file);

    const response = await api.post('/api/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error) {
    console.error('Erro ao fazer upload da imagem:', error);
    throw new Error('Não foi possível fazer upload da imagem');
  }
};

export default api;
