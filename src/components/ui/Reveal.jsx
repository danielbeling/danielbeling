import React from "react";
import { motion } from "framer-motion";
import { fadeUp, viewport } from "../utils/motion";

const Reveal = ({ as = "div", delay = 0, children, ...rest }) => {
  const Component = motion[as];

  return (
    <Component
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      custom={delay}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Reveal;
