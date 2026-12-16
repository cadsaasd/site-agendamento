import { formatDuration, formatPrice } from "../../../utils/formatters";

function AppointmentConfirmation({
  appointmentData,
  category,
  service,
  additionalServices,
  totalDuration,
  totalPrice,
}) {
  const formattedDate = new Date(
    `${appointmentData.date}T12:00:00`,
  ).toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="appointment-confirmation">
      <h3 className="appointment-confirmation__title">
        Confira seu agendamento
      </h3>

      <div className="appointment-confirmation__details">
        <div className="appointment-confirmation__item">
          <span className="appointment-confirmation__label">Categoria</span>
          <span className="appointment-confirmation__value">
            {category.name}
          </span>
        </div>

        <div className="appointment-confirmation__item">
          <span className="appointment-confirmation__label">Serviço</span>
          <span className="appointment-confirmation__value">
            {service.name}
          </span>
        </div>

        {additionalServices.length > 0 && (
          <div className="appointment-confirmation__item">
            <span className="appointment-confirmation__label">
              Serviços adicionais
            </span>

            {additionalServices.map((additionalService) => (
              <span
                key={additionalService.id}
                className="appointment-confirmation__value"
              >
                {additionalService.name}
              </span>
            ))}
          </div>
        )}

        <div className="appointment-confirmation__item">
          <span className="appointment-confirmation__label">Duração total</span>
          <span className="appointment-confirmation__value">
            {formatDuration(totalDuration)}
          </span>
        </div>

        <div className="appointment-confirmation__item">
          <span className="appointment-confirmation__label">Data</span>
          <span className="appointment-confirmation__value appointment-confirmation__value--capitalize">
            {formattedDate}
          </span>
        </div>

        <div className="appointment-confirmation__item">
          <span className="appointment-confirmation__label">Horário</span>
          <span className="appointment-confirmation__value">
            {appointmentData.time}
          </span>
        </div>
      </div>

      <div className="appointment-confirmation__total">
        <span>Valor total</span>
        <strong>{formatPrice(totalPrice)}</strong>
      </div>
    </div>
  );
}

export default AppointmentConfirmation;
