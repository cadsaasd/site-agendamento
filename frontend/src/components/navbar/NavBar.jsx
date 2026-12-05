import "./NavBar.css";

const navigationItems = [
  { label: "Início", href: "#inicio" },
  { label: "Agendamentos", href: "#agendamentos" },
  { label: "Perfil", href: "#perfil" },
];

const NavBar = () => {
  return (
    <header className="navbar glass-style">
      <nav className="navbar__container" aria-label="Navegação principal">
        <a className="navbar__brand" href="#inicio">
          Beauty & Care
        </a>

        <div className="navbar__menu">
          {navigationItems.map((item) => (
            <a className="navbar__link" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
