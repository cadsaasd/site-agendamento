import { Outlet } from "react-router-dom";
import NavBar from "../components/navbar/NavBar";
import BottomNavBar from "../components/bottomnavbar/BottomNavBar";

const MainLayout = () => {
  return (
    <>
      <NavBar />
      <Outlet />
      <BottomNavBar />
    </>
  );
};

export default MainLayout;
