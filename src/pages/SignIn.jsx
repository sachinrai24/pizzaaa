import React, { useState } from "react";
import Ring from "../context/Ring";
import { motion } from "framer-motion";
import Hand from "../assets/image/hand.png";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import GlassBackButton from "../components/GlassBackButton";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const togglePassword = () => setShowPassword((prev) => !prev);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errorMessage) {
      setErrorMessage("");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setErrorMessage("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await axios.post(
        "http://localhost:8000/api/user/login",
        {
          email: formData.email,
          password: formData.password,
        }
      );

      if (response.data.message === "Login successful") {
        // Store token in localStorage
        localStorage.setItem("authToken", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        localStorage.setItem("user_id", response.data.user.id);

        // Redirect to admin dashboard or home page
        navigate("/");
      }
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);

      // Handle different error scenarios
      if (error.response?.status === 404) {
        setErrorMessage("User not found. Please check your email or sign up.");
      } else if (error.response?.status === 403) {
        setErrorMessage("Email not verified. Please verify your email first.");
      } else if (error.response?.status === 401) {
        setErrorMessage("Invalid password. Please try again.");
      } else {
        setErrorMessage(
          error.response?.data?.message || "Login failed. Please try again."
        );
      }
    } finally {
      setIsLoading(false);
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
                className="font-semibold lg:text-2xl text-center text-xl mb-4 text-light"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                Welcome Back!{" "}
                <picture>
                  <img src={Hand} className="h-7 w-7 inline" alt="Welcome" />
                </picture>
              </motion.h1>

              <motion.p
                className="font-light px-4 leading-7 mb-6 text-light"
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                Sign in to continue your journey with us
              </motion.p>

              {errorMessage && (
                <div className="mb-4 p-3 bg-red-500/20 text-red-300 rounded-lg text-sm">
                  {errorMessage}
                </div>
              )}

              <p className="text-gray-500 text-sm mb-8">
                Don&apos;t have an account?{" "}
                <Link
                  to="/sign-up"
                  className="text-blue-600 hover:text-blue-500 font-semibold focus:outline-none focus:underline"
                >
                  Sign up
                </Link>
              </p>

              <div className="flex justify-center items-center px-4">
                <form
                  className="w-full max-w-md space-y-4"
                  onSubmit={handleLogin}
                >
                  {/* Email Input */}
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 text-sm sm:text-base rounded-2xl text-white bg-white/10 backdrop-blur-md placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                      required
                    />
                  </div>

                  {/* Password Input with Eye Toggle */}

                  <div className="relative">
                    <p className="text-right text-sm text-gray-400 mb-2">
                      <Link
                        to="/forgot-password"
                        className="text-blue-600 hover:underline font-medium"
                      >
                        Forgot Password?
                      </Link>
                    </p>

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Password"
                      name="password"
                       value={formData.password}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-12 py-3 text-sm sm:text-base rounded-2xl text-white bg-white/10 backdrop-blur-md placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                    />

                    {/* Eye Icon - perfectly vertically centered */}
                    <button
                      type="button"
                      onClick={togglePassword}
                      className="absolute inset-y-0 top-7 right-3 flex items-center text-white/70 hover:text-white transition"
                    >
                      {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                    </button>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-between pt-2">
                    <GlassBackButton />
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      className="w-full sm:w-auto bg-[#8370e4] rounded-xl text-white px-6 py-3 text-sm sm:text-base font-semibold shadow-md lg:w-70 disabled:opacity-50 disabled:cursor-not-allowed"
                      whileHover={isLoading ? {} : { scale: 1.05 }}
                      whileTap={isLoading ? {} : { scale: 0.95 }}
                    >
                      {isLoading ? "Signing In..." : "Sign In"}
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

export default SignIn;
