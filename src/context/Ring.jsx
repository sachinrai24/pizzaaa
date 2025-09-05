import { useEffect, useState } from "react";

import Mobile from "../assets/image/Mobile.webp";
import RotatingRingWithBalls from "../components/RotatingRing";
import { motion } from "framer-motion";

const ringColors = [
  "bg-red-400",
  "bg-green-400",
  "bg-blue-400",
  "bg-yellow-400",
  "bg-pink-400",
  "bg-purple-400",
  "bg-orange-400",
  "bg-teal-400",
  "bg-indigo-400",
  "bg-cyan-400",
  "bg-lime-400",
  "bg-emerald-400",
  "bg-fuchsia-400",
  "bg-violet-400",
  "bg-rose-400",
  "bg-sky-400",
  "bg-amber-400",
];


const Ring = () => {
  const [ringsWithColors, setRingsWithColors] = useState([]);

  const rings = [
    {
      size: 328,
      speed: 16,
      direction: "clockwise",
      balls: [
        {
          position: { top: 0, left: "50%", transform: "translateX(-50%)" },
        },
        {
          position: { bottom: 0, left: "50%", transform: "translateX(-50%)" },
        },
      ],
    },
    {
      size: 240,
      speed: 8,
      direction: "counterclockwise",
      balls: [
        {
          position: { left: 0, top: "50%", transform: "translateY(-50%)" },
        },
        {
          position: { right: 0, top: "50%", transform: "translateY(-50%)" },
        },
      ],
    },
  ];

  useEffect(() => {
    const getRandomColor = () =>
      ringColors[Math.floor(Math.random() * ringColors.length)];

    const coloredRings = rings.map((ring) => ({
      ...ring,
      balls: ring.balls.map((ball) => ({
        ...ball,
        color: getRandomColor(),
      })),
    }));

    setRingsWithColors(coloredRings);
  }, []);

  if (!ringsWithColors.length) return null;
  return (
    <>
      <div className="hidden lg:block lg:w-[40%] w-full backdrop-blur-md backdrop-saturate-200 bg-[rgba(240,248,255,0.15)] border border-[rgba(255,255,255,0.125)] rounded-xl">
        <div className="hidden lg:flex justify-center items-center h-[95vh] relative">
          <div>
            <motion.img
              src={Mobile}
              alt="Mobile"
              className="h-40 z-50"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />

            {ringsWithColors.map((ring, index) => (
              <RotatingRingWithBalls key={index} {...ring} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Ring;
