import WavyLine from '../common/WavyLine';
import './ContentSlide.css';

const ContentSlide = ({ title, subtitle, content, image }) => {
  const hasImage = image && image.path;
  const imagePosition = image?.position || 'right';

  return (
    <div
      className={`content-slide ${hasImage ? `content-slide--with-image content-slide--image-${imagePosition}` : ''}`}
    >
      <div className="content-slide__header">
        <h1 className="content-slide__title">{title}</h1>

        {subtitle && <h2 className="content-slide__subtitle">{subtitle}</h2>}

        <WavyLine />
      </div>

      <div className="content-slide__body">
        {content && content.length > 0 && (
          <ul className="content-slide__list">
            {content.map((item, index) => (
              <li key={index} className="content-slide__list-item">
                <span className="content-slide__bullet">•</span>
                <span className="content-slide__text">{item}</span>
              </li>
            ))}
          </ul>
        )}

        {hasImage && (
          <div className="content-slide__image-container">
            <img
              src={image.path}
              alt=""
              className="content-slide__image"
              style={{
                width: image.size ? `${image.size}px` : 'auto',
                maxWidth: '100%',
                maxHeight: '100%',
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentSlide;
