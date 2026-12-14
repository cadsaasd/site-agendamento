import BottomNavBarItem from "./BottomNavBarItem";
import bottomNavBarItems from "./bottomNavBarItems";

import "./BottomNavBar.css";

const BottomNavBar = ({ onLogout }) => {
  return (
    <nav className="bottom-navbar" aria-label="Navegação móvel">
      <div className="bottom-navbar__container">
        {bottomNavBarItems.map(
          ({ component: ItemComponent = BottomNavBarItem, ...item }) => (
            <ItemComponent key={item.id} item={item} onLogout={onLogout} />
          ),
        )}
      </div>
    </nav>
  );
};

export default BottomNavBar;
