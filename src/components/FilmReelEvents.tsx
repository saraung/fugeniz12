import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { events } from "@/data/events";
import { Link } from "react-router-dom";
import { Clock, MapPin, Trophy } from "lucide-react";
import { trackColors, trackLabels } from "@/data/events";

const FilmReelEvents = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const reelRotation = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section className="py-24 relative overflow-hidden" id="events" ref={containerRef}>
      {/* Background film grain */}
      <div className="absolute inset-0 film-grain pointer-events-none" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display text-lg tracking-[0.3em] mb-2">NOW SHOWING</p>
          <h2 className="font-display text-5xl md:text-7xl tracking-wide">FEATURED EVENTS</h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-4" />
        </motion.div>

        {/* Film reel strip */}
        <div className="relative">
          {/* Film strip top sprocket holes */}
          <div className="flex justify-center gap-[calc(33.333%-12px)] mb-0 overflow-hidden">
            <FilmSprocketRow />
          </div>

          {/* Top film border */}
          <div className="h-2 bg-gradient-to-r from-transparent via-muted to-transparent mb-0" />
          <div className="h-1 bg-muted-foreground/20" />

          {/* Event frames - each card is a "frame" in the film strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-x-4 border-muted-foreground/20">
            {events.slice(0, 6).map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                {/* Film frame */}
                <div className="border border-muted-foreground/10 m-0">
                  {/* Sprocket holes left */}
                  <div className="absolute left-0 top-0 bottom-0 w-6 flex flex-col justify-around items-center z-10 pointer-events-none">
                    {[...Array(4)].map((_, j) => (
                      <div key={j} className="w-3 h-4 rounded-sm bg-background border border-muted-foreground/30" />
                    ))}
                  </div>

                  {/* Sprocket holes right */}
                  <div className="absolute right-0 top-0 bottom-0 w-6 flex flex-col justify-around items-center z-10 pointer-events-none">
                    {[...Array(4)].map((_, j) => (
                      <div key={j} className="w-3 h-4 rounded-sm bg-background border border-muted-foreground/30" />
                    ))}
                  </div>

                  <Link to={`/events/${event.slug}`} className="group block">
                    <div className="relative bg-card p-6 mx-6 my-2 overflow-hidden transition-all duration-500 group-hover:bg-card/80">
                      {/* Spotlight sweep on hover */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                        <div
                          className="absolute inset-0"
                          style={{
                            background: "linear-gradient(135deg, transparent 30%, hsl(var(--primary) / 0.08) 50%, transparent 70%)",
                          }}
                        />
                      </div>

                      {/* Track badge */}
                      <div className="flex items-center justify-between mb-3">
                        <span className={`${trackColors[event.track]} text-xs font-bold px-3 py-1 rounded-full text-foreground`}>
                          {trackLabels[event.track]}
                        </span>
                        <span className="font-display text-sm text-primary tracking-wider">
                          {new Date(event.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                        </span>
                      </div>

                      {/* Frame number - like film frame counter */}
                      <div className="absolute top-2 right-8 font-display text-xs text-muted-foreground/40 tracking-wider">
                        FRM {String(i + 1).padStart(3, "0")}
                      </div>

                      <h3 className="font-display text-2xl md:text-3xl tracking-wide text-foreground mb-2 group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>

                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {event.short_description}
                      </p>

                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{event.duration_minutes} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{event.venue}</span>
                        </div>
                        {event.prize && (
                          <div className="flex items-center gap-1 text-gold">
                            <Trophy className="w-3.5 h-3.5" />
                            <span>{event.prize}</span>
                          </div>
                        )}
                      </div>

                      {/* Film grain overlay on card */}
                      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
                        }}
                      />
                    </div>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom film border */}
          <div className="h-1 bg-muted-foreground/20" />
          <div className="h-2 bg-gradient-to-r from-transparent via-muted to-transparent mt-0" />

          {/* Film strip bottom sprocket holes */}
          <div className="flex justify-center gap-[calc(33.333%-12px)] mt-0 overflow-hidden">
            <FilmSprocketRow />
          </div>
        </div>

        {/* Film reels on sides */}
        <div className="hidden lg:block">
          <motion.div
            style={{ rotate: reelRotation }}
            className="absolute top-1/2 -left-16 w-32 h-32 -translate-y-1/2"
          >
            <FilmReel />
          </motion.div>
          <motion.div
            style={{ rotate: reelRotation }}
            className="absolute top-1/2 -right-16 w-32 h-32 -translate-y-1/2"
          >
            <FilmReel />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/events"
            className="inline-block px-8 py-3 border-2 border-primary text-primary font-display text-xl tracking-wider rounded hover:bg-primary hover:text-primary-foreground transition-all"
          >
            VIEW ALL EVENTS →
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const FilmSprocketRow = () => (
  <div className="flex gap-3 py-2">
    {[...Array(30)].map((_, i) => (
      <div key={i} className="w-4 h-3 rounded-sm bg-muted-foreground/15 flex-shrink-0" />
    ))}
  </div>
);

const FilmReel = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full">
    <circle cx="50" cy="50" r="48" fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="2" opacity="0.3" />
    <circle cx="50" cy="50" r="35" fill="none" stroke="hsl(var(--muted-foreground))" strokeWidth="1" opacity="0.2" />
    <circle cx="50" cy="50" r="8" fill="hsl(var(--primary))" opacity="0.4" />
    {[...Array(6)].map((_, i) => (
      <circle
        key={i}
        cx={50 + 25 * Math.cos((i * 60 * Math.PI) / 180)}
        cy={50 + 25 * Math.sin((i * 60 * Math.PI) / 180)}
        r="6"
        fill="none"
        stroke="hsl(var(--muted-foreground))"
        strokeWidth="1.5"
        opacity="0.25"
      />
    ))}
  </svg>
);

export default FilmReelEvents;
