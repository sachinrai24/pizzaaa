import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const token = query.get("token");
    const email = query.get("email");
    const name = query.get("name");
    if (token) {
      localStorage.setItem("authToken", token);
      localStorage.setItem("email", email);
      localStorage.setItem("name", name);
       setTimeout(() => navigate("/home"), 100);
    } else {
      alert("No token found!");
      navigate("/sign-in");
    }
  }, [navigate]);
}
