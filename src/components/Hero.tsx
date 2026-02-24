import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users } from "lucide-react";
import { useRef } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -80]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden film-grain">
      {/* Parallax Background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src={heroBg}
          alt="Red carpet premiere"
          className="w-full h-full object-cover opacity-60 scale-110"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        <div className="absolute inset-0 spotlight" />
      </motion.div>

      {/* Animated spotlight beams */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          className="absolute top-0 w-32 h-full bg-gradient-to-r from-transparent via-primary/5 to-transparent -skew-x-12"
        />
        <motion.div
          animate={{ x: ["200%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
          className="absolute top-0 w-24 h-full bg-gradient-to-r from-transparent via-gold/5 to-transparent skew-x-12"
        />
      </div>

      {/* Content with parallax */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 container mx-auto px-4 text-center pt-20"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-primary font-display text-xl md:text-2xl tracking-[0.3em] mb-4"
        >
          MARCH 20–22, 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
          className="font-display text-6xl sm:text-7xl md:text-9xl lg:text-[10rem] leading-none tracking-tight mb-2"
        >
          FUGINEZ<span className="text-gradient-red">12</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="font-display text-2xl md:text-4xl tracking-[0.2em] text-muted-foreground mb-8"
        >
          THE GRAND PREMIERE
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-muted-foreground max-w-2xl mx-auto mb-10 text-lg"
        >
          Three days of innovation, creativity, and cinematic tech experiences.
          The biggest college tech festival is back — bigger, bolder, and more dramatic than ever.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link
            to="/events"
            className="px-8 py-4 bg-primary text-primary-foreground font-display text-xl tracking-wider rounded cinema-shadow hover:bg-primary/90 transition-all hover:scale-105"
          >
            EXPLORE EVENTS
          </Link>
          <a
            href="#schedule"
            className="px-8 py-4 border-2 border-foreground/20 text-foreground font-display text-xl tracking-wider rounded hover:border-primary hover:text-primary transition-all hover:scale-105"
          >
            VIEW SCHEDULE
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
        >
          {[
            { icon: Calendar, label: "3 DAYS" },
            { icon: Users, label: "1000+ ATTENDEES" },
            { icon: MapPin, label: "6+ EVENTS" },
          ].map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center justify-center gap-3 text-muted-foreground"
            >
              <Icon className="w-5 h-5 text-primary" />
              <span className="font-display text-lg tracking-wider">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-primary rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
