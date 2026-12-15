function formatDate(dateValue) {
  const date = new Date(`${dateValue}T12:00:00`);

  return {
    weekday: date.toLocaleDateString("pt-BR", {
      weekday: "short",
    }),
    day: date.getDate(),
    month: date.toLocaleDateString("pt-BR", {
      month: "short",
    }),
  };
}

function DateSelection({ dates, selectedDate, onSelect, isLoading, error }) {
  if (isLoading) {
    return (
      <p className="appointment-flow__message">
        Carregando datas disponíveis...
      </p>
    );
  }

  if (error) {
    return (
      <p className="appointment-flow__message appointment-flow__message--error">
        Não foi possível carregar as datas disponíveis.
      </p>
    );
  }

  if (!dates.length) {
    return (
      <p className="appointment-flow__message">
        Nenhuma data disponível no momento.
      </p>
    );
  }

  return (
    <div className="date-selection">
      {dates.map((dateValue) => {
        const date = formatDate(dateValue);
        const isSelected = selectedDate === dateValue;

        return (
          <button
            key={dateValue}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(dateValue)}
            className={[
              "date-selection__item",
              isSelected && "date-selection__item--selected",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <span className="date-selection__weekday">{date.weekday}</span>

            <span className="date-selection__day">{date.day}</span>

            <span className="date-selection__month">{date.month}</span>
          </button>
        );
      })}
    </div>
  );
}

export default DateSelection;
