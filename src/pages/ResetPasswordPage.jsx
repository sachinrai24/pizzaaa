import { useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import GlassBackButton from "../components/GlassBackButton";
import { Eye, EyeOff } from "lucide-react";
import Hand from "../assets/image/hand.png";
import Ring from "../context/Ring";

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // get token & email from URL
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const togglePassword = () => setShowPassword(!showPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("❌ Passwords do not match!");
      return;
    }
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:8000/api/user/reset-password", {
        email,
        token,
        password,
        password_confirmation: confirmPassword,
      });

      if (res.data.success) {
        setMessage("✅ Password reset successful! Redirecting...");
        setTimeout(() => navigate("/sign-in"), 2000);
      } else {
        setMessage(res.data.message);
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const isMismatch = confirmPassword && password !== confirmPassword;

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
              className="font-semibold lg:text-2xl text-center text-xl mb-4 text-light"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Reset Password{" "}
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
              Enter your new password below <br /> to reset your account.
            </motion.p>

            <p className="text-gray-500 text-sm mb-8">
              Remembered your password?{" "}
              <Link
                to="/sign-in"
                className="text-blue-600 hover:text-blue-500 font-semibold focus:outline-none focus:underline"
              >
                Sign in
              </Link>
            </p>

            {message && (
              <p className="mb-4 text-sm text-red-400 font-semibold">{message}</p>
            )}

            <div className="flex justify-center items-center px-4">
              <form
                className="w-full max-w-md space-y-6"
                onSubmit={handleSubmit}
              >
                {/* Password Input */}
                <div className="relative">
                  <input
                    id="password"
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="New Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 text-sm sm:text-base rounded-2xl text-white bg-white/10 backdrop-blur-md placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
                  />
                  <div
                    onClick={togglePassword}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-white/70 hover:text-white transition flex items-center justify-center h-5 w-5"
                  >
                    {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="relative">
                  <input
                    id="confirmPassword"
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full pl-10 pr-10 py-3 text-sm sm:text-base rounded-2xl text-white bg-white/10 backdrop-blur-md placeholder-white/60 focus:outline-none ${
                      isMismatch
                        ? "focus:ring-2 focus:ring-red-500"
                        : "focus:ring-2 focus:ring-white/30"
                    }`}
                  />
                  <div
                    onClick={togglePassword}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-white/70 hover:text-white transition flex items-center justify-center h-5 w-5"
                  >
                    {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                  </div>
                  {isMismatch && (
                    <p className="absolute text-red-400 text-xs mt-1 left-2">
                      ❌ Passwords do not match
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="flex justify-between pt-2">
                  <GlassBackButton />
                  <motion.button
                    type="submit"
                    disabled={loading || isMismatch}
                    className={`w-full sm:w-auto rounded-xl text-white px-6 py-3 text-sm sm:text-base font-semibold shadow-md lg:w-70 ${
                      loading || isMismatch
                        ? "bg-gray-500 cursor-not-allowed"
                        : "bg-[#8370e4] hover:scale-105"
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    {loading ? "Resetting..." : "Reset Password"}
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
