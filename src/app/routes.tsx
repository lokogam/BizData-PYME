import { createBrowserRouter } from "react-router";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { Sales } from "./pages/Sales";
import { Reports } from "./pages/Reports";
import { UserAdmin } from "./pages/UserAdmin";
import { AccessDenied } from "./pages/AccessDenied";
import { Clients } from "./pages/Clients";
import { Inventory } from "./pages/Inventory";
import { Settings } from "./pages/Settings";
import { AIPredictive } from "./pages/AIPredictive";
import { TechnicalFlowDiagram } from "./pages/TechnicalFlowDiagram";
import { NavigationMap } from "./pages/NavigationMap";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/dashboard",
    Component: Dashboard,
  },
  {
    path: "/clientes",
    Component: Clients,
  },
  {
    path: "/inventario",
    Component: Inventory,
  },
  {
    path: "/ventas",
    Component: Sales,
  },
  {
    path: "/reportes",
    Component: Reports,
  },
  {
    path: "/usuarios",
    Component: UserAdmin,
  },
  {
    path: "/configuracion",
    Component: Settings,
  },
  {
    path: "/ia-predictiva",
    Component: AIPredictive,
  },
  {
    path: "/diagrama-tecnico",
    Component: TechnicalFlowDiagram,
  },
  {
    path: "/mapa-navegacion",
    Component: NavigationMap,
  },
  {
    path: "/acceso-denegado",
    Component: AccessDenied,
  },
]);