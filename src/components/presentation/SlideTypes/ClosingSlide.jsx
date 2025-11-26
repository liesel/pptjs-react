import './ClosingSlide.css';

const ClosingSlide = ({ title, subtitle, content }) => {
  return (
    <div className="closing-slide">
      <div className="closing-slide__content">
        <div className="closing-slide__logo-container">
          <img
            src="/assets/fcamara-logo-branco.png"
            alt="FCamara"
            className="closing-slide__logo"
          />
        </div>

        <h1 className="closing-slide__title">{title}</h1>

        {subtitle && <h2 className="closing-slide__subtitle">{subtitle}</h2>}

        {content && content.length > 0 && (
          <ul className="closing-slide__list">
            {content.map((item, index) => (
              <li key={index} className="closing-slide__list-item">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ClosingSlide;
