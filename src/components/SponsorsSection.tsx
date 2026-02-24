import { motion } from "framer-motion";
import { sponsors, tierConfig } from "@/data/sponsors";

const SponsorsSection = () => {
  const tiers = ["platinum", "gold", "silver", "media"] as const;

  return (
    <section className="py-24" id="sponsors">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display text-lg tracking-[0.3em] mb-2">THE PRODUCERS</p>
          <h2 className="font-display text-5xl md:text-7xl tracking-wide">OUR SPONSORS</h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-4" />
        </motion.div>

        {tiers.map((tier) => {
          const tierSponsors = sponsors.filter((s) => s.tier === tier);
          if (tierSponsors.length === 0) return null;
          const config = tierConfig[tier];

          return (
            <motion.div
              key={tier}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h3 className="font-display text-xl tracking-[0.2em] text-center text-muted-foreground mb-6">
                {config.label}
              </h3>
              <div className="flex flex-wrap justify-center gap-6">
                {tierSponsors.map((sponsor) => (
                  <a
                    key={sponsor.name}
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${config.size} bg-card border border-border rounded-lg flex items-center justify-center hover:border-primary/50 transition-all hover:scale-105 group`}
                  >
                    <span className={`${config.textSize} font-display text-muted-foreground group-hover:text-foreground transition-colors`}>
                      {sponsor.logo}
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          );
        })}

        <div className="text-center mt-8">
          <a
            href="#contact"
            className="inline-block px-8 py-3 border-2 border-gold text-gold font-display text-lg tracking-wider rounded hover:bg-gold hover:text-gold-foreground transition-all"
          >
            BECOME A SPONSOR
          </a>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;
