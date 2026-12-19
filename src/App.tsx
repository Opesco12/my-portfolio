import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";

import "./App.css";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

const Layout = () => (
  <div className="min-h-screen bg-cream text-ink">
    <Navbar />
    <div id="page-content">
      <div className="min-h-screen">
        <Outlet />
      </div>
      <Footer />
    </div>
  </div>
);

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={<Layout />}
          >
            <Route
              index
              element={<Home />}
            />
            <Route
              path="/projects"
              element={<Projects />}
            />
            <Route
              path="/projects/:project"
              element={<ProjectDetails />}
            />
            <Route
              path="*"
              element={<NotFound />}
            />
          </Route>
        </Routes>
        <Analytics />
      </Router>
    </MotionConfig>
  );
}

export default App;
