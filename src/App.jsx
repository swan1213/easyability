import { Navigate, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import WaysToEarn from "./pages/WaysToEarn.jsx";
import GetStarted from "./pages/GetStarted.jsx";
import Rights from "./pages/Rights.jsx";
import Benefits from "./pages/Benefits.jsx";
import Tools from "./pages/Tools.jsx";
import Resources from "./pages/Resources.jsx";
import Book from "./pages/Book.jsx";
import Accessibility from "./pages/Accessibility.jsx";
import Contact from "./pages/Contact.jsx";
import Privacy from "./pages/Privacy.jsx";
import EasyRead from "./pages/EasyRead.jsx";
import BenefitsCheck from "./pages/BenefitsCheck.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="ways-to-earn" element={<WaysToEarn />} />
        <Route path="get-started" element={<GetStarted />} />
        <Route path="rights" element={<Rights />} />
        <Route path="benefits" element={<Benefits />} />
        <Route path="tools" element={<Tools />} />
        <Route path="resources" element={<Resources />} />
        <Route path="book" element={<Book />} />
        <Route path="accessibility" element={<Accessibility />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="easy-read" element={<EasyRead />} />
        <Route path="benefits-check" element={<BenefitsCheck />} />
        <Route path="join" element={<Navigate to="/book" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
