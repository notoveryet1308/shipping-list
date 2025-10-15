import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from "./App.tsx";
import "./index.css";
import CreateShippingOrder from "./pages/CreateShippingOrder.tsx";
import ViewShippingList from "./pages/ViewShippingList.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: CreateShippingOrder },
      { path: "list", Component: ViewShippingList },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);
