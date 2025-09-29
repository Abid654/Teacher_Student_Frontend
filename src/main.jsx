import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <>
    <App />
    <Toaster
      containerStyle={{ top: "80px" }}
      position="top-right"
      toastOptions={{
        success: {
          className: "toast-success",
        },
        error: {
          className: "toast-error",
        },
      }}
    />
  {/* </StrictMode> */}
  </>
);
