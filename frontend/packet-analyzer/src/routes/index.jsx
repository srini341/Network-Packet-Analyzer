import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import Dashboard from "../features/PacketAnalyzer/Dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
]);

export default router;
