import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, MapPin, Users, Trophy, ExternalLink, Share2 } from "lucide-react";
import { events, trackColors, trackLabels } from "@/data/events";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const EventDetail = () => {
  const { slug } = useParams();
  const event = events.find((e) => e.slug === slug);

  if (!event) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 text-center">
          <h1 className="font-display text-5xl text-foreground mb-4">EVENT NOT FOUND</h1>
          <Link to="/events" className="text-primary hover:underline">← Back to Events</Link>
        </div>
      </div>
    );
  }

  const date = new Date(event.date);
  const formattedDate = date.toLocaleDateString("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const formattedTime = date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const handleRegister = () => {
    window.open(event.registration_form_url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Back link */}
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-display tracking-wider">BACK TO EVENTS</span>
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className={`${trackColors[event.track]} text-xs font-bold px-3 py-1 rounded-full text-foreground`}>
                {trackLabels[event.track]}
              </span>
              {event.tags.map((tag) => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded border border-border text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-5xl md:text-7xl tracking-wide text-foreground mb-6">
              {event.title}
            </h1>

            {/* Meta grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-card border border-border rounded-lg p-4">
                <Calendar className="w-5 h-5 text-primary mb-2" />
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="text-foreground font-medium text-sm">{formattedDate}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <Clock className="w-5 h-5 text-primary mb-2" />
                <p className="text-sm text-muted-foreground">Time</p>
                <p className="text-foreground font-medium text-sm">{formattedTime} ({event.duration_minutes} min)</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <MapPin className="w-5 h-5 text-primary mb-2" />
                <p className="text-sm text-muted-foreground">Venue</p>
                <p className="text-foreground font-medium text-sm">{event.venue}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <Users className="w-5 h-5 text-primary mb-2" />
                <p className="text-sm text-muted-foreground">Capacity</p>
                <p className="text-foreground font-medium text-sm">{event.capacity} seats</p>
              </div>
            </div>

            {/* Prize */}
            {event.prize && (
              <div className="bg-gradient-to-r from-primary/10 to-transparent border border-primary/30 rounded-lg p-6 mb-8 flex items-center gap-4">
                <Trophy className="w-8 h-8 text-gold" />
                <div>
                  <p className="text-sm text-muted-foreground">Prize Pool</p>
                  <p className="font-display text-3xl tracking-wider text-gold">{event.prize}</p>
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mb-8">
              <h2 className="font-display text-2xl tracking-wider text-foreground mb-4">ABOUT THIS EVENT</h2>
              <p className="text-muted-foreground leading-relaxed">{event.long_description}</p>
            </div>

            {/* Speakers */}
            {event.speakers.length > 0 && (
              <div className="mb-8">
                <h2 className="font-display text-2xl tracking-wider text-foreground mb-4">SPEAKERS & JUDGES</h2>
                <div className="flex flex-wrap gap-3">
                  {event.speakers.map((speaker) => (
                    <div key={speaker} className="bg-card border border-border rounded-lg px-4 py-3">
                      <p className="text-foreground font-medium">{speaker}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mt-12">
              <button
                onClick={handleRegister}
                className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-display text-xl tracking-wider rounded cinema-shadow hover:bg-primary/90 transition-all hover:scale-105"
              >
                <ExternalLink className="w-5 h-5" />
                REGISTER NOW
              </button>
              <button
                onClick={() => navigator.share?.({ title: event.title, url: window.location.href })}
                className="flex items-center justify-center gap-2 px-6 py-4 border-2 border-border text-foreground font-display text-lg tracking-wider rounded hover:border-primary hover:text-primary transition-all"
              >
                <Share2 className="w-5 h-5" />
                SHARE
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EventDetail;
