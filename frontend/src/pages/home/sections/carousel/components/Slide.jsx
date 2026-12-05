import { getImageUrl } from "../../../../../utils/imageUrl";
import "./Slide.css";

const CATEGORY_LABEL = {
  nail: "Nail",
  lashbrow: "Lash & brow",
};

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
        src={getImageUrl(item)}
        alt={item.title}
        width="600"
        height="750"
        decoding="async"
        loading={inView ? "eager" : "lazy"}
      />

      {item.title && (
        <div className="carousel-slide__caption">
          <span className="carousel-slide__category">
            {CATEGORY_LABEL[item.category] ?? item.category}
          </span>
          <h2 className="carousel-slide__title">{item.title}</h2>
        </div>
      )}
    </article>
  );
};

export default Slide;
