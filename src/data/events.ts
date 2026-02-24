export interface Event {
  id: string;
  title: string;
  slug: string;
  track: "competition" | "workshop" | "guest-lecture" | "informal";
  date: string;
  duration_minutes: number;
  venue: string;
  short_description: string;
  long_description: string;
  speakers: string[];
  capacity: number;
  registration_form_url: string;
  image?: string;
  prize?: string;
  tags: string[];
}

export const events: Event[] = [
  {
    id: "1",
    title: "Cinematic Hack: The Director's Cut",
    slug: "cinematic-hack",
    track: "competition",
    date: "2026-03-20T10:00:00+05:30",
    duration_minutes: 180,
    venue: "Auditorium A",
    short_description: "Build a creative solution in 3 hours. The ultimate coding showdown under the spotlight.",
    long_description: "A fast-paced hackathon where teams of 3-4 compete to build innovative solutions. Themed challenges will be revealed on the day. Judged by industry professionals on creativity, technical execution, and presentation.",
    speakers: ["Dr. Sarah Chen", "Prof. Raj Mehta"],
    capacity: 120,
    registration_form_url: "https://docs.google.com/forms",
    prize: "₹50,000",
    tags: ["Team", "Coding", "Free"],
  },
  {
    id: "2",
    title: "Red Carpet Robotics",
    slug: "red-carpet-robotics",
    track: "competition",
    date: "2026-03-20T14:00:00+05:30",
    duration_minutes: 240,
    venue: "Workshop Hall B",
    short_description: "Design and program robots to navigate the ultimate obstacle course.",
    long_description: "Teams build autonomous robots using provided kits to complete a Hollywood-themed obstacle course. Points awarded for speed, style, and innovation.",
    speakers: ["Dr. Anika Patel"],
    capacity: 60,
    registration_form_url: "https://docs.google.com/forms",
    prize: "₹30,000",
    tags: ["Team", "Hardware", "Paid"],
  },
  {
    id: "3",
    title: "Blockbuster AI Workshop",
    slug: "blockbuster-ai",
    track: "workshop",
    date: "2026-03-21T10:00:00+05:30",
    duration_minutes: 120,
    venue: "Lab 201",
    short_description: "Hands-on workshop on generative AI, LLMs, and building intelligent agents.",
    long_description: "Dive deep into the world of generative AI. Learn to fine-tune models, build RAG pipelines, and create AI agents. Bring your laptop!",
    speakers: ["Priya Sharma"],
    capacity: 80,
    registration_form_url: "https://docs.google.com/forms",
    tags: ["Solo", "AI/ML", "Free"],
  },
  {
    id: "4",
    title: "The Premiere: Tech Keynote",
    slug: "tech-keynote",
    track: "guest-lecture",
    date: "2026-03-21T14:00:00+05:30",
    duration_minutes: 90,
    venue: "Main Auditorium",
    short_description: "A star-studded keynote on the future of technology and innovation.",
    long_description: "Join our headline speaker for an inspiring talk about the intersection of creativity and technology. Open to all attendees.",
    speakers: ["Vikram Desai"],
    capacity: 500,
    registration_form_url: "https://docs.google.com/forms",
    tags: ["Open", "Keynote", "Free"],
  },
  {
    id: "5",
    title: "Screenplay: UI/UX Design Sprint",
    slug: "design-sprint",
    track: "competition",
    date: "2026-03-22T09:00:00+05:30",
    duration_minutes: 300,
    venue: "Design Studio",
    short_description: "Craft stunning user experiences in this design-focused competition.",
    long_description: "Solo or duo participants tackle real-world design challenges. Create wireframes, prototypes, and pitch your solution. Judged on aesthetics, usability, and innovation.",
    speakers: ["Meera Iyer"],
    capacity: 50,
    registration_form_url: "https://docs.google.com/forms",
    prize: "₹25,000",
    tags: ["Solo/Duo", "Design", "Free"],
  },
  {
    id: "6",
    title: "After-Party: Gaming Arena",
    slug: "gaming-arena",
    track: "informal",
    date: "2026-03-22T18:00:00+05:30",
    duration_minutes: 180,
    venue: "Recreation Hall",
    short_description: "Unwind with competitive gaming tournaments and casual play.",
    long_description: "Featuring Valorant, FIFA, and indie games. Prizes for top players. Food and drinks provided. The perfect way to end Fuginez12!",
    speakers: [],
    capacity: 200,
    registration_form_url: "https://docs.google.com/forms",
    prize: "₹10,000",
    tags: ["Open", "Gaming", "Free"],
  },
];

export const trackColors: Record<string, string> = {
  competition: "bg-primary",
  workshop: "bg-gold",
  "guest-lecture": "bg-blue-600",
  informal: "bg-emerald-600",
};

export const trackLabels: Record<string, string> = {
  competition: "Competition",
  workshop: "Workshop",
  "guest-lecture": "Guest Lecture",
  informal: "Informal",
};
