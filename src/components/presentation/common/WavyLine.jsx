import { useState, useCallback } from 'react';
import useAnimationFrame from '../../../hooks/useAnimationFrame';
import './WavyLine.css';

const WavyLine = ({ width = '100%', color = '#FF5C39', amplitude = 5, frequency = 0.02 }) => {
  const [offset, setOffset] = useState(0);

  const updateWave = useCallback(() => {
    setOffset((prev) => (prev + 0.05) % (Math.PI * 2));
  }, []);

  useAnimationFrame(updateWave);

  // Generate wavy path
  const generatePath = () => {
    const points = [];
    const steps = 100;
    const svgWidth = 1000;

    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * svgWidth;
      const y = 2 + amplitude * Math.sin(frequency * x + offset);
      points.push(`${x},${y}`);
    }

    return `M ${points.join(' L ')}`;
  };

  return (
    <div className="wavy-line" style={{ width }}>
      <svg
        width="100%"
        height="10"
        viewBox="0 0 1000 10"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={generatePath()}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

export default WavyLine;
