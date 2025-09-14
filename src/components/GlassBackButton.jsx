// GlassBackButton.jsx
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function GlassBackButton({
  children = "Back",
  className = "",
  fallbackTo = "/home", // if no history, navigate here
  ariaLabel = "Go back",
}) {
  const navigate = useNavigate();

  function handleBack() {
    // try history back, otherwise go to fallback
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(fallbackTo);
    }
  }

  return (
    <button
      onClick={handleBack}
      aria-label={ariaLabel}
      className={
        "inline-flex items-center gap-2 px-4 py-2 rounded-2xl font-medium " +
        "backdrop-blur-md bg-white/8 border border-white/20 shadow-md " +
        "hover:bg-white/12 active:scale-95 transition transform " +
        "text-white " +
        className
      }
    >
      <ArrowLeft className="w-4 h-4" />
      {children}
    </button>
  );
}
