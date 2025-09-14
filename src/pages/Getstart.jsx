import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Facebook } from "lucide-react";

import Ring from "../context/Ring";
import { Link } from "react-router";

const Getstart = () => {
  return (
    <div className="min-h-screen bg-dark transition-colors duration-300">
      <div className="lg:flex h-screen overflow-hidden lg:flex-row-reverse lg:items-center lg:pr-5">
        {/* Left Side */}
        <Ring />

        {/* Right Side */}
        <div className="flex w-full justify-center items-center lg:w-[60%]">
          <motion.div
            className="flex flex-col justify-center items-center text-center h-screen w-fit px-4"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <motion.h1
              className="font-semibold text-2xl mb-4 text-primary text-light"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Let&apos;s Get Started
            </motion.h1>

            <motion.p
              className="font-light px-4 leading-7 mb-6 text-light"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Sign up or login to enjoy a fully <br className="lg:hidden" />{" "}
              digital experience <br className="lg:block hidden" /> in our
              restaurant.
            </motion.p>
            <Link to={"/sign-up"}>
              <motion.button
                className="btn bg-[#8370e4] rounded-xl text-white w-70 px-6 py-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.button>
            </Link>

            <div className="text-sm text-gray-400 mb-6 divider">or</div>

            <motion.button
              className="btn border border-gray-300 mb-3 rounded-xl text-primary w-70 px-6 py-2 bg-white/5 backdrop-blur-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Facebook className="h-5" /> Continue with Facebook
            </motion.button>

            <a href="http://localhost:8000/api/user/google">
              <motion.button
                className="btn border border-gray-300 bg-white/5 backdrop-blur-md rounded-xl text-primary w-70 px-6 py-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 533.5 544.3"
                  className="w-5 h-5 mr-2"
                >
                  <path
                    fill="#4285F4"
                    d="M533.5 278.4c0-17.4-1.4-34.2-4.1-50.4H272v95.3h146.9c-6.3 34.1-25.1 62.9-53.5 82.2v68h86.6c50.8-46.8 81.5-115.7 81.5-195.1z"
                  />
                  <path
                    fill="#34A853"
                    d="M272 544.3c72.7 0 133.7-24.1 178.3-65.4l-86.6-68c-24.1 16.2-54.9 25.6-91.7 25.6-70.5 0-130.3-47.6-151.6-111.3H30.1v69.8c44.7 88.4 136.3 149.3 241.9 149.3z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M120.4 325.2c-10.2-30.1-10.2-62.5 0-92.6v-69.8H30.1c-38.4 76.9-38.4 166.1 0 243l90.3-69.8z"
                  />
                  <path
                    fill="#EA4335"
                    d="M272 107.7c39.5-.6 77.4 13.6 106.2 39.9l79.2-79.2C412.7 23.3 343.9-1 272 0 166.4 0 74.8 60.9 30.1 149.3l90.3 69.8C141.7 155.3 201.5 107.7 272 107.7z"
                  />
                </svg>
                Continue with Google
              </motion.button>
            </a>

            <div className="fixed bottom-5 lg:bottom-10 w-full flex justify-center px-4">
              <Link to={"/home"}>
                <motion.button
                  className="font-light hover:underline"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sign up later
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Getstart;
