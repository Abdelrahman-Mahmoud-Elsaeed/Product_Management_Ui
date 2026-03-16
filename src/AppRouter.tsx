import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

import { Home } from "./pages/Home";
import { Signup } from "./pages/Signup";
import { Login } from "./pages/Login";
import { Account } from "./pages/Account";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { Wishlist } from "./pages/Wishlist";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound"; 
import { TopHeader } from "./components/layout/TopHeader";
import { Nav } from "./components/layout/Nav";
import { Footer } from "./components/layout/Footer";
import { ProductDetails } from "./pages/ProductDetails";
import { AuthGuard } from "./guard/AuthGuard";
import { GuestGuard } from "./guard/GuestGuard";


const Layout = () => {
  return (
    <>
      <TopHeader />
      <Nav />
      <main>
        <Outlet /> 
      </main>
      <Footer />
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { path: "/", element: <Home /> },
      {
        element: <GuestGuard />,
        children: [
          { path: "signup", element: <Signup /> },
          { path: "login", element: <Login /> },
        ],
      },
      {
        element: <AuthGuard />,
        children: [
          { path: "account", element: <Account /> },
          { path: "checkout", element: <Checkout /> },
        ],
      },
      { path: "cart", element: <Cart /> },
      { path: "product/:id", element: <ProductDetails /> },
      { path: "wishlist", element: <Wishlist /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};