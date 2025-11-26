import { useState, useCallback, useEffect } from 'react';
import useAnimationFrame from '../../../hooks/useAnimationFrame';
import './FloatingGrafismos.css';

const GRAFISMOS_COUNT = 8;
const GRAFISMOS_IMAGES = Array.from(
  { length: 12 },
  (_, i) => `/assets/grafismos/grafismo-${String(i + 1).padStart(2, '0')}.png`
);

const FloatingGrafismos = ({ count = GRAFISMOS_COUNT }) => {
  const [grafismos, setGrafismos] = useState([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  // Initialize grafismos
  useEffect(() => {
    const initialGrafismos = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 0.5,
      size: 80 + Math.random() * 120,
      imageIndex: Math.floor(Math.random() * GRAFISMOS_IMAGES.length),
      currentAlpha: 0.08 + Math.random() * 0.07, // 8-15%
      baseAlpha: 0.08 + Math.random() * 0.07,
      fadeState: 'normal',
      nextImageIndex: null,
      lastChangeTime: Date.now() + Math.random() * 5000,
    }));

    setGrafismos(initialGrafismos);

    // Preload images
    let loadedCount = 0;
    GRAFISMOS_IMAGES.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
        if (loadedCount === GRAFISMOS_IMAGES.length) {
          setImagesLoaded(true);
        }
      };
      img.src = src;
    });
  }, [count]);

  const updateGrafismos = useCallback(() => {
    setGrafismos((prev) =>
      prev.map((g) => {
        const now = Date.now();

        // Update position
        let newX = g.x + g.vx;
        let newY = g.y + g.vy;

        // Wrap around
        if (newX < -g.size) newX = window.innerWidth + g.size;
        if (newX > window.innerWidth + g.size) newX = -g.size;
        if (newY < -g.size) newY = window.innerHeight + g.size;
        if (newY > window.innerHeight + g.size) newY = -g.size;

        // Update rotation
        const newRotation = (g.rotation + g.rotationSpeed) % 360;

        // Handle image changing
        let newFadeState = g.fadeState;
        let newCurrentAlpha = g.currentAlpha;
        let newImageIndex = g.imageIndex;
        let newNextImageIndex = g.nextImageIndex;
        let newLastChangeTime = g.lastChangeTime;

        // Check if it's time to change image (every 3-5 seconds)
        if (
          g.fadeState === 'normal' &&
          now - g.lastChangeTime > 3000 + Math.random() * 2000
        ) {
          // Start fading out
          newFadeState = 'fading_out';
          newNextImageIndex = Math.floor(Math.random() * GRAFISMOS_IMAGES.length);
        }

        // Fade out
        if (g.fadeState === 'fading_out') {
          newCurrentAlpha = Math.max(0, g.currentAlpha - 0.0015); // ~0.15 speed
          if (newCurrentAlpha <= 0) {
            newFadeState = 'fading_in';
            newImageIndex = g.nextImageIndex;
          }
        }

        // Fade in
        if (g.fadeState === 'fading_in') {
          newCurrentAlpha = Math.min(g.baseAlpha, g.currentAlpha + 0.0015);
          if (newCurrentAlpha >= g.baseAlpha) {
            newFadeState = 'normal';
            newNextImageIndex = null;
            newLastChangeTime = now;
          }
        }

        return {
          ...g,
          x: newX,
          y: newY,
          rotation: newRotation,
          fadeState: newFadeState,
          currentAlpha: newCurrentAlpha,
          imageIndex: newImageIndex,
          nextImageIndex: newNextImageIndex,
          lastChangeTime: newLastChangeTime,
        };
      })
    );
  }, []);

  useAnimationFrame(updateGrafismos, imagesLoaded);

  if (!imagesLoaded) return null;

  return (
    <div className="floating-grafismos">
      {grafismos.map((g) => (
        <div
          key={g.id}
          className="grafismo"
          style={{
            transform: `translate(${g.x}px, ${g.y}px) rotate(${g.rotation}deg)`,
            opacity: g.currentAlpha,
            width: `${g.size}px`,
            height: `${g.size}px`,
          }}
        >
          <img src={GRAFISMOS_IMAGES[g.imageIndex]} alt="" />
        </div>
      ))}
    </div>
  );
};

export default FloatingGrafismos;
