import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/auth/Home";
import About from "../pages/auth/About";
import Competitions from "../pages/auth/Competitions";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/about" element={<About />} />
         <Route path="/competition" element={<Competitions />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
