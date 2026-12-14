import { useEffect, useRef } from "react";

import "./UpwardPanel.css";

const UpwardPanel = ({
  id,
  isOpen,
  onClose,
  triggerRef,
  className = "",
  children,
}) => {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !onClose) return;

    const handleOutsideClick = (event) => {
      const clickedInsidePanel = panelRef.current?.contains(event.target);
      const clickedTrigger = triggerRef?.current?.contains(event.target);

      if (!clickedInsidePanel && !clickedTrigger) {
        onClose();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [isOpen, onClose, triggerRef]);

  const panelClasses = [
    "upward-panel",
    isOpen ? "upward-panel--open" : "upward-panel--closed",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={panelRef}
      id={id}
      className={panelClasses}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      {children}
    </div>
  );
};

export default UpwardPanel;
