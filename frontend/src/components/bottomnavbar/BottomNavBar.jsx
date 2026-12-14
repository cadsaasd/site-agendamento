import { useRef, useState } from "react";

import BottomNavBarItem from "./BottomNavBarItem";
import bottomNavBarItems from "./bottomNavBarItems";
import ProfileMenu from "./profilemenu/ProfileMenu";

import "./BottomNavBar.css";

const BottomNavBar = ({ onLogout }) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const profileTriggerRef = useRef(null);

  const handleProfileClick = () => {
    setIsProfileMenuOpen((prev) => !prev);
  };

  const handleProfileClose = () => {
    setIsProfileMenuOpen(false);
  };

  return (
    <nav className="bottom-navbar" aria-label="Navegação móvel">
      <ProfileMenu
        isOpen={isProfileMenuOpen}
        onLogout={onLogout}
        onClose={handleProfileClose}
        triggerRef={profileTriggerRef}
      />

      <div className="bottom-navbar__container">
        {bottomNavBarItems.map((item) => (
          <BottomNavBarItem
            key={item.id}
            item={item}
            onClick={item.id === "perfil" ? handleProfileClick : undefined}
            isExpanded={item.id === "perfil" ? isProfileMenuOpen : undefined}
            triggerRef={item.id === "perfil" ? profileTriggerRef : undefined}
          />
        ))}
      </div>
    </nav>
  );
};

export default BottomNavBar;
