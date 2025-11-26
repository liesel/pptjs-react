import { createContext, useContext, useState, useCallback } from 'react';

const PresentationContext = createContext();

export const usePresentation = () => {
  const context = useContext(PresentationContext);
  if (!context) {
    throw new Error('usePresentation must be used within a PresentationProvider');
  }
  return context;
};

export const PresentationProvider = ({ children }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPresenting, setIsPresenting] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const nextSlide = useCallback((totalSlides) => {
    setCurrentSlideIndex((prev) => {
      if (prev < totalSlides - 1) {
        return prev + 1;
      }
      return prev;
    });
  }, []);

  const previousSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => {
      if (prev > 0) {
        return prev - 1;
      }
      return prev;
    });
  }, []);

  const goToSlide = useCallback((index, totalSlides) => {
    if (index >= 0 && index < totalSlides) {
      setCurrentSlideIndex(index);
    }
  }, []);

  const goToFirst = useCallback(() => {
    setCurrentSlideIndex(0);
  }, []);

  const goToLast = useCallback((totalSlides) => {
    setCurrentSlideIndex(totalSlides - 1);
  }, []);

  const startPresentation = useCallback(() => {
    setIsPresenting(true);
    setCurrentSlideIndex(0);

    // Tentar entrar em fullscreen
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.log('Erro ao entrar em fullscreen:', err);
      });
    }
  }, []);

  const exitPresentation = useCallback(() => {
    setIsPresenting(false);

    // Sair do fullscreen
    if (document.fullscreenElement) {
      document.exitFullscreen().catch((err) => {
        console.log('Erro ao sair do fullscreen:', err);
      });
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.log('Erro ao entrar em fullscreen:', err);
      });
    } else {
      document.exitFullscreen().catch((err) => {
        console.log('Erro ao sair do fullscreen:', err);
      });
    }
  }, []);

  const value = {
    currentSlideIndex,
    isPresenting,
    isFullscreen,
    setCurrentSlideIndex,
    setIsPresenting,
    setIsFullscreen,
    nextSlide,
    previousSlide,
    goToSlide,
    goToFirst,
    goToLast,
    startPresentation,
    exitPresentation,
    toggleFullscreen,
  };

  return (
    <PresentationContext.Provider value={value}>
      {children}
    </PresentationContext.Provider>
  );
};
