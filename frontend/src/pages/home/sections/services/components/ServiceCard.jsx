import { formatDuration, formatPrice } from "../../../../../utils/formatters";
import "./ServiceCard.css";

function ServiceCard({ service }) {
  const { name, description, price, durationMinutes } = service;

  return (
    <article className="service-card glass-style">
      <div className="service-card__header">
        <h3 className="service-card__name">{name}</h3>

        <span className="service-card__price">{formatPrice(price)}</span>
      </div>

      {description && (
        <p className="service-card__description">{description}</p>
      )}

      <p className="service-card__duration">
        <span className="sr-only">Duração: </span>
        {formatDuration(durationMinutes)}
      </p>
    </article>
  );
}

export default ServiceCard