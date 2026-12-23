import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotateRight } from "@fortawesome/free-solid-svg-icons";

import CategorySelection from "./CategorySelection";
import ServiceSelection from "./ServiceSelection";
import AdditionalServiceSelection from "./AdditionalServiceSelection";
import DateSelection from "./DateSelection";
import TimeSelection from "./TimeSelection";
import AppointmentConfirmation from "./AppointmentConfirmation";

export default function AppointmentStepContent({ flow }) {
  const { currentStep, appointmentData, choose } = flow;
  const usesServices = currentStep === "category" || currentStep === "service";

  if (usesServices && flow.servicesLoading) {
    return <p className="appointment-flow__message">Carregando...</p>;
  }

  if (usesServices && flow.servicesError) {
    return (
      <div className="appointment-flow__error" role="alert">
        <p>Não foi possível carregar os serviços.</p>

        <button
          type="button"
          onClick={flow.refetch}
          className="appointment-flow__retry"
        >
          <FontAwesomeIcon icon={faRotateRight} />
          Tentar novamente
        </button>
      </div>
    );
  }

  switch (currentStep) {
    case "category":
      return (
        <CategorySelection
          categories={flow.categories}
          selectedCategoryId={appointmentData.category_id}
          onSelect={(id) => choose("category_id", id)}
        />
      );

    case "service":
      return (
        <ServiceSelection
          services={flow.services}
          selectedServiceId={appointmentData.service_id}
          onSelect={(id) => choose("service_id", id)}
        />
      );

    case "extras":
      return (
        <AdditionalServiceSelection
          services={flow.additionalServices}
          selectedServiceIds={appointmentData.additional_service_ids}
          onToggle={flow.toggleAdditionalService}
        />
      );

    case "datetime":
      return (
        <div className="appointment-flow__date-time">
          <div className="appointment-flow__section">
            <h3 className="appointment-flow__section-title">
              Selecione uma data
            </h3>

            <DateSelection
              dates={flow.dates}
              selectedDate={appointmentData.date}
              onSelect={(date) => choose("date", date)}
              isLoading={flow.datesLoading}
              error={flow.datesError}
            />
          </div>

          {appointmentData.date && (
            <div className="appointment-flow__section">
              <h3 className="appointment-flow__section-title">
                Horários disponíveis
              </h3>

              <TimeSelection
                slots={flow.slots}
                selectedTime={appointmentData.time}
                onSelect={(time) => choose("time", time)}
                isLoading={flow.slotsLoading}
                error={flow.slotsError}
              />
            </div>
          )}
        </div>
      );

    case "summary":
      if (!flow.selectedCategory || !flow.selectedService) return null;

      return (
        <AppointmentConfirmation
          appointmentData={appointmentData}
          category={flow.selectedCategory}
          service={flow.selectedService}
          additionalServices={flow.selectedAdditionalServices}
          totalDuration={flow.totalDuration}
          totalPrice={flow.totalPrice}
        />
      );

    default:
      return null;
  }
}
