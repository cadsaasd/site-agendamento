import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

import useAppointmentFlow from "./hooks/useAppointmentFlow";

import AppointmentStepper from "./components/AppointmentStepper";
import AppointmentStepContent from "./components/AppointmentStepContent";
import AppointmentFlowFooter from "./components/AppointmentFlowFooter";

import "./AppointmentFlow.css";

function AppointmentFlow({ onClose }) {
  const {
    activeStep,
    appointmentData,
    steps,

    categories,
    services,
    additionalServices,
    selectedCategory,
    selectedService,
    selectedAdditionalServices,
    hasAdditionalServices,

    dates,
    slots,
    datesLoading,
    slotsLoading,
    datesError,
    slotsError,

    servicesLoading,
    servicesError,
    refetch,

    totalDuration,
    totalPrice,

    dateStepIndex,
    confirmationStepIndex,

    isLoading,
    isStepValid,

    handleCategorySelect,
    handleServiceSelect,
    handleAdditionalServiceToggle,
    handleDateSelect,
    handleTimeSelect,
    handleNext,
    handleBack,
    handleConfirm,
  } = useAppointmentFlow();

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
        <AppointmentStepContent
          activeStep={activeStep}
          appointmentData={appointmentData}
          categories={categories}
          services={services}
          additionalServices={additionalServices}
          selectedCategory={selectedCategory}
          selectedService={selectedService}
          selectedAdditionalServices={selectedAdditionalServices}
          hasAdditionalServices={hasAdditionalServices}
          dates={dates}
          slots={slots}
          datesLoading={datesLoading}
          slotsLoading={slotsLoading}
          datesError={datesError}
          slotsError={slotsError}
          servicesLoading={servicesLoading}
          servicesError={servicesError}
          refetch={refetch}
          totalDuration={totalDuration}
          totalPrice={totalPrice}
          dateStepIndex={dateStepIndex}
          confirmationStepIndex={confirmationStepIndex}
          handleCategorySelect={handleCategorySelect}
          handleServiceSelect={handleServiceSelect}
          handleAdditionalServiceToggle={handleAdditionalServiceToggle}
          handleDateSelect={handleDateSelect}
          handleTimeSelect={handleTimeSelect}
        />
      </main>

      <AppointmentFlowFooter
        activeStep={activeStep}
        totalSteps={steps.length}
        isLoading={isLoading}
        isStepValid={isStepValid}
        onBack={handleBack}
        onNext={handleNext}
        onConfirm={handleConfirm}
      />
    </div>
  );
}

export default AppointmentFlow;
