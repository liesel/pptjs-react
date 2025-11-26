import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSlides } from '../contexts/SlidesContext';
import { usePresentation } from '../contexts/PresentationContext';
import useKeyboardNavigation from '../hooks/useKeyboardNavigation';
import SlideRenderer from '../components/presentation/SlideRenderer';
import Navigation from '../components/presentation/Navigation';
import FloatingGrafismos from '../components/presentation/BackgroundEffects/FloatingGrafismos';
import AnimatedBackground from '../components/presentation/BackgroundEffects/AnimatedBackground';
import './Presentation.css';

const Presentation = () => {
  const navigate = useNavigate();
  const { slides, config } = useSlides();
  const { currentSlideIndex, nextSlide, previousSlide, goToFirst, goToLast } =
    usePresentation();

  // Transition state
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displaySlideIndex, setDisplaySlideIndex] = useState(0);
  const [previousSlideIndex, setPreviousSlideIndex] = useState(null);
  const [currentAlpha, setCurrentAlpha] = useState(1);
  const [nextAlpha, setNextAlpha] = useState(0);
  const transitionRef = useRef(null);

  // Duração da transição em ms
  const TRANSITION_DURATION = 800;
  const FADE_OUT_START_PERCENT = 0.8; // Novo slide começa fade in aos 80%

  const handleExit = () => {
    navigate('/editor');
  };

  const handleNext = () => {
    nextSlide(slides.length);
  };

  const handlePrevious = () => {
    previousSlide();
  };

  const handleHome = () => {
    goToFirst();
  };

  const handleEnd = () => {
    goToLast(slides.length);
  };

  useKeyboardNavigation({
    onNext: handleNext,
    onPrevious: handlePrevious,
    onExit: handleExit,
    onHome: handleHome,
    onEnd: handleEnd,
    enabled: true,
  });

  // Handle slide transitions
  useEffect(() => {
    if (currentSlideIndex !== displaySlideIndex) {
      // Limpar transição anterior se existir
      if (transitionRef.current) {
        clearInterval(transitionRef.current);
      }

      setIsTransitioning(true);
      setPreviousSlideIndex(displaySlideIndex);
      setCurrentAlpha(1);
      setNextAlpha(0);

      const startTime = Date.now();
      const fadeOutStartTime = TRANSITION_DURATION * FADE_OUT_START_PERCENT;

      transitionRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / TRANSITION_DURATION, 1);

        // Fade out do slide atual
        const fadeOutAlpha = Math.max(1 - progress, 0);
        setCurrentAlpha(fadeOutAlpha);

        // Fade in do novo slide começa aos 80% do fade out
        if (elapsed >= fadeOutStartTime) {
          const fadeInProgress = (elapsed - fadeOutStartTime) / (TRANSITION_DURATION - fadeOutStartTime);
          const fadeInAlpha = Math.min(fadeInProgress, 1);
          setNextAlpha(fadeInAlpha);
        }

        // Transição completa
        if (progress >= 1) {
          clearInterval(transitionRef.current);
          setDisplaySlideIndex(currentSlideIndex);
          setPreviousSlideIndex(null);
          setIsTransitioning(false);
          setCurrentAlpha(1);
          setNextAlpha(0);
        }
      }, 16); // ~60fps

      return () => {
        if (transitionRef.current) {
          clearInterval(transitionRef.current);
        }
      };
    }
  }, [currentSlideIndex, displaySlideIndex, TRANSITION_DURATION, FADE_OUT_START_PERCENT]);

  // Prevent scrolling
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!slides || slides.length === 0) {
    return (
      <div className="presentation presentation--loading">
        <p>Carregando apresentação...</p>
      </div>
    );
  }

  const currentSlide = slides[displaySlideIndex];
  const transitionNextSlide = isTransitioning ? slides[currentSlideIndex] : null;
  const transitionPreviousSlide = isTransitioning && previousSlideIndex !== null ? slides[previousSlideIndex] : null;

  return (
    <div className="presentation">
      {/* Background Effects */}
      <AnimatedBackground />
      <FloatingGrafismos />

      {/* Slides com transição */}
      <div className="presentation__slides">
        {/* Slide anterior (fazendo fade out) */}
        {isTransitioning && transitionPreviousSlide && (
          <div className="presentation__slide presentation__slide--transitioning">
            <SlideRenderer slide={transitionPreviousSlide} alpha={currentAlpha} config={config} />
          </div>
        )}

        {/* Novo slide (fazendo fade in) */}
        {isTransitioning && transitionNextSlide && (
          <div className="presentation__slide presentation__slide--transitioning">
            <SlideRenderer slide={transitionNextSlide} alpha={nextAlpha} config={config} />
          </div>
        )}

        {/* Slide atual (sem transição) */}
        {!isTransitioning && (
          <div className="presentation__slide">
            <SlideRenderer slide={currentSlide} alpha={1} config={config} />
          </div>
        )}
      </div>

      {/* Navigation */}
      <Navigation
        currentSlide={currentSlideIndex}
        totalSlides={slides.length}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onExit={handleExit}
      />
    </div>
  );
};

export default Presentation;
