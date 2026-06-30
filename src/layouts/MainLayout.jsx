import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout() {
  const location = useLocation();

  const hiddenRoutes = [
    "/profile",
    "/search",
    "/interventions",
  ];

  const showNavbar = !hiddenRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0e27]">
      {showNavbar && <Navbar />}
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}