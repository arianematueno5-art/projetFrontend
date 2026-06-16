import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  const location = useLocation();

  const hiddenRoutes = [
    "/profile",
    "/search",
    "/interventions",
  ];

  const showNavbar = !hiddenRoutes.includes(location.pathname);

  return (
    <>
      {showNavbar && <Navbar />}
      <Outlet />
    </>
  );
}