"use client";

import { useRef } from "react";

const GlowCard = ({
  children,
  className = "",
  glowColor = "blue",
  size = "md",
  width,
  height,
  customSize = false,
}) => {
  const cardRef = useRef(null);

  const glowColorMap = {
    blue: { base: 220, spread: 200 },
    purple: { base: 280, spread: 300 },
    green: { base: 120, spread: 200 },
    red: { base: 0, spread: 200 },
    orange: { base: 30, spread: 200 },
  };

  const sizeMap = {
    sm: "w-48 h-64",
    md: "w-64 h-80",
    lg: "w-80 h-96",
  };

  const { base, spread } = glowColorMap[glowColor];

  const getSizeClasses = () => {
    if (customSize) {
      return "";
    }
    return sizeMap[size];
  };

  const getInlineStyles = () => {
    const baseStyles = {
      "--base": base,
      "--spread": spread,
      "--radius": "14",
      "--border": "3",
      "--backdrop": "hsl(0 0% 60% / 0.12)",
      "--backup-border": "var(--backdrop)",
      "--size": "200",
      "--outer": "1",
      "--border-size": "calc(var(--border, 2) * 1px)",
      "--spotlight-size": "calc(var(--size, 150) * 1px)",
      "--hue": "var(--base)",
      backgroundImage: `radial-gradient(
        circle at center,
        hsl(var(--hue, 210) 100% 70% / 0.15),
        transparent 70%
      )`,
      backgroundColor: "var(--backdrop, transparent)",
      backgroundSize: "cover",
      backgroundPosition: "center",
      border: "var(--border-size) solid var(--backup-border)",
      position: "relative",
    };

    if (width !== undefined) {
      baseStyles.width = typeof width === "number" ? `${width}px` : width;
    }
    if (height !== undefined) {
      baseStyles.height = typeof height === "number" ? `${height}px` : height;
    }
    return baseStyles;
  };

  return (
    <div
      ref={cardRef}
      data-glow
      style={getInlineStyles()}
      className={`
        ${getSizeClasses()}
        rounded-2xl 
        relative 
        shadow-[0_1rem_2rem_-1rem_black] 
        backdrop-blur-[5px]
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default GlowCard;
