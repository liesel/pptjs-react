import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * Hook para gerenciar transições entre slides
 * @param {Object} options - Opções de configuração
 * @param {number} options.duration - Duração total da transição em ms (padrão: 1500)
 * @param {number} options.fadeOutRatio - Porcentagem para fade out (padrão: 0.8 = 80%)
 * @param {Function} options.onTransitionComplete - Callback ao completar transição
 * @returns {Object} - Estado e funções da transição
 */
const useSlideTransition = ({
  duration = 1500,
  fadeOutRatio = 0.8,
  onTransitionComplete,
} = {}) => {
  const [transitioning, setTransitioning] = useState(false);
  const [currentAlpha, setCurrentAlpha] = useState(1);
  const [nextAlpha, setNextAlpha] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [nextSlideIndex, setNextSlideIndex] = useState(null);

  const animationRef = useRef(null);
  const startTimeRef = useRef(null);

  const animate = useCallback(
    (timestamp) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // Fase de fade out (80% do tempo)
      if (progress <= fadeOutRatio) {
        const fadeOutProgress = progress / fadeOutRatio;
        setCurrentAlpha(1 - fadeOutProgress);
        setNextAlpha(0);
      }
      // Fase de fade in (20% do tempo)
      else {
        const fadeInProgress = (progress - fadeOutRatio) / (1 - fadeOutRatio);
        setCurrentAlpha(0);
        setNextAlpha(fadeInProgress);
      }

      // Continuar animação ou finalizar
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        // Transição completa
        setCurrentSlideIndex(nextSlideIndex);
        setNextSlideIndex(null);
        setCurrentAlpha(1);
        setNextAlpha(0);
        setTransitioning(false);
        startTimeRef.current = null;

        if (onTransitionComplete) {
          onTransitionComplete(nextSlideIndex);
        }
      }
    },
    [duration, fadeOutRatio, nextSlideIndex, onTransitionComplete]
  );

  const startTransition = useCallback(
    (toIndex) => {
      if (transitioning) return; // Não iniciar nova transição se já está em andamento

      setTransitioning(true);
      setNextSlideIndex(toIndex);
      setCurrentAlpha(1);
      setNextAlpha(0);
      startTimeRef.current = null;

      animationRef.current = requestAnimationFrame(animate);
    },
    [transitioning, animate]
  );

  // Cleanup ao desmontar
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return {
    transitioning,
    currentAlpha,
    nextAlpha,
    currentSlideIndex,
    nextSlideIndex,
    startTransition,
  };
};

export default useSlideTransition;
