import bangaloreMixerImage from "@/assets/bangalore-mixer.jpg";
import grandPrixImage from "@/assets/grand-prix.jpg";
import mockPressImage from "@/assets/mock-press.jpg";
import newDelhiImmersionImage from "@/assets/new-delhi-immersion.jpg";
import wellnessRetreatImage from "@/assets/wellness-retreat.jpg";

export { collegeIntro, collegeBenefits } from "@/data/colleges";

import { WHATSAPP_INVITE_URL } from "@/data/contact";

export const officialWhatsAppUrl = WHATSAPP_INVITE_URL;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Skill Arena", href: "#skill-arena" },
  { label: "Startup & Circles", href: "#startup-circles" },
  { label: "Leadership & Vault", href: "#leadership-vault" },
  { label: "Partner With Us", href: "#partner-with-us" },
] as const;

export const legacyNavItems = [
  { label: "Home Lounge", href: "#home" },
  { label: "Oratory Lab (30s Booth)", href: "#speaker-booth" },
  { label: "Live Pod Radar", href: "#live-pod-radar" },
  { label: "Streak Arena", href: "#streak-arena" },
  { label: "Circle Matchmaker", href: "#circle-matchmaker" },
  { label: "Immersion 2026", href: "#experience-gallery" },
  { label: "Committee Benefits", href: "#governance-vault" },
  { label: "Mind Nutrients", href: "#intellectual-hub" },
  { label: "Startup Launch", href: "#intellectual-hub" },
  { label: "See InteractUp in action", href: "#interactup-in-action" },
] as const;

export const announcements = [
  "Hustle and Market: 31 Dec, Connaught Place, New Delhi",
  "Turncoat: 4 Jan, 11:00 AM",
  "Follow @interactup_competitions_events for new events",
] as const;

export const organizationFacts = {
  members: "6,000+ community members", campuses: "45+ campuses", initiatives: "13 initiatives", access: "100% free",
  status: "Registered national-level NGO", founded: 2025, location: "Delhi", tagline: "Learn. Connect. Grow.",
} as const;

export const stats = [
  { value: "6,000+", label: "Community members", detail: "A national youth community" },
  { value: "45+", label: "Campuses", detail: "Connected across India" },
  { value: "13", label: "Initiatives", detail: "Speaking, learning and leadership" },
  { value: "100%", label: "Free", detail: "Free for students" },
] as const;

// InteractUp's 13 initiatives, as listed on interactup.in.
export const initiatives = [
  { name: "Core Student Community", group: "Speak", detail: "Mock interviews, national speaking competitions and peer learning across every academic stream." },
  { name: "InteractUp Professionals", group: "Connect", detail: "Cross-industry networking meetups for working professionals: jobs, referrals, transitions and insights." },
  { name: "Fluency & Weekend Sessions", group: "Speak", detail: "Weekly fluency batches, impromptu debates and interpersonal skill circles, free." },
  { name: "Mind Nutrients", group: "Learn", detail: "Invite-only peer sessions on valuations, AI updates, AI tools and practical business strategy." },
  { name: "Live Projects", group: "Build", detail: "Multi-city industry assignments such as stock audits, mystery and fixed asset audits, market research and corporate collaborations." },
  { name: "InspireTalk (Leadership)", group: "Learn", detail: "Speaker sessions where industry leaders and founders share career lessons." },
  { name: "Theatre Group", group: "Speak", detail: "Stage acting, storytelling and scriptwriting." },
  { name: "LinkedIn Personal Branding", group: "Grow", detail: "Profile optimisation, CV reviews and professional visibility." },
  { name: "Blueprint Syndicate", group: "Build", detail: "Builders design business models and test new ideas." },
  { name: "Start-Up Group", group: "Build", detail: "Connects early-stage founders with funding expos, pitch arenas and business exposure." },
  { name: "Connect Circle", group: "Connect", detail: "Peer circles for friendship and wellbeing." },
  { name: "InteractUp Social", group: "Lead", detail: "Social welfare drives with schools and local communities." },
  { name: "InteractUp International", group: "Connect", detail: "Monthly international youth conferences with delegates from different countries." },
] as const;

export const communityPillars = [
  { title: "Find your voice", detail: "Build confidence through supportive speaking practice.", mark: "01" },
  { title: "Find your people", detail: "Support circles built around real student goals.", mark: "02" },
  { title: "Build what matters", detail: "Peer learning, startup tests, and lasting friendships.", mark: "03" },
] as const;

// Events from InteractUp's own announcements. Hosts, seat counts and session times were removed because they were not verified.
export const livePods = [
  {
    number: "01",
    track: "Startup and Business",
    title: "Hustle and Market, Connaught Place",
    host: "InteractUp",
    hostNote: "New Delhi",
    time: "31 Dec, 2:00 PM",
    availability: "Upcoming",
    action: "Ask on WhatsApp",
  },
  {
    number: "02",
    track: "Speaking and Debate",
    title: "Turncoat: argue for and against the same topic",
    host: "InteractUp",
    hostNote: "Practice ground",
    time: "4 Jan, 11:00 AM",
    availability: "Upcoming",
    action: "Ask on WhatsApp",
  },
  {
    number: "03",
    track: "Global and Diplomacy",
    title: "International Youth Summit 2026, December Edition",
    host: "InteractUp International",
    hostNote: "Online (Google Meet)",
    time: "20 Dec, 6:30 PM IST",
    availability: "Completed",
    action: "Ask on WhatsApp",
  },
  {
    number: "04",
    track: "Case and Strategy",
    title: "Case Conflict Round",
    host: "InteractUp",
    hostNote: "Online",
    time: "20 Dec, 10:00 AM",
    availability: "Completed",
    action: "Ask on WhatsApp",
  },
  {
    number: "05",
    track: "Speaking and Debate",
    title: "The Great Debate: Delimitation and the Future of Political Representation",
    host: "InteractUp",
    hostNote: "Closed debate",
    time: "13 Dec, from 11:00 AM",
    availability: "Completed",
    action: "Ask on WhatsApp",
  },
] as const;

export const speechTopics = {
  leadership: [
    "Will artificial intelligence replace genuine empathy in university leadership circles by 2030?",
    "Is ruthless pragmatism superior to emotional vulnerability in founding team leaders?",
    "Should student government officers be legally liable for allocated campus budgets?",
  ],
  campus: [
    "Should competitive examinations be abolished in favor of peer portfolio audits?",
    "Is university attendance tracking an antiquated industrial control relic?",
    "Can decentralized student guilds replace traditional campus placement cells?",
  ],
  pitch: [
    "Pitch a zero-interest micro-lending guild for university students in 30 seconds.",
    "Defend charging a 5% subscription fee on alumni career mentorship networks.",
    "Pitch an algorithmic peer-casing simulator to a skeptical seed investor.",
  ],
} as const;

export type TopicCategory = keyof typeof speechTopics;

// Illustrative levels. InteractUp's rule: win competitions to move up, a loss pauses your level (it never resets it), every certificate has a verification ID.
export const progressionStages = [
  {
    number: "01",
    title: "Level 1",
    detail: "Illustrative example: win a competition to earn your first certificate.",
    status: "Completed",
  },
  {
    number: "02",
    title: "Level 2",
    detail: "Keep winning to move up the ladder.",
    status: "Completed",
  },
  {
    number: "03",
    title: "Level 3",
    detail: "A loss pauses your level. It never resets it.",
    status: "Current",
  },
  {
    number: "04",
    title: "Level 4",
    detail: "Every certificate carries a verification ID.",
    status: "Next",
  },
] as const;

export const milestoneOptions = [
  { value: "Speaking practice", label: "Practiced public speaking" },
  { value: "Speaking streak", label: "Kept up a speaking streak" },
  { value: "Case challenge finalist", label: "Finalist in a case challenge" },
  { value: "Mentored juniors", label: "Mentored juniors" },
] as const;

export const galleryFilters = [
  { label: "All Archive", value: "all" },
  { label: "Leader Talks", value: "leader-talks" },
  { label: "Debates & Battles", value: "debates" },
  { label: "Reels & Clips", value: "clips" },
  { label: "Workshops & Meetups", value: "meetups" },
] as const;

// Programme cards. The images are decorative; no card claims to show a specific event.
export const galleryItems = [
  {
    title: "Core Student Community",
    category: "debates",
    label: "Speak",
    description: "Mock interviews, speaking competitions and peer learning across every academic stream.",
    note: "Free",
    image: grandPrixImage,
    alt: "",
  },
  {
    title: "Fluency and Weekend Sessions",
    category: "debates",
    label: "Speak",
    description: "Weekly fluency batches and impromptu debates.",
    note: "Free",
    image: mockPressImage,
    alt: "",
  },
  {
    title: "InspireTalk (Leadership)",
    category: "leader-talks",
    label: "Learn",
    description: "Speaker sessions where industry leaders and founders share career lessons.",
    note: "Speaker sessions",
    image: grandPrixImage,
    alt: "",
  },
  {
    title: "InteractUp Professionals",
    category: "meetups",
    label: "Network",
    description: "Networking meetups for working professionals: jobs, referrals and insights.",
    note: "Meetups",
    image: bangaloreMixerImage,
    alt: "",
  },
  {
    title: "University Immersion Program, New Delhi Edition",
    category: "meetups",
    label: "Immersion",
    description: "Pedagogy, market sprints, mind games and cultural immersion for partner campuses.",
    note: "For partner colleges",
    image: newDelhiImmersionImage,
    alt: "",
  },
  {
    title: "Connect Circle",
    category: "meetups",
    label: "Connect",
    description: "Peer circles for friendship and wellbeing.",
    note: "Free",
    image: wellnessRetreatImage,
    alt: "",
  },
  {
    title: "Mock TEDx",
    category: "clips",
    label: "Watch",
    description: "Finalist stage talks and winners. Watch the reels on Instagram.",
    note: "On Instagram",
    image: mockPressImage,
    alt: "",
  },
] as const;

export const profiles = [
  {
    value: "student",
    label: "College undergraduate (all streams)",
    cohort: "Suggested initiative: Core Student Community",
    description: "Peers from Engineering, Medical, Law, Management, Commerce, Arts and Sciences.",
  },
  {
    value: "mba",
    label: "MBA, CA & finance aspirant",
    cohort: "Suggested initiative: Mind Nutrients",
    description: "Invite-only peer sessions on valuation, AI and business strategy.",
  },
  {
    value: "founder",
    label: "Early-stage campus founder",
    cohort: "Suggested initiative: Start-Up Group and Blueprint Syndicate",
    description: "Build and test ideas and meet other founders.",
  },
  {
    value: "corporate",
    label: "Corporate junior professional",
    cohort: "Suggested initiative: InteractUp Professionals",
    description: "Networking meetups and referrals across industries.",
  },
  {
    value: "creative",
    label: "Creative, designer & writer",
    cohort: "Suggested initiative: Theatre Group and LinkedIn Personal Branding",
    description: "Storytelling, stage presence and visibility.",
  },
] as const;

export const upskillingPriorities = [
  { value: "speaking", label: "Impromptu speaking & stage fear" },
  { value: "branding", label: "Personal brand & content presence" },
  { value: "wellness", label: "Mental wellness & authentic bonds" },
  { value: "casing", label: "Case interviews & market sprints" },
  { value: "pitching", label: "Startup pitching & ideas" },
] as const;

export const commitments = [
  { value: "weekly", label: "Weekly active", detail: "Every week" },
  { value: "biweekly", label: "Flexible bi-weekly", detail: "Every other week" },
  { value: "casual", label: "Casual weekends", detail: "Weekends only" },
] as const;

// Topics Mind Nutrients groups pick from, as described on interactup.in.
export const learningTopics = [
  { title: "AI workflows", detail: "Peer-taught in 10 minutes" },
  { title: "Policy and law", detail: "Peer-taught in 10 minutes" },
  { title: "Healthcare and tech systems", detail: "Peer-taught in 10 minutes" },
  { title: "Strategy", detail: "Peer-taught in 10 minutes" },
  { title: "Valuation", detail: "Peer-taught in 10 minutes" },
] as const;

export const startupBenefits = [
  "MVP testing: share a simple mockup of your business with the community",
  "Co-founder matching across engineering, medicine, law, design and business",
  "Venture pitching: share outlines and pitch decks in weekend showcases",
] as const;

export const careerVaultItems = [
  { number: "01", title: "Official Offer Letter", detail: "An official letter confirming your committee appointment.", note: "Committee appointment" },
  { number: "02", title: "Certificate of Tenure Completion", detail: "A verifiable certificate with a verification ID recognising your completed tenure.", note: "Tenure recognition" },
  { number: "03", title: "Letter of Recommendation", detail: "A letter recognising your contributions and leadership in the community.", note: "Leadership contributions" },
  { number: "04", title: "Alumni Network", detail: "Stay connected with fellow members after your committee tenure.", note: "Continued community connection" },
] as const;

export const partnerOptions = [
  "Host a University Immersion",
  "Hire student talent",
  "Sponsor a community event",
  "Explore another collaboration",
] as const;