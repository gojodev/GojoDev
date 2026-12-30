import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import Background from "./components/Background";
import Nav from "./components/Nav";
import NotFound from "./components/NotFound";
import Footer from "./components/Footer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="min-h-screen">
      <Background />
      <Nav home="/" />
      <div className="relative z-10">
        <main>
          <NotFound />
        </main>
        <Footer />
      </div>
    </div>
  </StrictMode>
);
