import { useRef } from "react";

import useDisclosure from "../../hooks/useDisclosure";

import BottomNavBarItem from "./BottomNavBarItem";
import bottomNavBarItems from "./bottomNavBarItems";
import ProfileMenu from "./profilemenu/ProfileMenu";

import "./BottomNavBar.css";

const BottomNavBar = ({ onLogout }) => {
  const { isOpen, toggle, close } = useDisclosure();

  const profileTriggerRef = useRef(null);

  return (
    <nav className="bottom-navbar" aria-label="Navegação móvel">
      <ProfileMenu
        isOpen={isOpen}
        onLogout={onLogout}
        onClose={close}
        triggerRef={profileTriggerRef}
      />

      <div className="bottom-navbar__container">
        {bottomNavBarItems.map((item) => (
          <BottomNavBarItem
            key={item.id}
            item={item}
            onClick={item.id === "perfil" ? toggle : undefined}
            isExpanded={item.id === "perfil" ? isOpen : undefined}
            triggerRef={item.id === "perfil" ? profileTriggerRef : undefined}
          />
        ))}
      </div>
    </nav>
  );
};

export default BottomNavBar;
