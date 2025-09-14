import React, { useState } from "react";
import Ring from "../context/Ring";
import { motion } from "framer-motion";
import Hand from "../assets/image/hand.png";
import { Eye, EyeOff } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router";
import axios from "axios";
import GlassBackButton from "../components/GlassBackButton";
import { useNotification } from "../components/NotificationProvider";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword((prev) => !prev);
  const navigate = useNavigate();
  const { showNotification } = useNotification();

 const handleSubmit = async (e) => {
  e.preventDefault();
  const userData = {
    name: e.target.name?.value,
    email: e.target.email?.value,
    password: e.target.password?.value,
  };

  try {
    const response = await axios.post(
      "http://localhost:8000/api/user/register",
      userData
    );

    if (response.data.message) {
      localStorage.setItem("email", userData.email);
      localStorage.setItem("name", userData.name);
      showNotification({
        type: "success",
        title: "Success!",
        message: response.data.message,
        duration: 3000,
      });
      navigate("/verify-otp");
    } else {
      showNotification({
        type: "error",
        title: "Error!",
        message: response.data?.message || "OTP was not sent.",
        duration: 3000,
      });
    }
  } catch (error) {
    console.error("Signup failed:", error.response?.data);

    const errors = error.response?.data?.errors;
    const singleMessage = "Something went wrong. Please try again later.";

    if (errors && Object.keys(errors).length > 0) {
      Object.values(errors).forEach((errItem, indexField) => {
        const messages = Array.isArray(errItem) ? errItem : [errItem];
        messages.forEach((msg, indexMsg) => {
          setTimeout(() => {
            showNotification({
              type: "error",
              title: "Error!",
              message: msg,
              duration: 4000,
            });
          }, (indexField * 500 + indexMsg * 500));
        });
      });
    } else if (singleMessage) {
      showNotification({
        type: "error",
        title: "Error!",
        message: singleMessage,
        duration: 4000,
      });
    } else {
      showNotification({
        type: "error",
        title: "Error!",
        message: "Something went wrong!",
        duration: 4000,
      });
    }
  }
};


  return (
    <>
      <div className="min-h-screen bg-dark transition-colors duration-300">
        <div className="lg:flex h-screen overflow-hidden lg:flex-row-reverse lg:items-center lg:pr-5">
          {/* Left Side */}
          <Ring />

          {/* Right Side */}
          <div className="flex w-full items-center h-screen lg:w-[60%]">
            <motion.div
              className="flex flex-col text-center w-full px-4"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              <motion.h1
                className="font-semibold lg:text-2xl text-center text-xl mb-4  text-light"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                Getting Started !{" "}
                <picture>
                  <img src={Hand} className="h-7 w-7 inline" alt="" />
                </picture>
              </motion.h1>

              <motion.p
                className="font-light px-4 leading-7 mb-6 text-light"
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                Look like you are new to us! Create <br className="lg:hidden" />
                an account for a <br className="hidden lg:block" />
                complete experience
              </motion.p>

              <p className="text-gray-500 text-sm mb-8">
                Already have an account?{" "}
                <Link
                  to="/sign-in"
                  className="text-blue-600 hover:text-blue-500 font-semibold focus:outline-none focus:underline"
                >
                  Sign in
                </Link>
              </p>

              <div className="flex justify-center items-center px-4">
                <form
                  className="w-full max-w-md space-y-6"
                  onSubmit={handleSubmit}
                >
                  {/* Name Input */}
                  <div>
                    <input
                      type="text"
                      id="name"
                      required
                      name="name"
                      placeholder="Name"
                      className="w-full pl-10 pr-4 py-3 text-sm sm:text-base rounded-2xl text-white bg-white/10 backdrop-blur-md placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <input
                      id="email"
                      type="email"
                      required
                      name="email"
                      placeholder="Email"
                      className="w-full pl-10 pr-4 py-3 text-sm sm:text-base rounded-2xl text-white bg-white/10 backdrop-blur-md placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                    />
                  </div>

                  {/* Password Input with Eye Toggle */}
                  <div className="relative">
                    <input
                      id="password"
                      required
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      name="password"
                      className="w-full pl-10 pr-10 py-3 text-sm sm:text-base rounded-2xl text-white bg-white/10 backdrop-blur-md placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                    />

                    {/* Eye Icon - Perfectly vertically centered */}
                    <div
                      onClick={togglePassword}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-white/70 hover:text-white transition flex items-center justify-center h-5 w-5"
                    >
                      {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-between pt-2">
                    <GlassBackButton />
                    <motion.button
                      type="submit"
                      className="w-full sm:w-auto bg-[#8370e4] rounded-xl text-white px-6 py-3 text-sm sm:text-base font-semibold shadow-md lg:w-70"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Sign Up
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
