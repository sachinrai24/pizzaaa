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
import Data from "../components/Api/Data";
import PrivateRoute from "../components/userAuth/PrivateRoute";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Getstart />} />
      <Route path="/sign-up" element={<Signup />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/verify-otp" element={<Otp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
      <Route path="/product/details" element={<PrivateRoute><Product /></PrivateRoute>} />
      <Route path="/cart" element={<PrivateRoute><CartPage /></PrivateRoute>} />
      <Route path="/orders" element={<PrivateRoute><Orders /></PrivateRoute>} />
      <Route path="/api/data" element={<PrivateRoute><Data /></PrivateRoute>} />

      {/* Redirect for unknown routes */}
      <Route path="*" element={<Navigate to="/sign-in" replace />} />
    </Routes>
  );
};

export default Router;
