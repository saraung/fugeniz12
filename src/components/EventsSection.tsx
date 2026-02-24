import { motion } from "framer-motion";
import { events } from "@/data/events";
import EventCard from "./EventCard";
import { Link } from "react-router-dom";

const EventsSection = () => {
  const featured = events.slice(0, 3);

  return (
    <section className="py-24 relative" id="events">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featured.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <EventCard event={event} index={i} />
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/events"
            className="inline-block px-8 py-3 border-2 border-primary text-primary font-display text-xl tracking-wider rounded hover:bg-primary hover:text-primary-foreground transition-all"
          >
            VIEW ALL EVENTS →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
