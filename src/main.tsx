import * as React from "react";
import { createRoot } from "react-dom/client";
import HajimiBattle from "./HajimiBattle";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HajimiBattle />
  </React.StrictMode>
);
