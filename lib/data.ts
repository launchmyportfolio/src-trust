import {
  Activity,
  DashboardMetric,
  DonationTier,
  EventItem,
  GalleryItem,
  Stat,
  TeamMember,
  Testimonial
} from "@/lib/types";
import {
  Ambulance,
  Apple,
  BookOpen,
  Flower2,
  HandHeart,
  HeartPulse,
  Home,
  Trees,
  UsersRound
} from "lucide-react";

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Impact", href: "#impact" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" }
];

export const stats: Stat[] = [
  { label: "Lives Touched", value: "125K+", note: "across villages and towns" },
  { label: "Funds Mobilised", value: "₹4.8Cr", note: "through transparent giving" },
  { label: "Programs Delivered", value: "320+", note: "measurable field initiatives" },
  { label: "Active Volunteers", value: "2,450", note: "citizens serving together" }
];

export const activities: Activity[] = [
  {
    title: "Food Distribution Drives",
    description: "Nutritious food kits, community kitchens, and emergency ration delivery for families in need.",
    impact: "18,000 meals served each month",
    icon: Apple
  },
  {
    title: "Medical Camps",
    description: "Free health screenings, mobile clinics, medicine distribution, and specialist outreach in underserved areas.",
    impact: "12,400 consultations last year",
    icon: HeartPulse
  },
  {
    title: "Educational Support",
    description: "Scholarships, school supplies, after-school tutoring, and digital access for first-generation learners.",
    impact: "1,900 students retained in school",
    icon: BookOpen
  },
  {
    title: "Orphan & Child Support",
    description: "Safe shelter, mentorship, emotional care, nutrition, and learning pathways for vulnerable children.",
    impact: "Daily support for 230 children",
    icon: HandHeart
  },
  {
    title: "Elderly Care",
    description: "Dignity-centered care through check-ins, medicine support, meals, and companionship for senior citizens.",
    impact: "780 elders in recurring care cycles",
    icon: UsersRound
  },
  {
    title: "Disaster Relief",
    description: "Rapid-response emergency kits, temporary shelter support, rescue coordination, and recovery assistance.",
    impact: "48-hour deployment readiness",
    icon: Ambulance
  },
  {
    title: "Women Empowerment",
    description: "Livelihood training, self-help groups, financial literacy, and leadership development for women.",
    impact: "640 women trained for income generation",
    icon: Flower2
  },
  {
    title: "Rural Development",
    description: "Water access, sanitation, infrastructure support, skill building, and sustainable local ecosystems.",
    impact: "26 villages supported in transformation plans",
    icon: Home
  },
  {
    title: "Environmental Action",
    description: "Tree planting, waste drives, school awareness, and clean public-space campaigns led by communities.",
    impact: "31,000 saplings planted and monitored",
    icon: Trees
  }
];

export const events: EventItem[] = [
  {
    title: "Monsoon Relief Mission",
    date: "May 12, 2026",
    location: "East Godavari, Andhra Pradesh",
    summary: "Our field teams delivered dry rations, medicine, and temporary shelter material to flood-affected families.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
    category: "Emergency Help"
  },
  {
    title: "Village Health Access Camp",
    date: "April 28, 2026",
    location: "Kurnool, Andhra Pradesh",
    summary: "Doctors, nurses, and volunteers collaborated for screenings, women’s health consultations, and medicine support.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    category: "Medical Camp"
  },
  {
    title: "Back-to-School Support Week",
    date: "March 16, 2026",
    location: "Visakhapatnam, Andhra Pradesh",
    summary: "Students received uniforms, books, transportation support, and mentoring sessions before the academic year.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    category: "Education"
  }
];

export const gallery: GalleryItem[] = [
  {
    title: "Community Meal Service",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
    tag: "Food Drive"
  },
  {
    title: "Volunteer Coordination",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80",
    tag: "Volunteer"
  },
  {
    title: "Medical Outreach Story",
    type: "video",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80",
    tag: "Video"
  },
  {
    title: "Children Learning Center",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=80",
    tag: "Education"
  },
  {
    title: "Senior Care Visit",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80",
    tag: "Care"
  },
  {
    title: "Rural Development Review",
    type: "image",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    tag: "Village"
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Ananya Reddy",
    role: "Monthly Donor",
    quote:
      "SRC-Trust earns confidence through clarity. I always know where my contribution goes and the stories of impact feel deeply human."
  },
  {
    name: "Rahul Dev",
    role: "Volunteer Coordinator",
    quote:
      "What stands out is the dignity they bring to every outreach effort. We serve with structure, compassion, and real follow-through."
  },
  {
    name: "Saraswati",
    role: "Scholarship Beneficiary",
    quote:
      "Their support helped me stay in school when my family was struggling. I now want to become a teacher and give back."
  }
];

export const team: TeamMember[] = [
  {
    name: "S. Chandra Rao",
    role: "Founder & Managing Trustee",
    bio: "Leads SRC-Trust with a field-first philosophy centered on accountability, dignity, and sustainable community care."
  },
  {
    name: "Dr. Neha Varma",
    role: "Medical Outreach Director",
    bio: "Designs preventive care, camp logistics, and partnerships that take quality healthcare to underserved regions."
  },
  {
    name: "Irfan Ahmed",
    role: "Programs & Partnerships Lead",
    bio: "Builds collaborations with local leaders, schools, and donors to scale practical, high-impact interventions."
  }
];

export const donationTiers: DonationTier[] = [
  { amount: 1000, label: "Meal Support", impact: "Helps feed 10 people with essential meals." },
  { amount: 5000, label: "School Kit", impact: "Sponsors learning materials for 12 students." },
  { amount: 10000, label: "Health Access", impact: "Supports one mobile health camp day." },
  { amount: 25000, label: "Village Impact", impact: "Funds a focused rural welfare initiative." }
];

export const dashboardMetrics: DashboardMetric[] = [
  { label: "Donations This Month", value: "₹18.4L", trend: "+14.8% vs last month" },
  { label: "Pending Volunteers", value: "34", trend: "9 new applications today" },
  { label: "Published Campaigns", value: "12", trend: "3 scheduled for this week" },
  { label: "Media Assets", value: "1,286", trend: "96 uploads in the last 30 days" }
];

export const dashboardTables = {
  donations: [
    { donor: "Priya S.", amount: "₹25,000", mode: "Razorpay", campaign: "Medical Camps", status: "Successful" },
    { donor: "Arun Kumar", amount: "₹5,000", mode: "UPI", campaign: "Education Support", status: "Successful" },
    { donor: "NRI Giving Circle", amount: "₹1,20,000", mode: "Stripe", campaign: "Rural Development", status: "Processing" }
  ],
  volunteers: [
    { name: "V. Kiran", city: "Vijayawada", interest: "Food Drives", status: "Pending" },
    { name: "Farah Khan", city: "Kurnool", interest: "Medical Camps", status: "Approved" },
    { name: "David Raj", city: "Hyderabad", interest: "Education", status: "Interview" }
  ],
  posts: [
    { title: "Flood Relief Update", type: "Event", author: "Admin", status: "Published" },
    { title: "Scholarship Applications 2026", type: "Blog", author: "Programs Team", status: "Draft" },
    { title: "Nutrition Drive Recap", type: "News", author: "Media Desk", status: "Published" }
  ]
};

export const footerLinks = {
  programs: ["Education Support", "Medical Camps", "Emergency Help", "Women Empowerment"],
  organization: ["About SRC-Trust", "Annual Reports", "Transparency", "Volunteer Network"],
  connect: ["WhatsApp", "Instagram", "Facebook", "LinkedIn"]
};
