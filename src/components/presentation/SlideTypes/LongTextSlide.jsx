import WavyLine from '../common/WavyLine';
import './LongTextSlide.css';

const LongTextSlide = ({ title, subtitle, longText }) => {
  return (
    <div className="long-text-slide">
      <div className="long-text-slide__header">
        <h1 className="long-text-slide__title">{title}</h1>

        {subtitle && <h2 className="long-text-slide__subtitle">{subtitle}</h2>}

        <WavyLine />
      </div>

      <div className="long-text-slide__content">
        <p className="long-text-slide__text">{longText}</p>
      </div>
    </div>
  );
};

export default LongTextSlide;
