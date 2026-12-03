import { anytimeFitnessLinks } from "./siteLinks.js";

export const memberships = [
  {
    name: "Club access",
    price: "Explore local options",
    note: "Around-the-clock training",
    description: "Check access conditions and membership availability with your selected club.",
    benefits: ["24-hour gym access", "Access to 6,000+ gyms", "Club-specific membership terms"],
    url: anytimeFitnessLinks.clubs,
  },
  {
    name: "Training support",
    price: "Explore training",
    note: "Personal and group options",
    description: "Ask a local club which personal and group training options are available.",
    benefits: ["Personal training", "Group training", "Support shaped around your goals"],
    featured: true,
    url: anytimeFitnessLinks.training,
  },
  {
    name: "Fitness consultation",
    price: "Explore consultation",
    note: "A helpful first step",
    description: "The Philippines website advertises a free fitness consultation; check availability locally.",
    benefits: ["Free fitness consultation", "Personalized plan", "Progress tracking in the app"],
    url: anytimeFitnessLinks.membership,
  },
];
