
import { Route, Routes } from "react-router";
import Getstart from "../pages/Getstart";
import Signup from "../pages/Signup";
import Otp from "../pages/Otp";
import SignIn from "../pages/SignIn";
import ForgotPassword from "../pages/ForgetPassword";
import BottomNavigation from "../pages/navigation";
import Home from "../pages/Home";
import BottomNav from "../components/BottomNav";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Getstart />} />
      <Route path="/sign-up" element={<Signup />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/verify-otp" element={<Otp />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/home" element={<Home/>}/>
      <Route path="/nav" element={<BottomNav/>}/>
    </Routes>
  );
};

export default Router;
