import { useState } from 'react';
import './Navigation.css';

const Navigation = ({
  currentSlide,
  totalSlides,
  onNext,
  onPrevious,
  onExit,
}) => {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className={`navigation ${visible ? 'navigation--visible' : ''}`}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      <button
        className="navigation__button navigation__button--previous"
        onClick={onPrevious}
        disabled={currentSlide === 0}
        aria-label="Slide anterior"
      >
        ←
      </button>

      <div className="navigation__counter">
        {currentSlide + 1} / {totalSlides}
      </div>

      <button
        className="navigation__button navigation__button--next"
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        aria-label="Próximo slide"
      >
        →
      </button>

      <button
        className="navigation__button navigation__button--exit"
        onClick={onExit}
        aria-label="Sair da apresentação"
      >
        ✕
      </button>
    </div>
  );
};

export default Navigation;
