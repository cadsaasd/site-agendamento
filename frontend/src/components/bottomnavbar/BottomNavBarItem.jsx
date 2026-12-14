import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router-dom";

const BottomNavBarItem = ({ item, onClick, isExpanded, triggerRef }) => {
  const className = `bottom-navbar__item${
    item.featured ? " bottom-navbar__item--featured" : ""
  }`;

  const content = item.featured ? (
    <span className="bottom-navbar__featured-label">
      <FontAwesomeIcon icon={item.icon} aria-hidden="true" />
      <span>{item.label}</span>
    </span>
  ) : (
    <FontAwesomeIcon
      className="bottom-navbar__icon"
      icon={item.icon}
      aria-hidden="true"
    />
  );

  if (item.to) {
    return (
      <NavLink
        to={item.to}
        end
        className={({ isActive }) =>
          `${className}${isActive ? " bottom-navbar__item--active" : ""}`
        }
        aria-label={item.label}
      >
        {content}
      </NavLink>
    );
  }

  return (
    <button
      ref={triggerRef}
      className={className}
      type="button"
      onClick={onClick}
      aria-label={item.label}
      aria-expanded={isExpanded}
      aria-controls={item.id === "perfil" ? "profile-menu" : undefined}
    >
      {content}
    </button>
  );
};

export default BottomNavBarItem;
