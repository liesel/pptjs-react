import { useEffect, useRef } from 'react';
import { animate, remove } from 'animejs';
import './AnimatedBackground.css';

const AnimatedBackground = () => {
  const containerRef = useRef(null);
  const shapesRef = useRef([]);

  // Helper function for random values
  const random = (min, max) => Math.random() * (max - min) + min;

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const numShapes = 20;
    const shapes = [];

    // Criar formas geométricas
    for (let i = 0; i < numShapes; i++) {
      const shape = document.createElement('div');
      const shapeType = Math.random() > 0.5 ? 'circle' : 'square';

      shape.className = `animated-shape animated-shape--${shapeType}`;

      // Posição inicial aleatória
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      const size = 20 + Math.random() * 80;

      shape.style.left = `${x}px`;
      shape.style.top = `${y}px`;
      shape.style.width = `${size}px`;
      shape.style.height = `${size}px`;

      // Cores variadas com tema laranja
      const colors = ['#FF5C39', '#ff7452', '#ff8c6b', '#ffa384'];
      shape.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

      container.appendChild(shape);
      shapes.push({ element: shape, x, y, size });
    }

    shapesRef.current = shapes;

    // Animação contínua de flutuação
    shapes.forEach((shape, index) => {
      const duration = 3000 + Math.random() * 4000;
      const delay = index * 100;

      // Movimento flutuante - usando keyframes no formato v4
      animate(shape.element, {
        keyframes: [
          { translateX: random(-200, 200), translateY: random(-200, 200), rotate: random(-180, 180), scale: 0.5 + Math.random() * 0.5, opacity: 0.1 },
          { translateX: random(-200, 200), translateY: random(-200, 200), rotate: random(-180, 180), scale: 1 + Math.random() * 0.3, opacity: 0.3 },
          { translateX: 0, translateY: 0, rotate: 0, scale: 1, opacity: 0.15 },
        ],
        duration: duration,
        easing: 'easeInOutQuad',
        loop: true,
        delay: delay,
      });
    });

    // Animação de pulso de fundo
    animate('.animated-background', {
      keyframes: [
        { background: 'radial-gradient(circle at 20% 50%, rgba(255, 92, 57, 0.05) 0%, transparent 50%)' },
        { background: 'radial-gradient(circle at 80% 50%, rgba(255, 92, 57, 0.05) 0%, transparent 50%)' },
        { background: 'radial-gradient(circle at 50% 20%, rgba(255, 92, 57, 0.05) 0%, transparent 50%)' },
        { background: 'radial-gradient(circle at 50% 80%, rgba(255, 92, 57, 0.05) 0%, transparent 50%)' },
        { background: 'radial-gradient(circle at 20% 50%, rgba(255, 92, 57, 0.05) 0%, transparent 50%)' },
      ],
      duration: 10000,
      easing: 'linear',
      loop: true,
    });

    // Cleanup
    return () => {
      shapes.forEach(({ element }) => {
        if (element.parentNode) {
          element.parentNode.removeChild(element);
        }
      });
      remove('.animated-background');
      remove('.animated-shape');
    };
  }, []);

  return <div ref={containerRef} className="animated-background" />;
};

export default AnimatedBackground;
