import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function AppointmentFlowFooter({
  activeStep,
  totalSteps,
  canContinue,
  isSubmitting,
  onBack,
  onNext,
  onConfirm,
}) {
  return (
    <footer className="appointment-flow__footer">
      <button
        type="button"
        onClick={onBack}
        disabled={activeStep === 0 || isSubmitting}
        className="appointment-flow__button appointment-flow__button--outline"
      >
        <FontAwesomeIcon icon={faChevronLeft} />
        Voltar
      </button>

      <span className="appointment-flow__step-count">
        {activeStep + 1} de {totalSteps}
      </span>

      {activeStep === totalSteps - 1 ? (
        <button
          type="button"
          onClick={onConfirm}
          disabled={isSubmitting}
          className="appointment-flow__button appointment-flow__button--primary appointment-flow__button--confirm"
        >
          {isSubmitting ? "Enviando..." : "Concluir"}
          <FontAwesomeIcon icon={faCheck} />
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          disabled={!canContinue}
          className="appointment-flow__button appointment-flow__button--primary"
        >
          Continuar
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      )}
    </footer>
  );
}
