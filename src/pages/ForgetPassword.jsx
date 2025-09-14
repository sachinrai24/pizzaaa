import { useState } from "react";
import { motion } from "framer-motion";
import Ring from "../context/Ring";
import Mailbox from "../assets/image/mailbox.webp";
import { Link, useNavigate } from "react-router";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8000/api/user/forgot-password", { email });


      if (response.data.success) {
        alert(response.data.message);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error(error);
      alert(error);
    }
  };

  return (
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
              className="font-semibold lg:text-2xl text-xl mb-4 text-light"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              What&apos;s your email?
              <picture>
                <img
                  src={Mailbox}
                  className="h-8 w-8 ml-3 inline"
                  alt={Mailbox}
                />
              </picture>
            </motion.h1>

            <motion.p
              className="font-light px-4 leading-7 mb-6 text-light"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              Enter your email below <br className="lg:hidden" />
              and we’ll send you a password reset link.
            </motion.p>

            <p className="text-gray-50 text-sm mb-8">
              Remember your password?{" "}
              <Link
                to="/sign-in"
                className="text-blue-600  hover:text-blue-500 font-semibold focus:outline-none focus:underline"
              >
                Sign in
              </Link>
            </p>

            <div className="flex justify-center items-center px-4">
              <form 
              method="post"
                className="w-full max-w-md space-y-6"
                onSubmit={handleSubmit}
              >
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full pl-10 pr-4 py-3 text-sm sm:text-base rounded-2xl text-white bg-white/10 backdrop-blur-md placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                  />
                </div>

                <div className="flex justify-center pt-2">
                  <motion.button
                    type="submit"
                    className="w-full sm:w-auto bg-[#8370e4] rounded-xl text-white px-6 py-3 text-sm sm:text-base font-semibold shadow-md lg:w-70"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Send Reset Link
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
