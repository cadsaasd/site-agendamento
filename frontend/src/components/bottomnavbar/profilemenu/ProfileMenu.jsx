import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faArrowRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";

import "./ProfileMenu.css";

const ProfileMenu = ({ isOpen, onLogout, onClose }) => {
  return (
    <div
      id="profile-menu"
      className={`upward-panel ${
        isOpen ? "upward-panel--open" : "upward-panel--closed"
      } profile-menu`}
      aria-hidden={!isOpen}
    >
      {/* Profile option */}
      <Link
        to="/perfil"
        className="profile-menu__item"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
      >
        <FontAwesomeIcon icon={faUser} aria-hidden="true" />
        <span>Meu perfil</span>
      </Link>

      {/* Logout option */}
      <button
        type="button"
        className="profile-menu__item profile-menu__logout"
        onClick={onLogout}
        tabIndex={isOpen ? 0 : -1}
      >
        <FontAwesomeIcon icon={faArrowRightFromBracket} aria-hidden="true" />
        <span>Sair</span>
      </button>
    </div>
  );
};

export default ProfileMenu;
