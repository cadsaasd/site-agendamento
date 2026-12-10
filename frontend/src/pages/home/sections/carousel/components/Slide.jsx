import { getImageUrl } from "../../../../../utils/imageUrl";
import "./Slide.css";

const Slide = ({ item, position, total, inView, decorative = false }) => {
  return (
    <article
      className={`carousel-slide${inView ? " carousel-slide--active" : ""}`}
      role="group"
      aria-roledescription="slide"
      aria-label={`${position} of ${total}`}
      aria-hidden={decorative || !inView}
    >
      <img
        className="carousel-slide__image"
        src={getImageUrl(item, 800)}
        srcSet={`
          ${getImageUrl(item, 400)} 400w,
          ${getImageUrl(item, 600)} 600w,
          ${getImageUrl(item, 800)} 800w,
          ${getImageUrl(item, 1200)} 1200w
        `}
        sizes="(min-width: 1440px) 456px, (min-width: 1024px) 418px, (min-width: 640px) 397px, 76vw"
        alt={item.title}
        width="600"
        height="750"
        decoding="async"
        loading={inView ? "eager" : "lazy"}
      />

      {item.title && (
        <div className="carousel-slide__caption">
          <span className="carousel-slide__category">{item.category}</span>
          <h2 className="carousel-slide__title">{item.title}</h2>
        </div>
      )}
    </article>
  );
};

export default Slide;
