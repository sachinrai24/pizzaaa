import { Route, Routes } from "react-router";
import { BrowserRouter } from "react-router-dom";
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
import Notification from "../pages/Notification";
import Offers from "../pages/Offers";
import AuthCallback from "../pages/AuthCallback";
import FoodLoader from "../components/FoodLoader";
import ResetPasswordPage from "../pages/ResetPasswordPage";

const Router = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/get-start" element={<Getstart />} />
      <Route path="/sign-up" element={<Signup />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/verify-otp" element={<Otp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
        <Route path="/load" element={<FoodLoader/>} />

      {/* Protected Routes */}
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/Product/details" element={<Product />} />
        <Route path="/carts" element={<Cart />} />
        <Route path="/menu" element={<ProductFilterPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notification/>} />
        <Route path="/offers" element={<Offers/>} />
      </Route>
    </Routes>
  );
};

export default Router;
