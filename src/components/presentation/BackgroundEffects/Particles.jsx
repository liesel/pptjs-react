import { useState, useCallback } from 'react';
import useAnimationFrame from '../../../hooks/useAnimationFrame';
import './Particles.css';

const Particles = ({ color = '#FF5C39', active = true, particlesPerFrame = 2 }) => {
  const [particles, setParticles] = useState([]);

  const updateParticles = useCallback(() => {
    setParticles((prev) => {
      // Remove dead particles
      let updated = prev.filter((p) => p.life > 0);

      // Add new particles if active
      if (active) {
        for (let i = 0; i < particlesPerFrame; i++) {
          updated.push({
            id: Date.now() + Math.random(),
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2 - 1, // Slight upward bias
            size: 2 + Math.random() * 4,
            life: 1,
            decay: 0.01 + Math.random() * 0.01,
          });
        }
      }

      // Update existing particles
      return updated.map((p) => ({
        ...p,
        x: p.x + p.vx,
        y: p.y + p.vy,
        life: Math.max(0, p.life - p.decay),
      }));
    });
  }, [active, particlesPerFrame]);

  useAnimationFrame(updateParticles, active);

  return (
    <div className="particles">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: color,
            opacity: p.life,
          }}
        />
      ))}
    </div>
  );
};

export default Particles;
