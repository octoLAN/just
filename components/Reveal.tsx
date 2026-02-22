import React, { useRef, useEffect } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  duration?: number;
}

export const Reveal: React.FC<RevealProps> = ({ 
    children, 
    width = "100%", 
    delay = 0.25,
    direction = "up",
    duration = 0.5
}) => {
  const hier_gucken = useRef(null);
  const sieht_man_es = useInView(hier_gucken, { once: true, margin: "-100px" });
  const mach_bewegung = useAnimation();

  // wenn sichtbar dann abspielen
  useEffect(() => {
    if (sieht_man_es) {
      mach_bewegung.start("visible");
    }
  }, [sieht_man_es, mach_bewegung]);

  // woher soll es kommen
  const hol_richtungen = () => {
      switch (direction) {
          case "up": return { hidden: { opacity: 0, y: 75 }, visible: { opacity: 1, y: 0 } };
          case "down": return { hidden: { opacity: 0, y: -75 }, visible: { opacity: 1, y: 0 } };
          case "left": return { hidden: { opacity: 0, x: -75 }, visible: { opacity: 1, x: 0 } };
          case "right": return { hidden: { opacity: 0, x: 75 }, visible: { opacity: 1, x: 0 } };
          default: return { hidden: { opacity: 0, y: 75 }, visible: { opacity: 1, y: 0 } };
      }
  };

  const BewegDing = motion.div as any;

  return (
    <div ref={hier_gucken} style={{ position: "relative", width, overflow: "visible" }}>
      <BewegDing
        variants={hol_richtungen()}
        initial="hidden"
        animate={mach_bewegung}
        transition={{ duration: duration, delay: delay, ease: "easeOut" }}
      >
        {children}
      </BewegDing>
    </div>
  );
};