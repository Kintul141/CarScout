import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { Login } from "../component/Login";
import Signup  from "../component/Signup";
import Erro404 from "../pages/Erro404";
import BuyerHome from "../component/User/Buyer/BuyerHome";
import CarDetail from "../component/User/Buyer/CarDetail";
import ProtectedRoute from "../component/common/ProtectedRoute";
import BuyerChatPanel from "../component/User/Buyer/BuyerChatPanel";
import CompareCars from "../component/User/Buyer/CompareCars";
import SellerPage from "../component/User/Seller/SellerPage";
import SellerManage from "../component/User/Seller/SellerManage";
import SellerChatPanel from "../component/User/Seller/SellerChatPanel";
import AdminPage from "../component/Admin/AdminPage";
import AdminUsers from "../pages/AdminUsers";
import AdminCars from "../pages/AdminCars";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login/>,
  },
  { path: "/signup", element: <Signup></Signup> },
  {
    path: "/buyer",
    element: <ProtectedRoute allowedRoles={["buyer"]}><BuyerHome /></ProtectedRoute>
  },
  {
    path: "/buyer/cardetail/:id",
    element: <ProtectedRoute allowedRoles={["buyer"]}><CarDetail /></ProtectedRoute>
  },
  {
    path: "/buyer/chat",
    element: <ProtectedRoute allowedRoles={["buyer"]}><BuyerChatPanel /></ProtectedRoute>
  },
  {
    path: "/buyer/compare",
    element: <ProtectedRoute allowedRoles={["buyer"]}><CompareCars /></ProtectedRoute>
  },
  {
    path: "/seller",
    element: <ProtectedRoute allowedRoles={["seller"]}><SellerPage /></ProtectedRoute>
  },
  {
    path: "/seller/manage",
    element: <ProtectedRoute allowedRoles={["seller"]}><SellerManage /></ProtectedRoute>
  },
  {
    path: "/seller/chat",
    element: <ProtectedRoute allowedRoles={["seller"]}><SellerChatPanel /></ProtectedRoute>
  },
  {
    path: "/admin",
    element: <ProtectedRoute allowedRoles={["admin"]}><AdminPage /></ProtectedRoute>
  },
  {
    path: "/admin/users",
    element: <ProtectedRoute allowedRoles={["admin"]}><AdminUsers /></ProtectedRoute>
  },
  {
    path: "/admin/cars",
    element: <ProtectedRoute allowedRoles={["admin"]}><AdminCars /></ProtectedRoute>
  },
  { path: "*", element: <Erro404 /> }
]);

const AppRouter = () => {
  return <RouterProvider router={router}></RouterProvider>;
};

export default AppRouter;
