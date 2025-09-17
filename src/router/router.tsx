import App from "../App.tsx";
import { createBrowserRouter } from "react-router";
import EntityDetails from "../components/EntityDetails.tsx";
import EntityList from "../components/EntityList.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <EntityList /> },
      { path: "/entity/:id", element: <EntityDetails /> },
    ],
  },
]);
