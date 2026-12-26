import { useState } from "react";
import {
  faLayerGroup,
  faScissors,
  faSliders,
  faCalendarDays,
  faClipboardCheck,
} from "@fortawesome/free-solid-svg-icons";

import { useServices } from "../../../hooks/useServices";
import {
  useAvailableDates,
  useAvailableSlots,
} from "../../../hooks/appointment/useAvailability";
import { createAppointment } from "../../../services/appointments";

const initialData = {
  category_id: null,
  service_id: null,
  additional_service_ids: [],
  date: null,
  time: null,
};

// Fields to reset when each choice changes.
const RESET = {
  category_id: {
    service_id: null,
    additional_service_ids: [],
    date: null,
    time: null,
  },
  service_id: { additional_service_ids: [], date: null, time: null },
  additional_service_ids: { date: null, time: null },
  date: { time: null },
  time: {},
};

export default function useAppointmentFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const [appointmentData, setAppointmentData] = useState(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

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
      id: "category",
      title: "Escolha uma categoria",
      description: "Selecione o tipo de procedimento desejado.",
      label: "Categoria",
      icon: faLayerGroup,
    },
    {
      id: "service",
      title: "Escolha seu serviço",
      description: "Selecione o serviço que deseja realizar.",
      label: "Serviço",
      icon: faScissors,
    },
    ...(hasAdditionalServices
      ? [
          {
            id: "extras",
            title: "Personalize seu serviço",
            description: "Escolha os serviços adicionais que deseja incluir.",
            label: "Personalizar",
            icon: faSliders,
          },
        ]
      : []),
    {
      id: "datetime",
      title: "Escolha data e horário",
      description: "Selecione uma data e um horário disponível.",
      label: "Data e horário",
      icon: faCalendarDays,
    },
    {
      id: "summary",
      title: "Confirme seu agendamento",
      description: "Confira os detalhes antes de finalizar.",
      label: "Resumo",
      icon: faClipboardCheck,
    },
  ];

  const currentStep = steps[activeStep].id;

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
  const availabilityIds = currentStep === "datetime" ? selectedServiceIds : [];

  const {
    data: dates,
    isLoading: datesLoading,
    error: datesError,
  } = useAvailableDates(availabilityIds);

  const {
    data: slots,
    isLoading: slotsLoading,
    error: slotsError,
  } = useAvailableSlots(appointmentData.date, availabilityIds);

  // Stores a choice and resets whatever depended on it.
  const choose = (field, value) => {
    setSubmitError(null);
    setAppointmentData((prev) =>
      prev[field] === value
        ? prev
        : { ...prev, ...RESET[field], [field]: value },
    );
  };

  const toggleAdditionalService = (serviceId) => {
    const ids = appointmentData.additional_service_ids;

    choose(
      "additional_service_ids",
      ids.includes(serviceId)
        ? ids.filter((id) => id !== serviceId)
        : [...ids, serviceId],
    );
  };

  // Only checks that the step is filled in. The backend validates.
  const canContinue = Boolean(
    {
      category: appointmentData.category_id,
      service: appointmentData.service_id,
      extras: true,
      datetime: appointmentData.time,
      summary: true,
    }[currentStep],
  );

  // Navigation.
  const handleNext = () => {
    if (!canContinue) return;
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setSubmitError(null);
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  // Submits and returns true if the backend accepted it.
  const handleConfirm = async () => {
    const payload = {
      service_id: appointmentData.service_id,
      additional_service_ids: appointmentData.additional_service_ids,
      date: appointmentData.date,
      time: appointmentData.time,
    };

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await createAppointment(payload);
      return true;
    } catch (error) {
      setSubmitError(error);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    activeStep,
    currentStep,
    steps,
    appointmentData,

    categories,
    services,
    additionalServices,
    selectedCategory,
    selectedService,
    selectedAdditionalServices,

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

    canContinue,
    isSubmitting,
    submitError,

    choose,
    toggleAdditionalService,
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
