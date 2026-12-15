import { formatDuration, formatPrice } from "../../../utils/formatters";

function AppointmentConfirmation({ appointmentData, category, service }) {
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

        <div className="appointment-confirmation__item">
          <span className="appointment-confirmation__label">Duração</span>
          <span className="appointment-confirmation__value">
            {formatDuration(service.durationMinutes)}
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
        <span>Valor do serviço</span>
        <strong>{formatPrice(service.price)}</strong>
      </div>
    </div>
  );
}

export default AppointmentConfirmation;
