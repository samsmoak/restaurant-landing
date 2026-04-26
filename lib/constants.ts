import type { FAQItem, TestimonialData, FeatureItem, PillarCard, ProcessStep } from "@/types";

export const TESTIMONIALS: TestimonialData[] = [
  {
    quote:
      "We were paying DoorDash almost $2,800 a month. Now we pay $79 and keep everything. Savorar paid for itself in the first week.",
    name: "Marco R.",
    restaurant: "Trattoria Marco, Austin TX",
    rating: 5,
  },
  {
    quote:
      "The website they built for us looks incredible. Customers constantly compliment it. And we haven't paid a single commission in 8 months.",
    name: "Priya S.",
    restaurant: "Spice Garden Kitchen, Atlanta GA",
    rating: 5,
  },
  {
    quote:
      "I was skeptical at first — $2,000 felt like a lot. But I made it back in 3 weeks just from the orders I was losing to commission. Should have done this years ago.",
    name: "James L.",
    restaurant: "Harbor Fish & Chips, Portland OR",
    rating: 5,
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "Is this really zero commission? What's the catch?",
    answer:
      "There is no catch. You pay $79/month — flat, fixed, forever. We make our money on the subscription, not your sales. Whether you do $1,000 or $100,000 in orders this month, your fee stays exactly $79.",
  },
  {
    question: "What does the $2,000 setup fee cover?",
    answer:
      "A real custom-designed website built for your restaurant — not a template with your logo slapped on. We design it, build the ordering system, set up payments, configure your menu, and hand you a ready-to-use platform. Most web agencies charge $8,000–$15,000 for this.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Typically 10–14 days from your first call to going live. You review and approve the design before anything is published.",
  },
  {
    question: "What if I already have a website?",
    answer:
      "We can either redesign it or build your ordering system to work alongside your existing site. We'll find the best approach for you on your onboarding call.",
  },
  {
    question: "Who handles payments from customers?",
    answer:
      "Your customers pay through Stripe, and the money goes directly to your bank account. Savorar never touches your sales revenue.",
  },
  {
    question: "What if I want to cancel?",
    answer:
      "No long-term contracts. Cancel anytime with 30 days notice. We'll export all your data so you never lose anything.",
  },
  {
    question: "Do I need technical knowledge to run this?",
    answer:
      "None at all. The dashboard is built for restaurant owners, not IT teams. If you can use a smartphone, you can use Savorar.",
  },
  {
    question: "Can I keep using Uber Eats and DoorDash while using Savorar?",
    answer:
      "Absolutely. Most restaurants start by running Savorar alongside the delivery apps, then gradually shift customers to their own site as they see the savings add up.",
  },
];

export const FEATURES: FeatureItem[] = [
  { label: "Custom-designed website (no templates)", description: "A real website built around your brand" },
  { label: "Mobile-first ordering experience", description: "Works perfectly on every device" },
  {
    label: "Full menu management",
    description: "Categories, items, sizes, extras, special instructions",
  },
  { label: "Real-time order dashboard", description: "See every order the moment it comes in" },
  { label: "Pickup + delivery support", description: "Customers choose, you fulfil" },
  { label: "Stripe payment processing", description: "Direct to your bank account" },
  { label: "Order status tracking for customers", description: "They know exactly where their food is" },
  { label: "Sales analytics and reporting", description: "Know your best sellers and peak hours" },
  { label: "Open/closed hours management", description: "Set your schedule, we enforce it" },
  { label: "Delivery fee configuration", description: "Set your own rules" },
  { label: "Order history and exports", description: "Your data, always" },
  { label: "SSL certificate + hosting included", description: "Secure, fast, always online" },
  { label: "Ongoing updates and support", description: "We're here when you need us" },
];

export const PILLARS: PillarCard[] = [
  {
    title: "Your Custom Website",
    icon: "monitor",
    description:
      "Not a template. A real, custom-designed website built around your brand, your photos, your story. Looks like it cost $20,000.",
  },
  {
    title: "Direct Online Ordering",
    icon: "shopping-bag",
    description:
      "Customers order directly from your site. Payments go straight to you. No middleman. No percentage taken. Ever.",
  },
  {
    title: "Powerful Dashboard",
    icon: "chart",
    description:
      "Manage your menu, track orders live, see your analytics. Everything in one place, built for people who run restaurants — not tech teams.",
  },
  {
    title: "Zero Commission. Always.",
    icon: "shield",
    description:
      "$79/month. Flat. Forever. Whether you do $5,000 in orders or $50,000 — your fee never changes.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Tell Us About Your Restaurant",
    description:
      "Fill out our quick form. We learn your brand, your menu, your story. No tech knowledge needed.",
    duration: "Day 1",
  },
  {
    number: "02",
    title: "We Build Everything",
    description:
      "Our team designs your custom website and sets up your ordering system. You approve the design before anything goes live.",
    duration: "Days 2–4",
  },
  {
    number: "03",
    title: "Go Live. Start Earning.",
    description:
      "Your site launches. Customers order directly. Payments hit your account. You keep every cent.",
    duration: "Day 5",
  },
];

export const REVENUE_RANGES = [
  "Less than $5,000",
  "$5,000–$15,000",
  "$15,000–$30,000",
  "Over $30,000",
  "Not sure yet",
];

export const SOURCES = [
  "Google",
  "Instagram",
  "Friend / Colleague",
  "Delivery app",
  "Other",
];

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];
