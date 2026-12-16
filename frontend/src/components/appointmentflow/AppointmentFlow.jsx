import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
  faCheck,
  faXmark,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";

import { useServices } from "../../hooks/useServices";
import useAvailableDates from "../../hooks/appointment/useAvailableDates";
import useAvailableSlots from "../../hooks/appointment/useAvailableSlots";

import AppointmentStepper from "./components/AppointmentStepper";
import CategorySelection from "./components/CategorySelection";
import ServiceSelection from "./components/ServiceSelection";
import DateSelection from "./components/DateSelection";
import TimeSelection from "./components/TimeSelection";
import AppointmentConfirmation from "./components/AppointmentConfirmation";

import "./AppointmentFlow.css";

const initialData = {
  category_slug: null,
  service_id: null,
  date: null,
  time: null,
};

const steps = [
  {
    title: "Escolha uma categoria",
    description: "Selecione o tipo de procedimento desejado.",
  },
  {
    title: "Escolha seu serviço",
    description: "Selecione o serviço que deseja realizar.",
  },
  {
    title: "Escolha data e horário",
    description: "Selecione uma data e um horário disponível.",
  },
  {
    title: "Confirme seu agendamento",
    description: "Confira os detalhes antes de finalizar.",
  },
];

function AppointmentFlow({ onClose }) {
  const [activeStep, setActiveStep] = useState(0);
  const [appointmentData, setAppointmentData] = useState(initialData);

  // Categories and services shared with the landing page.
  const {
    categories,
    isLoading: servicesLoading,
    error: servicesError,
    refetch,
  } = useServices();

  // Find the selected category by its slug.
  const selectedCategory = categories.find(
    (category) => category.id === appointmentData.category_slug,
  );

  // Services are already grouped by category.
  const services = selectedCategory?.services ?? [];

  // Find the selected service by its ID.
  const selectedService = services.find(
    (service) => service.id === appointmentData.service_id,
  );

  // Date and time availability.
  const {
    dates,
    isLoading: datesLoading,
    error: datesError,
  } = useAvailableDates(appointmentData.service_id);

  const {
    slots,
    isLoading: slotsLoading,
    error: slotsError,
  } = useAvailableSlots(appointmentData.date, appointmentData.service_id);

  // Handle category selection.
  const handleCategorySelect = (categorySlug) => {
    setAppointmentData((prev) => {
      if (prev.category_slug === categorySlug) return prev;

      return {
        ...prev,
        category_slug: categorySlug,
        service_id: null,
        date: null,
        time: null,
      };
    });
  };

  // Handle service selection.
  const handleServiceSelect = (serviceId) => {
    setAppointmentData((prev) => {
      if (prev.service_id === serviceId) return prev;

      return {
        ...prev,
        service_id: serviceId,
        date: null,
        time: null,
      };
    });
  };

  // Handle date selection.
  const handleDateSelect = (date) => {
    setAppointmentData((prev) => {
      if (prev.date === date) return prev;

      return {
        ...prev,
        date,
        time: null,
      };
    });
  };

  // Handle time selection.
  const handleTimeSelect = (time) => {
    setAppointmentData((prev) => ({
      ...prev,
      time,
    }));
  };

  // Validate the current step.
  const isStepValid = () => {
    switch (activeStep) {
      case 0:
        return Boolean(appointmentData.category_slug && selectedCategory);

      case 1:
        return Boolean(appointmentData.service_id && selectedService);

      case 2:
        return (
          Boolean(
            appointmentData.date &&
            dates.includes(appointmentData.date) &&
            appointmentData.time &&
            slots.includes(appointmentData.time),
          ) &&
          !datesLoading &&
          !slotsLoading &&
          !datesError &&
          !slotsError
        );

      case 3:
        return Boolean(
          selectedCategory &&
          selectedService &&
          appointmentData.date &&
          appointmentData.time,
        );

      default:
        return false;
    }
  };

  const isLoading =
    activeStep <= 1
      ? servicesLoading
      : activeStep === 2
        ? datesLoading || (Boolean(appointmentData.date) && slotsLoading)
        : false;

  // Proceed only when the current step is valid.
  const handleNext = () => {
    if (!isStepValid() || isLoading) return;

    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  // Demo confirmation.
  // The summary step does not require a new selection or card interaction.
  const handleConfirm = () => {
    const payload = {
      service_id: appointmentData.service_id,
      date: appointmentData.date,
      time: appointmentData.time,
    };

    // TODO(API): Send the payload to POST /api/appointments/.
    // TODO(API): Wait for the Django response.
    // TODO(API): Handle scheduling conflicts and validation errors.
    // TODO(API): Close the panel only after server confirmation.

    console.log("Appointment payload:", payload);
  };

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        if (servicesLoading) {
          return (
            <p className="appointment-flow__message">
              Carregando categorias...
            </p>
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
            selectedCategorySlug={appointmentData.category_slug}
            onSelect={handleCategorySelect}
          />
        );

      case 1:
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

      case 2:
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

      case 3:
        if (!selectedCategory || !selectedService) return null;

        return (
          <AppointmentConfirmation
            appointmentData={appointmentData}
            category={selectedCategory}
            service={selectedService}
          />
        );

      default:
        return null;
    }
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

        <AppointmentStepper activeStep={activeStep} />
      </header>

      <main className="appointment-flow__content">{renderStep()}</main>

      <footer className="appointment-flow__footer">
        <button
          type="button"
          onClick={handleBack}
          disabled={activeStep === 0}
          className="appointment-flow__button appointment-flow__button--outline"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
          Voltar
        </button>

        <span className="appointment-flow__step-count">
          {activeStep + 1} de {steps.length}
        </span>

        {activeStep === steps.length - 1 ? (
          <button
            type="button"
            onClick={handleConfirm}
            disabled={false}
            className="appointment-flow__button appointment-flow__button--primary appointment-flow__button--confirm"
          >
            Concluir
            <FontAwesomeIcon icon={faCheck} />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            disabled={!isStepValid() || isLoading}
            className="appointment-flow__button appointment-flow__button--primary"
          >
            Continuar
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        )}
      </footer>
    </div>
  );
}

export default AppointmentFlow;
