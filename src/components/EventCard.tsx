import { Link } from "react-router-dom";
import { Clock, MapPin, Users, Trophy } from "lucide-react";
import { Event, trackColors, trackLabels } from "@/data/events";

interface EventCardProps {
  event: Event;
  index?: number;
}

const EventCard = ({ event, index = 0 }: EventCardProps) => {
  const date = new Date(event.date);
  const formattedDate = date.toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
  });
  const formattedTime = date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Link
      to={`/events/${event.slug}`}
      className="group block"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative bg-card border border-border rounded-lg overflow-hidden transition-all duration-300 hover:border-primary/50 hover:-translate-y-1 hover:cinema-shadow spotlight-hover h-full">
        {/* Track badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className={`${trackColors[event.track]} text-xs font-bold px-3 py-1 rounded-full text-foreground`}>
            {trackLabels[event.track]}
          </span>
        </div>

        {/* Film strip top border */}
        <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

        <div className="p-6">
          {/* Date */}
          <div className="flex items-center gap-2 text-primary font-display text-lg tracking-wider mb-3">
            <span>{formattedDate}</span>
            <span className="text-muted-foreground">•</span>
            <span>{formattedTime}</span>
          </div>

          {/* Title */}
          <h3 className="font-display text-2xl md:text-3xl tracking-wide text-foreground mb-3 group-hover:text-primary transition-colors">
            {event.title}
          </h3>

          {/* Description */}
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
            {event.short_description}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{event.duration_minutes} min</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{event.venue}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              <span>{event.capacity} seats</span>
            </div>
            {event.prize && (
              <div className="flex items-center gap-1 text-gold">
                <Trophy className="w-3.5 h-3.5" />
                <span>{event.prize}</span>
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded border border-border text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
