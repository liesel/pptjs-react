import './ImageCenterSlide.css';

const ImageCenterSlide = ({ title, subtitle, image }) => {
  return (
    <div className="image-center-slide">
      {(title || subtitle) && (
        <div className="image-center-slide__header">
          {title && <h1 className="image-center-slide__title">{title}</h1>}

          {subtitle && <h2 className="image-center-slide__subtitle">{subtitle}</h2>}
        </div>
      )}

      {image && image.path && (
        <div className="image-center-slide__image-container">
          <img
            src={image.path}
            alt={title || ''}
            className="image-center-slide__image"
            style={{
              maxWidth: image.size ? `${image.size}px` : '80%',
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ImageCenterSlide;
