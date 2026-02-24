import { useState } from "react";
import { motion } from "framer-motion";
import { events, trackLabels } from "@/data/events";
import EventCard from "@/components/EventCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tracks = ["all", "competition", "workshop", "guest-lecture", "informal"];

const Events = () => {
  const [activeTrack, setActiveTrack] = useState("all");

  const filtered = activeTrack === "all"
    ? events
    : events.filter((e) => e.track === activeTrack);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <p className="text-primary font-display text-lg tracking-[0.3em] mb-2">THE LINEUP</p>
            <h1 className="font-display text-5xl md:text-7xl tracking-wide">ALL EVENTS</h1>
            <div className="w-24 h-1 bg-primary mx-auto mt-4" />
          </motion.div>

          {/* Filters */}
          <div className="flex justify-center gap-2 md:gap-3 mb-12 flex-wrap">
            {tracks.map((track) => (
              <button
                key={track}
                onClick={() => setActiveTrack(track)}
                className={`px-4 py-2 font-display text-sm tracking-wider rounded transition-all ${
                  activeTrack === track
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {track === "all" ? "ALL" : trackLabels[track]}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <EventCard event={event} index={i} />
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground font-display text-xl mt-12">
              No events in this category yet. Stay tuned!
            </p>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Events;
