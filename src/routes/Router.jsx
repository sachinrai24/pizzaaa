import { Route, Routes } from "react-router";
import PrivateRoute from "../components/userAuth/PrivateRoute";
import Getstart from "../pages/Getstart";
import Signup from "../pages/Signup";
import Otp from "../pages/Otp";
import SignIn from "../pages/SignIn";
import ForgotPassword from "../pages/ForgetPassword";
import Home from "../pages/Home";
import Product from "../pages/Product";
import CheckoutPage from "../layouts/CheckoutPage";
import Cart from "../pages/Cart";
import ProductFilterPage from "../pages/ProductFilterPage";
import Profile from "../pages/Profile";
import Offers from "../pages/Offers";
import Notification from "../pages/Notification"

const Router = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Getstart />} />
      <Route path="/sign-up" element={<Signup />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/verify-otp" element={<Otp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
       <Route path="/home" element={<Home />} />
        <Route path="/product/details/:id" element={<Product />} />
        <Route path="/carts" element={<Cart />} />
        <Route path="/menu" element={<ProductFilterPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/notifications" element={<Notification />} />

      {/* Protected Routes */}
      <Route element={<PrivateRoute />}>
       
       
      </Route>
    </Routes>
  );
};

export default Router;
