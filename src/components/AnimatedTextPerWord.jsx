import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const AnimatedTextPerWord = ({ text, className = "", delay = 0, endColor = "#FFFFFF" }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0,
  });

  // Split text into words, preserving line breaks
  const lines = text.split('<br />').map(line => line.trim().split(' '));
  
  let wordIndex = 0;

  return (
    <div ref={ref} className={className}>
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="block">
          {line.map((word, wordInLineIndex) => {
            const currentWordIndex = wordIndex++;
            return (
              <motion.span
                key={`${lineIndex}-${wordInLineIndex}`}
                initial={{ 
                  opacity: 0,
                  color: "#FED541"
                }}
                animate={inView ? { 
                  opacity: [0, 1, 1],
                  color: ["#FED541", "#FED541", endColor]
                } : {
                  opacity: 0,
                  color: "#FED541"
                }}
                transition={{
                  duration: 0.6,
                  delay: delay + (currentWordIndex * 0.1),
                  ease: "easeInOut",
                  times: [0, 0.3, 1] // opacity completes at 50%, color starts changing at 50%
                }}
                className="inline-block mr-2"
              >
                {word}
              </motion.span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default AnimatedTextPerWord;