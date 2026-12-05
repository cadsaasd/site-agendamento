import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faComment,
  faHouse,
  faUser,
} from "@fortawesome/free-regular-svg-icons";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import "./BottomNavBar.css";

const bottomNavigationItems = [
  { id: "inicio", label: "Início", icon: faHouse, active: true },
  { id: "agendamentos", label: "Agendamentos", icon: faCalendarCheck },
  { id: "agendar", label: "Agendar", icon: faPlus, featured: true },
  { id: "mensagens", label: "Mensagens", icon: faComment },
  { id: "perfil", label: "Perfil", icon: faUser },
];

const BottomNavBar = () => {
  return (
    <nav className="bottom-navbar" aria-label="Navegação móvel">
      <div className="bottom-navbar__container">
        {bottomNavigationItems.map((item) => (
          <button
            className={`bottom-navbar__item${
              item.featured ? " bottom-navbar__item--featured" : ""
            }${item.active ? " bottom-navbar__item--active" : ""}`}
            type="button"
            key={item.id}
            aria-label={item.label}
          >
            {item.featured ? (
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
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavBar;
