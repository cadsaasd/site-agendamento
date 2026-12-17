import { useState } from "react";
import {
  faLayerGroup,
  faScissors,
  faSliders,
  faCalendarDays,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";

import { useServices } from "../../../hooks/useServices";
import useAvailableDates from "../../../hooks/appointment/useAvailableDates";
import useAvailableSlots from "../../../hooks/appointment/useAvailableSlots";

const initialData = {
  category_id: null,
  service_id: null,
  additional_service_ids: [],
  date: null,
  time: null,
};

export default function useAppointmentFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const [appointmentData, setAppointmentData] = useState(initialData);

  const {
    categories,
    isLoading: servicesLoading,
    error: servicesError,
    refetch,
  } = useServices();

  // Selected category and services.
  const selectedCategory = categories.find(
    (category) => category.id === appointmentData.category_id,
  );

  const services = selectedCategory?.services ?? [];

  const selectedService = services.find(
    (service) => service.id === appointmentData.service_id,
  );

  const additionalServices = selectedService?.additionalServices ?? [];

  const selectedAdditionalServices = additionalServices.filter((service) =>
    appointmentData.additional_service_ids.includes(service.id),
  );

  const hasAdditionalServices = additionalServices.length > 0;

  const selectedServiceIds = selectedService
    ? [
        selectedService.id,
        ...selectedAdditionalServices.map((service) => service.id),
      ]
    : [];

  // Dynamic steps.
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

  // Calculate total duration and price.
  const totalDuration = calculateTotal(
    selectedService,
    selectedAdditionalServices,
    "durationMinutes",
  );

  const totalPrice = calculateTotal(
    selectedService,
    selectedAdditionalServices,
    "price",
  );

  // Availability.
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

  // Category selection.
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

  // Main service selection.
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

  // Additional service selection.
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

  // Date selection.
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

  // Time selection.
  const handleTimeSelect = (time) => {
    setAppointmentData((prev) => ({
      ...prev,
      time,
    }));
  };

  // Validate current step.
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

  // Navigation.
  const handleNext = () => {
    if (!isStepValid() || isLoading) return;

    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  // Appointment confirmation.
  const handleConfirm = () => {
    if (!isStepValid()) return;

    const payload = {
      service_id: appointmentData.service_id,
      additional_service_ids: appointmentData.additional_service_ids,
      date: appointmentData.date,
      time: appointmentData.time,
    };

    // TODO(API): Send payload to POST /api/appointments/.
    // TODO(API): Wait for Django response.
    // TODO(API): Handle scheduling conflicts and validation errors.
    // TODO(API): Close panel only after server confirmation.

    console.log("Appointment payload:", payload);
  };

  return {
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
  };
}

function calculateTotal(service, additionalServices, property) {
  if (!service) return 0;

  return [service, ...additionalServices].reduce(
    (total, item) => total + item[property],
    0,
  );
}
