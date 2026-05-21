import type { LucideIcon } from "lucide-react";

export type Stat = {
  label: string;
  value: string;
  note: string;
};

export type Activity = {
  title: string;
  description: string;
  impact: string;
  icon: LucideIcon;
};

export type EventItem = {
  title: string;
  date: string;
  location: string;
  summary: string;
  image: string;
  category: string;
};

export type GalleryItem = {
  title: string;
  type: "image" | "video";
  image: string;
  tag: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
};

export type DonationTier = {
  amount: number;
  label: string;
  impact: string;
};

export type DashboardMetric = {
  label: string;
  value: string;
  trend: string;
};
