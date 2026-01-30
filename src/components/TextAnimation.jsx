import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const TextAnimation = ({ onComplete, className = "", openQuoteForm }) => {
  const [animationStep, setAnimationStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Start animation when component comes into view
  useEffect(() => {
    if (inView && !isAnimating) {
      startAnimation();
    }
  }, [inView]);

  const startAnimation = () => {
    setIsAnimating(true);
    
    // Animation sequence based on frame analysis
    const sequence = [
      { step: 1, delay: 0 },     // We Focus On (frames 1-8)
      { step: 2, delay: 800 },   // Conveyor Systems (frames 9-15)  
      { step: 3, delay: 1400 },  // Built for (frames 16-19)
      { step: 4, delay: 1700 },  // High-Capacity (frames 20-22)
      { step: 5, delay: 2200 },  // Mining & (frames 23-26)
      { step: 6, delay: 2500 },  // Industry (frames 27-29)
      { step: 7, delay: 3000 },  // Request Quote button (frames 30-35)
    ];

    sequence.forEach(({ step, delay }) => {
      setTimeout(() => {
        setAnimationStep(step);
        if (step === 7 && onComplete) {
          setTimeout(() => onComplete(), 500);
        }
      }, delay);
    });
  };

  return (
    <div ref={ref} className={`relative w-full h-full ${className}`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
        
        {/* "We Focus On" - Step 1 (frames 1-8) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: animationStep >= 1 ? 1 : 0,
            y: animationStep >= 1 ? 0 : 20
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-sm md:text-base mb-6 font-light tracking-wider"
        >
          We Focus On
        </motion.div>

        {/* Main heading container */}
        <div className="space-y-2 md:space-y-3 mb-8 max-w-4xl">
          
          {/* "Conveyor Systems" - Step 2 (frames 9-15) */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ 
              opacity: animationStep >= 2 ? 1 : 0,
              x: animationStep >= 2 ? 0 : -100
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
          >
            <span className="inline-block mr-4">Conveyor</span>
            <span className="inline-block">Systems</span>
          </motion.div>
          
          {/* "Built for High-Capacity" - Steps 3&4 (frames 16-22) */}
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={{ 
                opacity: animationStep >= 3 ? 1 : 0,
                x: animationStep >= 3 ? 0 : 50
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-block mr-4"
            >
              Built for
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={{ 
                opacity: animationStep >= 4 ? 1 : 0,
                x: animationStep >= 4 ? 0 : 50
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-block"
            >
              High-Capacity
            </motion.span>
          </div>
          
          {/* "Mining & Industry" - Steps 5&6 (frames 23-29) */}
          <div className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ 
                opacity: animationStep >= 5 ? 1 : 0,
                y: animationStep >= 5 ? 0 : 30
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-block mr-4"
            >
              Mining &
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ 
                opacity: animationStep >= 6 ? 1 : 0,
                y: animationStep >= 6 ? 0 : 30
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="inline-block"
            >
              Industry
            </motion.span>
          </div>
        </div>

        {/* Request Quote Button - Step 7 (frames 30-35) */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: animationStep >= 7 ? 1 : 0,
            scale: animationStep >= 7 ? 1 : 0.8
          }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={openQuoteForm}
          className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-8 py-3 rounded-md transition-colors duration-300 text-lg"
        >
          Request a Quote
        </motion.button>
      </div>
    </div>
  );
};

export default TextAnimation;