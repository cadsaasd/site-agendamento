import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faClockRotateLeft,
  faArrowRightFromBracket,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

import "./ProfileDropdown.css";

function ProfileDropdown({ onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close the menu when clicking outside or pressing Escape.
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function handleLogout() {
    setIsOpen(false);
    onLogout?.();
  }

  return (
    <div
      ref={dropdownRef}
      className="profile-dropdown"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      {/* Main dropdown trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="profile-dropdown__trigger"
      >
        Perfil
        <FontAwesomeIcon
          icon={faChevronDown}
          className={`profile-dropdown__icon ${
            isOpen ? "profile-dropdown__icon--open" : ""
          }`}
        />
      </button>

      {/* Dropdown content */}
      <div
        className={`profile-dropdown__content ${
          isOpen
            ? "profile-dropdown__content--open"
            : "profile-dropdown__content--closed"
        }`}
      >
        <nav className="profile-dropdown__menu" aria-label="Profile menu">
          <Link
            to="/perfil"
            onClick={() => setIsOpen(false)}
            className="profile-dropdown__item"
          >
            <FontAwesomeIcon
              icon={faUser}
              className="profile-dropdown__item-icon"
            />
            Meu perfil
          </Link>

          <div className="profile-dropdown__divider" />

          <button
            type="button"
            onClick={handleLogout}
            className="profile-dropdown__logout"
          >
            <FontAwesomeIcon
              icon={faArrowRightFromBracket}
              className="profile-dropdown__item-icon"
            />
            Sair
          </button>
        </nav>
      </div>
    </div>
  );
}

export default ProfileDropdown;
