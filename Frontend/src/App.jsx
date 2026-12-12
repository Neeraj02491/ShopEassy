import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import Home from "./pages/home.jsx";
import Login from "./pages/login.jsx";
import ProductDetails from "./pages/productDetails.jsx";
import Signup from "./pages/signup.jsx";
import AddProduct from "./admin/AddProduct.jsx";
import ProductList from "./admin/ProductList.jsx";
import EditProduct from "./admin/EditProduct.jsx";
import Navbar from "./components/Navbar.jsx";
import Cart from "./pages/cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import CheckoutAddress from "./pages/CheckoutAddress.jsx";
import Ordersucess from './pages/Ordersucess.jsx';
import AdminOrders from "./admin/AdminOrders.jsx";
import AdminUsers from "./admin/AdminUsers.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import Profile from "./pages/Profile.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";
import Footer from "./components/Footer.jsx";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer/>
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/products/:id", element: <ProductDetails /> },

      { path: "/admin/products", element: <ProductList /> },
      { path: "/admin/add", element: <AddProduct /> },
      { path: "/admin/products/edit/:id", element: <EditProduct /> },
      { path: "/cart", element: <Cart /> },
      { path: "/checkout-address", element: <CheckoutAddress /> },
      { path: "/checkout", element: <Checkout /> },
      { path: "/admin/orders", element: <AdminOrders /> },
      { path: "/admin/users", element: <AdminUsers /> },
      { path: "/admin", element: <AdminDashboard /> },
      { path: "/profile", element: <Profile /> },
    ]
  },
      { path: "/order-sucess/:id", element: <Ordersucess /> },
      {path: "/login", element: <Login />},
      {path: "/signup",element: <Signup />}


]);


export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}