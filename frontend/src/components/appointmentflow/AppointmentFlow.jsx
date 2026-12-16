import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
  faCheck,
  faXmark,
  faRotateRight,
  faLayerGroup,
  faScissors,
  faSliders,
  faCalendarDays,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";

import { useServices } from "../../hooks/useServices";
import useAvailableDates from "../../hooks/appointment/useAvailableDates";
import useAvailableSlots from "../../hooks/appointment/useAvailableSlots";

import AppointmentStepper from "./components/AppointmentStepper";
import CategorySelection from "./components/CategorySelection";
import ServiceSelection from "./components/ServiceSelection";
import AdditionalServiceSelection from "./components/AdditionalServiceSelection";
import DateSelection from "./components/DateSelection";
import TimeSelection from "./components/TimeSelection";
import AppointmentConfirmation from "./components/AppointmentConfirmation";

import "./AppointmentFlow.css";

const initialData = {
  category_id: null,
  service_id: null,
  additional_service_ids: [],
  date: null,
  time: null,
};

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

  // Find the selected category by its ID.
  const selectedCategory = categories.find(
    (category) => category.id === appointmentData.category_id,
  );

  // Services are already grouped by category.
  const services = selectedCategory?.services ?? [];

  // Find the selected main service.
  const selectedService = services.find(
    (service) => service.id === appointmentData.service_id,
  );

  // Available additional services for the selected main service.
  const additionalServices = selectedService?.additionalServices ?? [];

  // Find the selected additional services.
  const selectedAdditionalServices = additionalServices.filter((service) =>
    appointmentData.additional_service_ids.includes(service.id),
  );

  const hasAdditionalServices = additionalServices.length > 0;

  // Build the selected service list for availability requests.
  const selectedServiceIds = selectedService
    ? [
        selectedService.id,
        ...selectedAdditionalServices.map((service) => service.id),
      ]
    : [];

  // Dynamic steps: personalization only appears when additional services exist.
  const steps = [
    {
      title: "Escolha uma categoria",
      description: "Selecione o tipo de procedimento desejado.",
      label: "Categoria",
      icon: faLayerGroup,
    },
    {
      title: "Escolha seu serviço",
      description: "Selecione o serviço que deseja realizar.",
      label: "Serviço",
      icon: faScissors,
    },
    ...(hasAdditionalServices
      ? [
          {
            title: "Personalize seu serviço",
            description: "Escolha os serviços adicionais que deseja incluir.",
            label: "Personalizar",
            icon: faSliders,
          },
        ]
      : []),
    {
      title: "Escolha data e horário",
      description: "Selecione uma data e um horário disponível.",
      label: "Data e horário",
      icon: faCalendarDays,
    },
    {
      title: "Confirme seu agendamento",
      description: "Confira os detalhes antes de finalizar.",
      label: "Resumo",
      icon: faClipboardCheck,
    },
  ];

  const dateStepIndex = hasAdditionalServices ? 3 : 2;
  const confirmationStepIndex = dateStepIndex + 1;

  // Calculate the total duration and price.
  const totalDuration = selectedServicesDuration(
    selectedService,
    selectedAdditionalServices,
  );

  const totalPrice = selectedServicesPrice(
    selectedService,
    selectedAdditionalServices,
  );

  // Date and time availability considers all selected services.
  const {
    dates,
    isLoading: datesLoading,
    error: datesError,
  } = useAvailableDates(selectedServiceIds);

  const {
    slots,
    isLoading: slotsLoading,
    error: slotsError,
  } = useAvailableSlots(appointmentData.date, selectedServiceIds);

  // Handle category selection.
  const handleCategorySelect = (categoryId) => {
    setAppointmentData((prev) => {
      if (prev.category_id === categoryId) return prev;

      return {
        ...prev,
        category_id: categoryId,
        service_id: null,
        additional_service_ids: [],
        date: null,
        time: null,
      };
    });
  };

  // Handle main service selection.
  const handleServiceSelect = (serviceId) => {
    setAppointmentData((prev) => {
      if (prev.service_id === serviceId) return prev;

      return {
        ...prev,
        service_id: serviceId,
        additional_service_ids: [],
        date: null,
        time: null,
      };
    });
  };

  // Toggle an additional service.
  const handleAdditionalServiceToggle = (serviceId) => {
    setAppointmentData((prev) => {
      const isSelected = prev.additional_service_ids.includes(serviceId);

      const additionalServiceIds = isSelected
        ? prev.additional_service_ids.filter((id) => id !== serviceId)
        : [...prev.additional_service_ids, serviceId];

      return {
        ...prev,
        additional_service_ids: additionalServiceIds,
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
    if (activeStep === 0) {
      return Boolean(appointmentData.category_id && selectedCategory);
    }

    if (activeStep === 1) {
      return Boolean(appointmentData.service_id && selectedService);
    }

    if (hasAdditionalServices && activeStep === 2) {
      return appointmentData.additional_service_ids.every((id) =>
        additionalServices.some((service) => service.id === id),
      );
    }

    if (activeStep === dateStepIndex) {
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
    }

    if (activeStep === confirmationStepIndex) {
      return Boolean(
        selectedCategory &&
        selectedService &&
        appointmentData.date &&
        appointmentData.time,
      );
    }

    return false;
  };

  const isLoading =
    activeStep <= 1
      ? servicesLoading
      : activeStep === dateStepIndex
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
  const handleConfirm = () => {
    const payload = {
      service_id: appointmentData.service_id,
      additional_service_ids: appointmentData.additional_service_ids,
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
            selectedCategoryId={appointmentData.category_id}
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
        if (!hasAdditionalServices) {
          return null;
        }

        return (
          <AdditionalServiceSelection
            services={additionalServices}
            selectedServiceIds={appointmentData.additional_service_ids}
            onToggle={handleAdditionalServiceToggle}
          />
        );

      default:
        break;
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
            disabled={!isStepValid()}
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

function selectedServicesDuration(service, additionalServices) {
  if (!service) return 0;

  return [service, ...additionalServices].reduce(
    (total, item) => total + item.durationMinutes,
    0,
  );
}

function selectedServicesPrice(service, additionalServices) {
  if (!service) return 0;

  return [service, ...additionalServices].reduce(
    (total, item) => total + item.price,
    0,
  );
}

export default AppointmentFlow;
