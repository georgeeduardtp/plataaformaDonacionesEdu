import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import Home from "../pages/Home";
import MainLayout from "../layout/MainLayout";
import CampaignDetail from "../pages/CampaignDetail";
import Metricas from "../pages/auhtenticated/metricas";
import ProtectedRoute from "../components/ProtectedRoute";
import MisCampanas from "../pages/auhtenticated/misCampanas";
import CampanasDetalle from "../pages/auhtenticated/campanasDetalle";
import UnauthorizedPage from "../pages/UnauthorizedPage";
import PageNotFound from "../pages/PageNotFound";

export const router = createBrowserRouter([
  {
    path: "/login",element: <LoginPage />,
  },
  {
    path: "/unauthorized",element: <UnauthorizedPage />,
  },
    {
        element:<MainLayout/>,
        children:[
            {path:"/",element:<Home/>},
            {path:"/campaign/:id",element:<CampaignDetail/>},
        ]
    },
    {
        element:<MainLayout/>,
        children:[
            {
                path: "/panel",
                element: (
                    <ProtectedRoute>
                        <Metricas />
                    </ProtectedRoute>
                )
            },
            {
                path: "/mis-campanas",
                element: (
                    <ProtectedRoute>
                        <MisCampanas />
                    </ProtectedRoute>
                )
            },
            {path: "/mis-campanas/:id",element: (
                <ProtectedRoute>
                    <CampanasDetalle />
                </ProtectedRoute>
            )},
        ]
    },
    {
        path: "*",
        element: <PageNotFound />
    }
]);