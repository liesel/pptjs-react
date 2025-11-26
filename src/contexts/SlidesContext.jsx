import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { getSlides, saveSlides as saveSlidesAPI } from '../services/api';

const SlidesContext = createContext();

export const useSlides = () => {
  const context = useContext(SlidesContext);
  if (!context) {
    throw new Error('useSlides must be used within a SlidesProvider');
  }
  return context;
};

export const SlidesProvider = ({ children }) => {
  const [slides, setSlides] = useState([]);
  const [config, setConfig] = useState({
    logoPath: '/assets/fcamara-logo-branco.png',
    showLogo: true,
  });
  const [currentEditingIndex, setCurrentEditingIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Carregar slides ao montar
  useEffect(() => {
    loadSlides();
  }, []);

  const loadSlides = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSlides();
      if (data.slides) {
        setSlides(data.slides);
      }
      if (data.config) {
        setConfig(data.config);
      }
    } catch (err) {
      setError(err.message || 'Erro ao carregar slides');
      console.error('Erro ao carregar slides:', err);

      // Carregar slides padrão em caso de erro
      setSlides([
        {
          type: 'cover',
          title: 'Título da Apresentação',
          subtitle: 'Subtítulo',
          content: ['Linha 1', 'Linha 2', 'Linha 3'],
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, []);

  const addSlide = useCallback((slideData = {}) => {
    const newSlide = {
      type: slideData.type || 'content',
      title: slideData.title || 'Novo Slide',
      subtitle: slideData.subtitle || '',
      content: slideData.content || ['Item 1'],
      longText: slideData.longText || '',
      image: slideData.image || null,
    };

    setSlides((prev) => [...prev, newSlide]);
    setCurrentEditingIndex(slides.length);
  }, [slides.length]);

  const updateSlide = useCallback((index, updatedData) => {
    setSlides((prev) =>
      prev.map((slide, i) => (i === index ? { ...slide, ...updatedData } : slide))
    );
  }, []);

  const deleteSlide = useCallback((index) => {
    if (slides.length <= 1) {
      setError('Não é possível deletar o último slide');
      return;
    }

    setSlides((prev) => prev.filter((_, i) => i !== index));

    // Ajustar índice de edição se necessário
    if (currentEditingIndex >= slides.length - 1) {
      setCurrentEditingIndex(Math.max(0, slides.length - 2));
    }
  }, [slides.length, currentEditingIndex]);

  const reorderSlides = useCallback((startIndex, endIndex) => {
    setSlides((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  }, []);

  const saveAllSlides = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await saveSlidesAPI(slides, config);
      return { success: true, message: 'Slides salvos com sucesso!' };
    } catch (err) {
      setError(err.message || 'Erro ao salvar slides');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [slides, config]);

  const value = {
    slides,
    config,
    currentEditingIndex,
    loading,
    error,
    setSlides,
    setConfig,
    setCurrentEditingIndex,
    addSlide,
    updateSlide,
    deleteSlide,
    reorderSlides,
    saveSlides: saveAllSlides,
    loadSlides,
  };

  return (
    <SlidesContext.Provider value={value}>
      {children}
    </SlidesContext.Provider>
  );
};
