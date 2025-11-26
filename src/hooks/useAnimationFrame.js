import { useEffect, useRef } from 'react';

/**
 * Hook para executar callback em cada frame de animação
 * @param {Function} callback - Função a ser executada a cada frame (recebe timestamp)
 * @param {boolean} enabled - Se a animação está habilitada (padrão: true)
 */
const useAnimationFrame = (callback, enabled = true) => {
  const requestRef = useRef();
  const previousTimeRef = useRef();

  useEffect(() => {
    if (!enabled) return;

    const animate = (time) => {
      if (previousTimeRef.current !== undefined) {
        const deltaTime = time - previousTimeRef.current;
        callback(time, deltaTime);
      }
      previousTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [callback, enabled]);
};

export default useAnimationFrame;
