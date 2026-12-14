import { useRef } from "react";

import useDisclosure from "../../hooks/useDisclosure";

import BottomNavBarItem from "./BottomNavBarItem";
import UpwardPanel from "../ui/upwardpanel/UpwardPanel";

const BottomNavBarPanel = ({ item, children, panelClassName = "" }) => {
  const { isOpen, toggle, close } = useDisclosure();
  const triggerRef = useRef(null);

  const panelId = `${item.id}-panel`;

  return (
    <>
      <BottomNavBarItem
        item={item}
        onClick={toggle}
        isExpanded={isOpen}
        ariaControls={panelId}
        triggerRef={triggerRef}
      />

      <UpwardPanel
        id={panelId}
        isOpen={isOpen}
        onClose={close}
        triggerRef={triggerRef}
        className={panelClassName}
      >
        {typeof children === "function" ? children(close) : children}
      </UpwardPanel>
    </>
  );
};

export default BottomNavBarPanel;
