/**
 * Storage Service - Gerencia persistência local usando localStorage
 */

const STORAGE_PREFIX = 'pptjs_';

/**
 * Salva dados no localStorage
 * @param {string} key - Chave para armazenar
 * @param {any} data - Dados a serem armazenados
 */
export const saveLocal = (key, data) => {
  try {
    const serializedData = JSON.stringify(data);
    localStorage.setItem(STORAGE_PREFIX + key, serializedData);
  } catch (error) {
    console.error('Erro ao salvar no localStorage:', error);
  }
};

/**
 * Carrega dados do localStorage
 * @param {string} key - Chave para carregar
 * @param {any} defaultValue - Valor padrão se não encontrar
 * @returns {any} - Dados carregados ou valor padrão
 */
export const loadLocal = (key, defaultValue = null) => {
  try {
    const serializedData = localStorage.getItem(STORAGE_PREFIX + key);
    if (serializedData === null) {
      return defaultValue;
    }
    return JSON.parse(serializedData);
  } catch (error) {
    console.error('Erro ao carregar do localStorage:', error);
    return defaultValue;
  }
};

/**
 * Remove dados do localStorage
 * @param {string} key - Chave para remover
 */
export const clearLocal = (key) => {
  try {
    localStorage.removeItem(STORAGE_PREFIX + key);
  } catch (error) {
    console.error('Erro ao limpar localStorage:', error);
  }
};

/**
 * Limpa todos os dados do app do localStorage
 */
export const clearAll = () => {
  try {
    const keys = Object.keys(localStorage);
    keys.forEach((key) => {
      if (key.startsWith(STORAGE_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  } catch (error) {
    console.error('Erro ao limpar todo localStorage:', error);
  }
};

/**
 * Auto-save de slides (debounced)
 */
let autoSaveTimeout = null;

export const autoSaveSlides = (slides, config, delay = 2000) => {
  if (autoSaveTimeout) {
    clearTimeout(autoSaveTimeout);
  }

  autoSaveTimeout = setTimeout(() => {
    saveLocal('slides', slides);
    saveLocal('config', config);
    saveLocal('lastSaved', new Date().toISOString());
  }, delay);
};

/**
 * Carrega último auto-save
 */
export const loadAutoSave = () => {
  const slides = loadLocal('slides', []);
  const config = loadLocal('config', {});
  const lastSaved = loadLocal('lastSaved', null);

  return {
    slides,
    config,
    lastSaved,
  };
};
