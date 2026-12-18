import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { AppProvider } from "./context/productContext.jsx";
import { FilterProvider } from "./context/filterContext.jsx";
import { CartProvider } from "./context/cartContext.jsx";
import { ThemeProvider } from "./context/themeContext.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style/style.css";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <AppProvider>
      <CartProvider>
        <FilterProvider>
          <App  />
        </FilterProvider>
      </CartProvider>
    </AppProvider>
    </ThemeProvider>
  </StrictMode>
);
