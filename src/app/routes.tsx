import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { Catalog } from "./components/Catalog";
import { ServiceDetail } from "./components/ServiceDetail";
import { Contact } from "./components/Contact";
import { Favorites } from "./components/Favorites";
import { Admin } from "./components/Admin";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "catalogo", Component: Catalog },
      { path: "favoritos", Component: Favorites },
      { path: "gestion", Component: Admin },
      { path: "servicio/:id", Component: ServiceDetail },
      { path: "contacto", Component: Contact },
    ],
  },
]);
