import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),
      setTimeout(() => setPhase(2), 1200),
      setTimeout(() => setPhase(3), 2200),
      setTimeout(() => onComplete(), 3200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 3 && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] bg-background flex items-center justify-center overflow-hidden"
        >
          {/* Spotlight beams */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 1 ? 0.3 : 0 }}
            className="absolute inset-0"
          >
            <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-primary/40 via-primary/10 to-transparent rotate-[15deg] origin-top blur-xl" />
            <div className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-primary/40 via-primary/10 to-transparent -rotate-[15deg] origin-top blur-xl" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-full bg-gradient-to-b from-gold/30 via-gold/5 to-transparent blur-2xl" />
          </motion.div>

          {/* Film reel countdown circle */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{
              scale: phase >= 0 ? 1 : 0,
              rotate: 0,
            }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            className="relative"
          >
            {/* Outer ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-primary/30 flex items-center justify-center"
              style={{
                background: "radial-gradient(circle, hsl(var(--card)) 0%, hsl(var(--background)) 70%)",
              }}
            >
              {/* Film sprocket holes */}
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 rounded-full bg-primary/40"
                  style={{
                    transform: `rotate(${i * 30}deg) translateY(-90px)`,
                    transformOrigin: "center center",
                    top: "50%",
                    left: "50%",
                    marginTop: "-6px",
                    marginLeft: "-6px",
                  }}
                />
              ))}
            </motion.div>

            {/* Center content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <AnimatePresence mode="wait">
                {phase < 2 ? (
                  <motion.span
                    key="countdown"
                    initial={{ scale: 2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="font-display text-6xl md:text-8xl text-primary"
                  >
                    {phase === 0 ? "3" : "2"}
                  </motion.span>
                ) : (
                  <motion.div
                    key="logo"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 120 }}
                    className="text-center"
                  >
                    <span className="font-display text-4xl md:text-6xl tracking-wider text-foreground">
                      FUGINEZ<span className="text-gradient-red">12</span>
                    </span>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="font-display text-lg tracking-[0.4em] text-primary mt-2"
                    >
                      THE GRAND PREMIERE
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Cross lines (film leader) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 1 ? 0.15 : 0 }}
            className="absolute inset-0 pointer-events-none"
          >
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-0 left-1/2 w-px h-full bg-foreground/30" />
              <div className="absolute top-1/2 left-0 w-full h-px bg-foreground/30" />
            </div>
          </motion.div>

          {/* Film strip borders */}
          <div className="absolute top-0 left-0 right-0 h-8 flex gap-2 overflow-hidden">
            {[...Array(40)].map((_, i) => (
              <div key={i} className="w-4 h-5 mt-1.5 bg-primary/20 rounded-sm flex-shrink-0" />
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-8 flex gap-2 overflow-hidden">
            {[...Array(40)].map((_, i) => (
              <div key={i} className="w-4 h-5 mb-1.5 bg-primary/20 rounded-sm flex-shrink-0" />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
