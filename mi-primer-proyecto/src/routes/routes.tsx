import { BrowserRouter, Routes, Route } from "react-router-dom";

/* SIDEBAR */
import { NavBar } from "../components/Navbar/Navbar";
import { NavItem } from "../components/Navbar/NavbarItem";

/* GENERAL */
import { Home } from "../pages/Home";
import { About } from "../pages/About";
import { Information } from "../pages/Information";
import { NotFound } from "../pages/NotFound";

const Layout: React.FC = () => {
  return (
    <section className="flex">
      <NavBar>
        <NavItem to="/home" text="Inicio" />
        <NavItem to="/about" text="About" />
        <NavItem to="/information" text="Information" />
      </NavBar>

      {/* RUTAS */}
      <Routes>
        {/* GENERALES */}
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/information" element={<Information />} />

        {/* NOT FOUND */}
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </section>
  );
};

const MyRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
};

export default MyRoutes;
