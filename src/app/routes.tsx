import { createBrowserRouter } from "react-router";
import { Dashboard } from "./pages/Dashboard";
import { Grievance } from "./pages/Grievance";
import { Recognition } from "./pages/Recognition";
import { Layout } from "./components/Layout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "grievance", Component: Grievance },
      { path: "recognition", Component: Recognition },
    ],
  },
]);
