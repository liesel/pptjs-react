import './CoverSlide.css';

const CoverSlide = ({ title, subtitle, content }) => {
  return (
    <div className="cover-slide">
      <div className="cover-slide__content">
        <h1 className="cover-slide__title">{title}</h1>

        {subtitle && <h2 className="cover-slide__subtitle">{subtitle}</h2>}

        {content && content.length > 0 && (
          <ul className="cover-slide__list">
            {content.map((item, index) => (
              <li key={index} className="cover-slide__list-item">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CoverSlide;
