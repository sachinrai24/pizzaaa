import React, { useState } from "react";
import Ring from "../context/Ring";
import { motion } from "framer-motion";
import Hand from "../assets/image/hand.png";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword((prev) => !prev);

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
                className="font-semibold lg:text-2xl text-center text-xl mb-4 text-black text-light"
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
                Don&apos;t have an account?{" "}
                <Link
                  to="/sign-up"
                  className="text-blue-600 hover:text-blue-500 font-semibold focus:outline-none focus:underline"
                >
                  Sign up
                </Link>
              </p>

              <div className="flex justify-center items-center px-4">
                <form className="w-full max-w-md space-y-4">
                  {/* Email Input */}
                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full pl-10 pr-4 py-3 text-sm sm:text-base rounded-2xl text-white bg-white/10 backdrop-blur-md placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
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
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        className="w-full pl-10 pr-10 py-3 text-sm sm:text-base rounded-2xl text-white bg-white/10 backdrop-blur-md placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                      />

                      {/* Eye Icon - Perfectly vertically centered */}
                      <div
                        onClick={togglePassword}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-white/70 hover:text-white transition flex items-center justify-center h-5 w-5"
                      >
                        {showPassword ? (
                          <Eye size={20} />
                        ) : (
                          <EyeOff size={20} />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-center pt-2">
                    <motion.button
                      type="submit"
                      className="w-full sm:w-auto bg-[#8370e4] rounded-xl text-white px-6 py-3 text-sm sm:text-base font-semibold shadow-md lg:w-70"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Sign In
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
