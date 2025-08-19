import { motion } from "framer-motion";

const RotatingRingWithBalls = ({ size, speed, direction, delay, balls }) => {
  const rotate = direction === "clockwise" ? 360 : -360;

  return (
    <motion.div
      className="absolute rounded-full border border-[#5F4B8B] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
      style={{ width: `${size}px`, height: `${size}px` }}
      animate={{ rotate }}
      transition={{
        repeat: Infinity,
        ease: "linear",
        duration: speed,
        delay,
      }}
    >
      {balls.map((ball, index) => (
        <div
          key={index}
          className={`absolute w-3 h-3 rounded-full ${ball.color} shadow-md z-40`}
          style={ball.position}
        />
      ))}
    </motion.div>
  );
};

export default RotatingRingWithBalls;
