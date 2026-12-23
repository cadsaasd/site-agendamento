import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

import useAppointmentFlow from "./hooks/useAppointmentFlow";

import AppointmentStepper from "./components/AppointmentStepper";
import AppointmentStepContent from "./components/AppointmentStepContent";
import AppointmentFlowFooter from "./components/AppointmentFlowFooter";

import "./AppointmentFlow.css";

function AppointmentFlow({ onClose }) {
  const flow = useAppointmentFlow();
  const { steps, activeStep } = flow;

  const handleConfirm = async () => {
    if (await flow.handleConfirm()) onClose();
  };

  return (
    <div className="appointment-flow">
      <header className="appointment-flow__header">
        <div className="appointment-flow__heading">
          <div>
            <span className="appointment-flow__eyebrow">AGENDAMENTO</span>

            <h2 className="appointment-flow__title">
              {steps[activeStep].title}
            </h2>

            <p className="appointment-flow__description">
              {steps[activeStep].description}
            </p>
          </div>

          <button
            type="button"
            aria-label="Fechar agendamento"
            onClick={onClose}
            className="appointment-flow__close"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <AppointmentStepper steps={steps} activeStep={activeStep} />
      </header>

      <main className="appointment-flow__content">
        <AppointmentStepContent flow={flow} />

        {flow.submitError && (
          <p
            className="appointment-flow__message appointment-flow__message--error"
            role="alert"
          >
            Não foi possível concluir o agendamento.
          </p>
        )}
      </main>

      <AppointmentFlowFooter
        activeStep={activeStep}
        totalSteps={steps.length}
        canContinue={flow.canContinue}
        isSubmitting={flow.isSubmitting}
        onBack={flow.handleBack}
        onNext={flow.handleNext}
        onConfirm={handleConfirm}
      />
    </div>
  );
}

export default AppointmentFlow;
