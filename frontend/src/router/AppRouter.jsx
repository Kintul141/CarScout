import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { Login } from "../component/Login";
import Signup  from "../component/Signup";
import Erro404 from "../pages/Erro404";
import BuyerHome from "../component/User/Buyer/BuyerHome";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login/>,
  },
  { path: "/signup", element: <Signup></Signup> },
  { path: "*", element: <Erro404 /> },
  {path:"/buyerhome", element:<BuyerHome></BuyerHome>}
]);

const AppRouter = () => {
  return <RouterProvider router={router}></RouterProvider>;
};

export default AppRouter;
