import { Route, Routes, Navigate } from "react-router-dom";
import Getstart from "../pages/Getstart";
import Signup from "../pages/Signup";
import Otp from "../pages/Otp";
import SignIn from "../pages/SignIn";
import ForgotPassword from "../pages/ForgetPassword";
import Home from "../pages/Home";
import Product from "../pages/Product";
import Orders from "../pages/Orders";
import CartPage from "../components/CartPage";
import ToppingsCard from "../layouts/Topping";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Getstart />} />
      <Route path="/sign-up" element={<Signup />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/verify-otp" element={<Otp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/home" element={<Home/>}/>
      <Route path="/Product/details" element={<Product/>}/>
      <Route path="/cart" element={<CartPage/>}/>
      <Route path="/orders" element={<Orders/>}/>
    </Routes>
  );
};

export default Router;
