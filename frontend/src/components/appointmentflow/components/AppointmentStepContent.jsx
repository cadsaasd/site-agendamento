import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotateRight } from "@fortawesome/free-solid-svg-icons";

import CategorySelection from "./CategorySelection";
import ServiceSelection from "./ServiceSelection";
import AdditionalServiceSelection from "./AdditionalServiceSelection";
import DateSelection from "./DateSelection";
import TimeSelection from "./TimeSelection";
import AppointmentConfirmation from "./AppointmentConfirmation";

export default function AppointmentStepContent({
  activeStep,
  appointmentData,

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

  handleCategorySelect,
  handleServiceSelect,
  handleAdditionalServiceToggle,
  handleDateSelect,
  handleTimeSelect,
}) {
  if (activeStep === 0) {
    if (servicesLoading) {
      return (
        <p className="appointment-flow__message">Carregando categorias...</p>
      );
    }

    if (servicesError) {
      return (
        <div className="appointment-flow__error" role="alert">
          <p>Não foi possível carregar as categorias e os serviços.</p>

          <button
            type="button"
            onClick={refetch}
            className="appointment-flow__retry"
          >
            <FontAwesomeIcon icon={faRotateRight} />
            Tentar novamente
          </button>
        </div>
      );
    }

    return (
      <CategorySelection
        categories={categories}
        selectedCategoryId={appointmentData.category_id}
        onSelect={handleCategorySelect}
      />
    );
  }

  if (activeStep === 1) {
    if (servicesLoading) {
      return (
        <p className="appointment-flow__message">Carregando serviços...</p>
      );
    }

    if (servicesError) {
      return (
        <div className="appointment-flow__error" role="alert">
          <p>Não foi possível carregar os serviços.</p>

          <button
            type="button"
            onClick={refetch}
            className="appointment-flow__retry"
          >
            <FontAwesomeIcon icon={faRotateRight} />
            Tentar novamente
          </button>
        </div>
      );
    }

    return (
      <ServiceSelection
        services={services}
        selectedServiceId={appointmentData.service_id}
        onSelect={handleServiceSelect}
      />
    );
  }

  if (hasAdditionalServices && activeStep === 2) {
    return (
      <AdditionalServiceSelection
        services={additionalServices}
        selectedServiceIds={appointmentData.additional_service_ids}
        onToggle={handleAdditionalServiceToggle}
      />
    );
  }

  if (activeStep === dateStepIndex) {
    return (
      <div className="appointment-flow__date-time">
        <div className="appointment-flow__section">
          <h3 className="appointment-flow__section-title">
            Selecione uma data
          </h3>

          <DateSelection
            dates={dates}
            selectedDate={appointmentData.date}
            onSelect={handleDateSelect}
            isLoading={datesLoading}
            error={datesError}
          />
        </div>

        {appointmentData.date && (
          <div className="appointment-flow__section">
            <h3 className="appointment-flow__section-title">
              Horários disponíveis
            </h3>

            <TimeSelection
              slots={slots}
              selectedTime={appointmentData.time}
              onSelect={handleTimeSelect}
              isLoading={slotsLoading}
              error={slotsError}
            />
          </div>
        )}
      </div>
    );
  }

  if (activeStep === confirmationStepIndex) {
    if (!selectedCategory || !selectedService) return null;

    return (
      <AppointmentConfirmation
        appointmentData={appointmentData}
        category={selectedCategory}
        service={selectedService}
        additionalServices={selectedAdditionalServices}
        totalDuration={totalDuration}
        totalPrice={totalPrice}
      />
    );
  }

  return null;
}
