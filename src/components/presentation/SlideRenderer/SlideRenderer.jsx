import CoverSlide from '../SlideTypes/CoverSlide';
import ContentSlide from '../SlideTypes/ContentSlide';
import LongTextSlide from '../SlideTypes/LongTextSlide';
import ImageCenterSlide from '../SlideTypes/ImageCenterSlide';
import ClosingSlide from '../SlideTypes/ClosingSlide';
import './SlideRenderer.css';

const SlideRenderer = ({ slide, alpha = 1, config }) => {
  if (!slide) return null;

  const renderSlideContent = () => {
    switch (slide.type) {
      case 'cover':
        return (
          <CoverSlide
            title={slide.title}
            subtitle={slide.subtitle}
            content={slide.content}
          />
        );

      case 'content':
        return (
          <ContentSlide
            title={slide.title}
            subtitle={slide.subtitle}
            content={slide.content}
            image={slide.image}
          />
        );

      case 'long-text':
        return (
          <LongTextSlide
            title={slide.title}
            subtitle={slide.subtitle}
            longText={slide.longText}
          />
        );

      case 'image-center':
        return (
          <ImageCenterSlide
            title={slide.title}
            subtitle={slide.subtitle}
            image={slide.image}
          />
        );

      case 'closing':
        return (
          <ClosingSlide
            title={slide.title}
            subtitle={slide.subtitle}
            content={slide.content}
          />
        );

      default:
        return (
          <div className="slide-error">
            <h1>Tipo de slide desconhecido: {slide.type}</h1>
          </div>
        );
    }
  };

  return (
    <div className="slide-renderer">
      {/* Background Gradient - sempre visível */}
      <div className="slide-renderer__background" />

      {/* Slide Content - com fade */}
      <div className="slide-renderer__content" style={{ opacity: alpha }}>
        {renderSlideContent()}
      </div>

      {/* Logo - sempre visível */}
      {config?.showLogo && config?.logoPath && (
        <div className="slide-renderer__logo">
          <img src={config.logoPath} alt="Logo" />
        </div>
      )}
    </div>
  );
};

export default SlideRenderer;
