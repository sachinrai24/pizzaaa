
import { Route, Routes } from "react-router";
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
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/fillter" element={<ProductFilterPage/>}/>
      <Route path="/checkout" element={<CheckoutPage/>}/>
    </Routes>
  );
};

export default Router;
