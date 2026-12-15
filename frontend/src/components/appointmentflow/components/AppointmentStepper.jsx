import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLayerGroup,
  faScissors,
  faCalendarDays,
  faClipboardCheck,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

import { AnimatePresence, motion } from "motion/react";

const steps = [
  { title: "Categoria", icon: faLayerGroup },
  { title: "Serviço", icon: faScissors },
  { title: "Data e horário", icon: faCalendarDays },
  { title: "Resumo", icon: faClipboardCheck },
];

function AppointmentStepper({ activeStep }) {
  const progress = (activeStep / (steps.length - 1)) * 100;

  return (
    <div className="appointment-stepper">
      <div className="appointment-stepper__track">
        <div
          className="appointment-stepper__progress"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="appointment-stepper__steps">
        {steps.map((step, index) => {
          const isActive = index === activeStep;
          const isCompleted = index < activeStep;

          return (
            <div key={step.title} className="appointment-stepper__item">
              <div
                className={[
                  "appointment-stepper__circle",
                  isActive && "appointment-stepper__circle--active",
                  isCompleted && "appointment-stepper__circle--completed",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={isActive ? "step" : undefined}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isCompleted ? "check" : "icon"}
                    initial={{
                      scale: 0,
                      rotate: -90,
                      opacity: 0,
                    }}
                    animate={{
                      scale: 1,
                      rotate: 0,
                      opacity: 1,
                    }}
                    exit={{
                      scale: 0,
                      rotate: 90,
                      opacity: 0,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 22,
                    }}
                  >
                    <FontAwesomeIcon icon={isCompleted ? faCheck : step.icon} />
                  </motion.span>
                </AnimatePresence>
              </div>

              <span
                className={[
                  "appointment-stepper__label",
                  (isActive || isCompleted) &&
                    "appointment-stepper__label--active",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {step.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AppointmentStepper;
