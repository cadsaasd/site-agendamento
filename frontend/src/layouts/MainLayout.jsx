import { Outlet } from "react-router-dom";

import NavBar from "../components/navbar/NavBar";
import BottomNavBar from "../components/bottomnavbar/BottomNavBar";
import { ServicesProvider } from "../contexts/services/ServicesProvider";

const MainLayout = () => {
  return (
    <ServicesProvider>
      <NavBar />
      <Outlet />
      <BottomNavBar />
    </ServicesProvider>
  );
};

export default MainLayout;
