import "./NavBar.css";
import { Link } from "react-router-dom";
import ProfileDropdown from "./profiledropdown/ProfileDropdown";

function handleLogout() {
  return
}

const NavBar = () => {
  return (
    <header className="navbar glass-style">
      <nav className="navbar__container" aria-label="Navegação principal">
        <Link to="/" className="navbar__brand">
          Beauty & Care
        </Link>

        <div className="navbar__menu">
          <Link to="/" className="navbar__link">
            Início
          </Link>

          <a href="#agendamentos" className="navbar__link">
            Agendamentos
          </a>

          <ProfileDropdown onLogout={handleLogout} />
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
