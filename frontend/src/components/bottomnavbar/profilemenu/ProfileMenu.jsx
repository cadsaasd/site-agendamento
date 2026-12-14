import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faArrowRightFromBracket,
} from "@fortawesome/free-solid-svg-icons";

import "./ProfileMenu.css";

const ProfileMenu = ({ onLogout, onClose }) => {
  const handleLogout = () => {
    onClose?.();
    onLogout?.();
  };

  return (
    <>
      <Link to="/perfil" className="profile-menu__item" onClick={onClose}>
        <FontAwesomeIcon icon={faUser} aria-hidden="true" />
        <span>Meu perfil</span>
      </Link>

      <button
        type="button"
        className="profile-menu__item profile-menu__logout"
        onClick={handleLogout}
      >
        <FontAwesomeIcon icon={faArrowRightFromBracket} aria-hidden="true" />
        <span>Sair</span>
      </button>
    </>
  );
};

export default ProfileMenu;
