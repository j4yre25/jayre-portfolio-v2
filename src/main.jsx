import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/index.css";
import { ThemeProvider } from "./theme";
import Boot from "./Boot";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <Boot />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
