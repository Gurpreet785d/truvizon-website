/**
 * Site content.
 *
 * This file is the content source for the site until a CMS (e.g. Sanity) is
 * connected; see README.md › "Connecting a CMS". Every array here has the same
 * shape a CMS query would return, so pages don't change when you switch.
 *
 * Truth rule: do not add client names, statistics, testimonials or results
 * unless Truvizon has verified them. Sections with empty arrays hide themselves.
 */

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  includes: string[];
  outcomes: string[];
  icon: "share" | "target" | "monitor" | "search" | "clapperboard" | "palette";
};

export const services: Service[] = [
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    short: "Build a brand people recognise, trust and remember.",
    intro:
      "Social media is often the first place people meet your brand. We plan, create and manage content that sounds like you, looks consistent and gives people a reason to follow, message and come back.",
    includes: ["Content strategy", "Account management", "Reels", "Creative design", "Community management", "Monthly reporting"],
    outcomes: ["A clear content calendar built around your business goals", "A consistent visual and written voice across platforms", "Reporting that explains what worked and what we'll change"],
    icon: "share",
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    short: "Reach the right people with campaigns designed around your business goals.",
    intro:
      "We build paid campaigns on Meta and Google around the outcome you actually need, whether that's enquiries, bookings or sales, and keep improving them with what the data tells us.",
    includes: ["Meta Ads", "Google Ads", "Lead generation", "Retargeting", "Landing pages", "Campaign optimisation"],
    outcomes: ["Campaigns structured around real business objectives", "Tracking set up properly before money is spent", "Regular optimisation and plain-language reporting"],
    icon: "target",
  },
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    short: "Make your first digital impression your strongest one.",
    intro:
      "Your website should explain what you do in seconds and make it easy to take the next step. We design and build fast, responsive websites that look considered and are simple for your team to update.",
    includes: ["Responsive websites", "Landing pages", "E-commerce development", "Speed & SEO foundations", "Website maintenance"],
    outcomes: ["A site structured around how your customers decide", "Strong performance on mobile", "Clear calls to action and enquiry tracking"],
    icon: "monitor",
  },
  {
    slug: "seo-local-seo",
    title: "SEO & Local SEO",
    short: "Be present when your customers are looking for you.",
    intro:
      "When someone nearby searches for what you offer, you should be easy to find. We improve your website, content and Google Business Profile so search engines understand and trust your business.",
    includes: ["Technical SEO", "On-page SEO", "Google Business Profile management", "Local search strategy", "Content planning"],
    outcomes: ["A technically sound website search engines can read", "Better visibility in local search and maps", "Content planned around what your customers search for"],
    icon: "search",
  },
  {
    slug: "content-video-production",
    title: "Content & Video Production",
    short: "Create content worth stopping for.",
    intro:
      "From planned shoots to quick-turnaround reels, our team handles concept, production and editing so your brand has a steady supply of photos and videos that feel real and well made.",
    includes: ["Professional shoots", "Reels", "Brand films", "Photography", "Editing", "Storytelling & scripting"],
    outcomes: ["Content made for the platform it's published on", "A library of brand assets your team can reuse", "Stories that show the people behind your business"],
    icon: "clapperboard",
  },
  {
    slug: "branding-creative-design",
    title: "Branding & Creative Design",
    short: "Give your business an identity that feels unmistakably yours.",
    intro:
      "A strong brand makes every other piece of marketing easier. We help you define what you stand for, then turn it into a logo, visual identity and guidelines that hold together everywhere.",
    includes: ["Brand strategy", "Logo design", "Visual identity", "Marketing creatives", "Brand guidelines"],
    outcomes: ["A clear positioning your team can explain", "An identity system that works in print and on screen", "Guidelines that keep everything consistent"],
    icon: "palette",
  },
];

export type Industry = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  solutions: string[];
  challenges: string[];
  tone: "deep" | "brand" | "soft" | "lavender" | "violet" | "neutral";
  image?: Photo;
};

export const industries: Industry[] = [
  {
    slug: "healthcare-wellness",
    image: { src: "/images/ind-healthcare.webp", alt: "Bright, modern clinic treatment room" },
    name: "Healthcare & Wellness",
    short: "Patient-first content, local search and campaigns that build trust.",
    intro:
      "Healthcare marketing has to earn trust before it asks for anything. We help clinics, hospitals and wellness brands communicate clearly and responsibly, be found by patients nearby, and make booking simple.",
    solutions: ["Local SEO & Google Business Profile", "Doctor and clinic profile content", "Patient education videos and reels", "Appointment-focused landing pages", "Responsible ad campaigns"],
    challenges: ["Explaining specialist services in plain language", "Standing out in crowded local search results", "Advertising within platform healthcare policies", "Turning visits into booked appointments"],
    tone: "lavender",
  },
  {
    slug: "real-estate",
    image: { src: "/images/ind-real-estate.webp", alt: "Contemporary house at dusk with lit interiors" },
    name: "Real Estate",
    short: "Project launches, lead generation and site-visit campaigns.",
    intro:
      "From pre-launch buzz to site visits, we help developers and brokers present projects well and reach serious buyers.",
    solutions: ["Project launch campaigns", "Lead generation with qualification", "Walkthrough videos and photography", "Project microsites"],
    challenges: ["Reaching serious buyers, not just clicks", "Long decision cycles", "Showing a project before it's built"],
    tone: "brand",
  },
  {
    slug: "hospitality",
    image: { src: "/images/ind-hospitality.webp", alt: "Busy café interior with plants and seating" },
    name: "Hospitality",
    short: "Branding, reels and bookings for hotels, cafés and restaurants.",
    intro:
      "People choose where to eat and stay with their eyes first. We create brands and content that capture the experience and campaigns that fill tables and rooms.",
    solutions: ["Brand identity and menus", "Reels and food photography", "Influencer and community campaigns", "Booking-focused ads"],
    challenges: ["Staying visible week after week", "Turning followers into footfall", "Seasonal demand"],
    tone: "soft",
  },
  {
    slug: "architecture-interiors",
    image: { src: "/images/ind-architecture.webp", alt: "Sunlit living room with designed furniture and wall art" },
    name: "Architecture & Interiors",
    short: "Portfolios and content that show the craft in every detail.",
    intro:
      "Great spaces deserve to be shown properly. We photograph, film and present your work so the right clients understand your thinking, not just your finishes.",
    solutions: ["Portfolio websites", "Project photography and films", "Instagram and Pinterest strategy", "Brand positioning"],
    challenges: ["Communicating design thinking", "Attracting the right size of project", "Keeping a portfolio current"],
    tone: "deep",
  },
  {
    slug: "manufacturing",
    image: { src: "/images/ind-manufacturing.webp", alt: "Engineer working at automated production equipment" },
    name: "Manufacturing",
    short: "B2B websites, catalogues and enquiries from the right buyers.",
    intro:
      "Manufacturers often have excellent products and an outdated digital presence. We build credible B2B websites, catalogues and campaigns that bring in qualified enquiries.",
    solutions: ["B2B websites and product catalogues", "Factory and process films", "LinkedIn and Google campaigns", "Export-ready brand material"],
    challenges: ["Looking as capable online as you are on the floor", "Reaching procurement decision-makers", "Explaining technical products simply"],
    tone: "neutral",
  },
  {
    slug: "professional-services",
    image: { src: "/images/ind-professional.webp", alt: "Professional reviewing and signing documents" },
    name: "Professional Services",
    short: "Positioning and visibility for firms people need to trust.",
    intro:
      "For consultants, CA firms, legal practices and advisors, reputation is everything. We help you show expertise with clarity and stay visible to the people who need you.",
    solutions: ["Positioning and messaging", "Thought-leadership content", "LinkedIn presence", "Lead-focused websites"],
    challenges: ["Differentiating similar-sounding services", "Building trust before the first meeting", "Staying visible without overselling"],
    tone: "violet",
  },
];

/**
 * Case studies. Add only genuine Truvizon projects with client approval.
 * Leave `results` empty unless the numbers are verified.
 */
export type Project = {
  slug: string;
  client: string;
  title: string;
  industry: string;
  services: string[];
  objective: string;
  approach: string[];
  results: string[];
  cover?: string; // e.g. "/images/work/client-cover.jpg"
  tone: "deep" | "brand" | "soft" | "lavender" | "violet" | "neutral";
};

export const projects: Project[] = [];

export type Testimonial = { quote: string; name: string; role: string; company: string; photo?: string };
/** Add only real client feedback, used with permission. */
export const testimonials: Testimonial[] = [];

export type Stat = { value: number; suffix?: string; label: string };
/** Add only numbers verified by Truvizon. The section hides while this is empty. */
export const stats: Stat[] = [];

export type ClientLogo = { name: string; src: string };
/** Add genuine client logos (white or single-colour SVG/PNG in /public/images/clients). */
export const clientLogos: ClientLogo[] = [];

export const processSteps = [
  { n: "01", title: "Discover", text: "We understand your business, your customers and what makes you different." },
  { n: "02", title: "Strategise", text: "We build a practical marketing roadmap around your goals." },
  { n: "03", title: "Create & Execute", text: "Our team brings the strategy to life through content, design, development and campaigns." },
  { n: "04", title: "Measure & Improve", text: "We track performance, learn from the results and continuously improve." },
];

export const differentiators = [
  { title: "Strategy before execution.", text: "Every brief starts with your business goals, not with a list of deliverables." },
  { title: "Creative and technical capabilities under one roof.", text: "Strategists, designers, editors and developers work as one team." },
  { title: "Transparent communication and reporting.", text: "You always know what we're doing, why, and how it's going." },
  { title: "Marketing built around business objectives.", text: "We measure success by what matters to your business." },
];

/**
 * Photography. Put files in /public/images and set the paths here.
 * Use real Truvizon team photos where possible; never present stock models as staff.
 */
export type Photo = { src: string; alt: string };

export const photos: {
  heroTeam?: string; // transparent PNG/WebP of two team members, ~1600px wide (replaces heroArches)
  heroArches?: [Photo, Photo];
  aboutMain?: Photo;
  aboutDetail?: Photo;
  teamWork?: Photo;
  shoot?: Photo;
  office?: Photo;
} = {
  // Free-licence photos from Unsplash (unsplash.com/license). Swap for real Truvizon photography when available.
  heroArches: [
    { src: "/images/hero-video.webp", alt: "Videographer filming with a cinema camera under coloured light" },
    { src: "/images/hero-design.webp", alt: "Tablet showing creative design apps beside a sketchbook" },
  ],
  aboutMain: { src: "/images/about-main.webp", alt: "A team working together around a shared desk of laptops and notebooks" },
  aboutDetail: { src: "/images/about-detail.webp", alt: "Camera body and lenses on a dark surface" },
  teamWork: { src: "/images/team-work.webp", alt: "Pinning a plan to a wall of project notes" },
  shoot: { src: "/images/shoot.webp", alt: "Video editing timeline on a monitor" },
  office: { src: "/images/office.webp", alt: "Bright, modern studio space with lounge chairs" },
};
