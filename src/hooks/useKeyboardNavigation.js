import { useEffect } from 'react';

/**
 * Hook para gerenciar navegação por teclado na apresentação
 * @param {Object} options - Opções de configuração
 * @param {Function} options.onNext - Callback para próximo slide
 * @param {Function} options.onPrevious - Callback para slide anterior
 * @param {Function} options.onExit - Callback para sair da apresentação
 * @param {Function} options.onHome - Callback para primeiro slide
 * @param {Function} options.onEnd - Callback para último slide
 * @param {boolean} options.enabled - Se a navegação está habilitada
 */
const useKeyboardNavigation = ({
  onNext,
  onPrevious,
  onExit,
  onHome,
  onEnd,
  enabled = true,
}) => {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event) => {
      // Prevenir scroll da página
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(event.code)) {
        event.preventDefault();
      }

      switch (event.code) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'Space':
          if (onNext) onNext();
          break;

        case 'ArrowLeft':
        case 'ArrowUp':
          if (onPrevious) onPrevious();
          break;

        case 'Escape':
          if (onExit) onExit();
          break;

        case 'Home':
          if (onHome) onHome();
          break;

        case 'End':
          if (onEnd) onEnd();
          break;

        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onNext, onPrevious, onExit, onHome, onEnd, enabled]);
};

export default useKeyboardNavigation;
