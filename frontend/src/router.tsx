import { createBrowserRouter } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import CharacterSheetPage from "./pages/CharacterSheetPage";
import CharactersPage from "./pages/CharactersPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "characters",
        element: <CharactersPage />,
      },
      {
        path: "characters/:characterId",
        element: <CharacterSheetPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);