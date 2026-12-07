import BottomNavBarItem from "./BottomNavBarItem";
import bottomNavBarItems from "./bottomNavBarItems";

import "./BottomNavBar.css";

const BottomNavBar = () => {
  return (
    <nav className="bottom-navbar" aria-label="Navegação móvel">
      <div className="bottom-navbar__container">
        {bottomNavBarItems.map((item) => (
          <BottomNavBarItem key={item.id} item={item} />
        ))}
      </div>
    </nav>
  );
};

export default BottomNavBar;
