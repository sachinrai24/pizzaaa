import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const PrivateRoute = ({ children }) => {
  const location = useLocation();
  const [authorized, setAuthorized] = useState(null); // null = not checked yet

  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      // No token → redirect immediately
      setAuthorized(false);
      return;
    }

    // Verify token with backend
    axios
      .get("http://localhost:8000/api/user/verify-token", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (res.data.valid) {
          setAuthorized(true); // token valid
        } else {
          setAuthorized(false); // token invalid
        }
      })
      .catch(() => setAuthorized(false)); // any error → unauthorized
  }, []);

  // While checking, render nothing (no loading screen)
  if (authorized === null) return null;

  // If not authorized → redirect to sign-in
  if (!authorized) return <Navigate to="/sign-in" state={{ from: location }} replace />;

  // Authorized → render child components or Outlet
  return children ? children : <Outlet />;
};

export default PrivateRoute;
