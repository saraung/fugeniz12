import { motion } from "framer-motion";
import { scheduleData } from "@/data/schedule";
import { useState } from "react";

const typeColors: Record<string, string> = {
  competition: "border-primary",
  workshop: "border-gold",
  "guest-lecture": "border-blue-500",
  informal: "border-emerald-500",
  ceremony: "border-foreground",
  logistics: "border-muted-foreground",
};

const typeDots: Record<string, string> = {
  competition: "bg-primary",
  workshop: "bg-gold",
  "guest-lecture": "bg-blue-500",
  informal: "bg-emerald-500",
  ceremony: "bg-foreground",
  logistics: "bg-muted-foreground",
};

const ScheduleSection = () => {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <section className="py-24 bg-secondary/30" id="schedule">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display text-lg tracking-[0.3em] mb-2">THE SHOWTIME</p>
          <h2 className="font-display text-5xl md:text-7xl tracking-wide">SCHEDULE</h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-4" />
        </motion.div>

        {/* Day tabs */}
        <div className="flex justify-center gap-2 md:gap-4 mb-12 flex-wrap">
          {scheduleData.map((day, i) => (
            <button
              key={i}
              onClick={() => setActiveDay(i)}
              className={`px-6 py-3 font-display text-lg tracking-wider rounded transition-all ${
                activeDay === i
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {day.day}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {scheduleData[activeDay].events.map((event, i) => (
            <motion.div
              key={`${activeDay}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 md:gap-6 mb-6"
            >
              {/* Time */}
              <div className="w-16 md:w-20 flex-shrink-0 text-right">
                <span className="font-display text-lg md:text-xl tracking-wider text-primary">
                  {event.time}
                </span>
              </div>

              {/* Line */}
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${typeDots[event.type]} flex-shrink-0 mt-1.5`} />
                {i < scheduleData[activeDay].events.length - 1 && (
                  <div className="w-px flex-1 bg-border mt-1" />
                )}
              </div>

              {/* Content */}
              <div className={`flex-1 pb-6 border-l-2 ${typeColors[event.type]} pl-4 -ml-[1px]`}>
                <h4 className="font-display text-xl tracking-wide text-foreground">{event.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{event.venue}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
