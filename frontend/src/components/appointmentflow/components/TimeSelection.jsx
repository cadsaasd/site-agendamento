function TimeSelection({ slots, selectedTime, onSelect, isLoading, error }) {
  if (isLoading) {
    return (
      <p className="appointment-flow__message">
        Carregando horários disponíveis...
      </p>
    );
  }

  if (error) {
    return (
      <p className="appointment-flow__message appointment-flow__message--error">
        Não foi possível carregar os horários.
      </p>
    );
  }

  if (!slots.length) {
    return (
      <p className="appointment-flow__message">
        Não há horários neste dia. Que tal escolher outra data?
      </p>
    );
  }

  return (
    <div className="time-selection">
      {slots.map((time) => {
        const isSelected = selectedTime === time;

        return (
          <button
            key={time}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(time)}
            className={[
              "time-selection__item",
              isSelected && "time-selection__item--selected",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {time}
          </button>
        );
      })}
    </div>
  );
}

export default TimeSelection;
