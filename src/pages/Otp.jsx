import React, { useState, useRef, useEffect } from "react";
import Ring from "../context/Ring";
import { motion } from "framer-motion";
import Voltage from "../assets/image/voltage.png";
import { useNavigate } from "react-router";
import axios from "axios";
import { useNotification } from "../components/NotificationProvider";

const Otp = () => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [timeLeft, setTimeLeft] = useState(0);
  const [canResend, setCanResend] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const handleSubmit = async () => {
    const otpCode = otp.join("");
    const email = localStorage.getItem("email");

    // Check if OTP is complete
    if (otpCode.length !== 6) {
      setErrorMessage("Please enter a complete 6-digit OTP");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await axios.post(
        "http://localhost:8000/api/user/verify-otp",
        {
          email: email,
          otp: otpCode,
        }
      );

      if (response.data.message) {
        showNotification({
          type: "success",
          title: "success!",
          message: response.data.message,
          duration: 5000,
        });
        localStorage.removeItem("otpEndTime");
        navigate("/sign-in");
      }
    } catch (error) {
      console.error(
        "OTP verification failed:",
        error.response?.data || error.message
      );
      setErrorMessage(
        error.response?.data?.message || "OTP verification failed! Try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-submit when all OTP fields are filled
  useEffect(() => {
    if (otp.every((digit) => digit !== "")) {
      handleSubmit();
    }
  }, [otp]);

  // Countdown effect
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setCanResend(true);
    }
  }, [timeLeft]);

  const handleChange = (el, index) => {
    if (!/^\d?$/.test(el.value)) {
      el.value = "";
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = el.value;
    setOtp(newOtp);

    // Auto-focus to next input
    if (el.value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        // Move to previous input if current is empty
        inputRefs.current[index - 1]?.focus();
      } else {
        // Clear current input
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pasteData)) return;

    const newOtp = [...otp];
    pasteData.split("").forEach((digit, i) => {
      if (i < 6) newOtp[i] = digit;
    });
    setOtp(newOtp);

    // Focus on the last input
    const lastIndex = Math.min(pasteData.length - 1, 5);
    inputRefs.current[lastIndex]?.focus();
  };

  const handleResend = async () => {
    if (!canResend) return;

    const email = localStorage.getItem("email");
    if (!email) {
      setErrorMessage("Email not found. Please try registering again.");
      return;
    }

    try {
      setCanResend(false);
      const response = await axios.post(
        "http://localhost:8000/api/user/resend-otp",
        { email }
      );

      if (response.data.message) {
        // Start 2-minute countdown
        const endTime = Date.now() + 2 * 60 * 1000;
        localStorage.setItem("otpEndTime", endTime);
        setTimeLeft(120);
        setCanResend(false);
        setErrorMessage("");
        alert("New OTP sent successfully!");
      }
    } catch (error) {
      console.error("Resend failed:", error.response?.data || error.message);
      setErrorMessage(
        error.response?.data?.message || "Failed to resend OTP. Try again."
      );
      setCanResend(true);
    }
  };

  // Format seconds to mm:ss
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Initialize timer from localStorage
  useEffect(() => {
    const savedEndTime = localStorage.getItem("otpEndTime");
    if (savedEndTime) {
      const remaining = Math.floor((savedEndTime - Date.now()) / 1000);
      if (remaining > 0) {
        setTimeLeft(remaining);
        setCanResend(false);
      } else {
        localStorage.removeItem("otpEndTime");
      }
    }
  }, []);

  useEffect(() => {
    if (errorMessage) {
      showNotification({
        type: "error",
        title: "Error!",
        message: errorMessage,
        duration: 5000,
      });
    }
  }, [errorMessage]);

  // Get masked email from localStorage
  const getMaskedEmail = () => {
    const email = localStorage.getItem("email") || "";
    if (!email) return "your email";

    const [username, domain] = email.split("@");
    if (username.length <= 2) return `***@${domain}`;

    return `${username[0]}***${username.slice(-1)}@${domain}`;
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
              className="font-semibold lg:text-2xl text-center text-xl mb-4 text-light"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Verify Code!{" "}
              <picture>
                <img src={Voltage} className="h-8 w-8 inline" alt="⚡" />
              </picture>
            </motion.h1>

            <motion.p
              className="font-light px-4 leading-7 mb-10 text-light"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              We just sent a 6-digit verification code to {getMaskedEmail()}.
              <br className="hidden lg:block md:block" />
              Please enter the code in the box below to continue.
            </motion.p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              {/* OTP Input Fields */}
              <div
                className="flex justify-center gap-2 sm:gap-3 mb-8"
                onPaste={handlePaste}
              >
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => (inputRefs.current[i] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(e.target, i)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                    onFocus={(e) => e.target.select()}
                    className="w-10 sm:w-12 h-12 sm:h-14 text-center text-xl font-semibold bg-white/10 text-white rounded-lg backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-[#8370e4] transition-colors"
                  />
                ))}
              </div>

              {/* Countdown & Resend */}
              <p className="text-gray-500 text-sm mb-8">
                Didn&apos;t receive a code?{" "}
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={!canResend}
                  className={`font-semibold focus:outline-none focus:underline ${
                    canResend
                      ? "text-blue-500 hover:text-blue-400"
                      : "text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {canResend
                    ? "Resend code"
                    : `Resend in ${formatTime(timeLeft)}`}
                </button>
              </p>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-[#8370e4] rounded-xl text-white px-6 py-3 text-sm sm:text-base font-semibold shadow-md lg:w-70 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
              >
                {isSubmitting ? "Verifying..." : "Verify Code"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Otp;
