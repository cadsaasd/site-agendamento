import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faClock } from "@fortawesome/free-solid-svg-icons";

import { formatDuration, formatPrice } from "../../../utils/formatters";

function ServiceSelection({ services, selectedServiceId, onSelect }) {
  if (!services.length) {
    return (
      <p className="appointment-flow__message">
        Nenhum serviço disponível nesta categoria.
      </p>
    );
  }

  return (
    <div className="service-selection">
      {services.map((service) => {
        const isSelected = selectedServiceId === service.id;

        return (
          <button
            key={service.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(service.id)}
            className={[
              "service-selection__item",
              isSelected && "service-selection__item--selected",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <div className="service-selection__content">
              <div className="service-selection__header">
                <span className="service-selection__name">{service.name}</span>

                <span className="service-selection__price">
                  {formatPrice(service.price)}
                </span>
              </div>

              {service.description && (
                <p className="service-selection__description">
                  {service.description}
                </p>
              )}

              <span className="service-selection__duration">
                <FontAwesomeIcon icon={faClock} />
                {formatDuration(service.durationMinutes)}
              </span>
            </div>

            {isSelected && (
              <FontAwesomeIcon
                icon={faCheck}
                className="service-selection__check"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export default ServiceSelection;
