import { CalendarDays, Briefcase, Users, Settings } from "lucide-react";

export type subParagraph = {
  id: string;
  heading: string;
  text: string;
};

export const subParagraphs: subParagraph[] = [
  {
    id: "manage",
    heading: "Manage",
    text: "Manage bookings, sales, clients, locations, team members. Analyse your business with advanced reporting and analytics.",
  },
  {
    id: "grow",
    heading: "Grow",
    text: "Win new clients on the world’s largest beauty and wellness marketplace. Keep them coming back with marketing features.",
  },
  {
    id: "get-paid",
    heading: "Get paid",
    text: "Get paid fast with seamless payment processing. Reduce no-shows with upfront payments and simplify checkout.",
  },
];

export const links = [
  //icon must equal a image link e.g. "/assets/icons/calendar.svg"
  {
    icon: CalendarDays,
    url: "/owner/calendar",
  },
  {
    icon: Briefcase,
    url: "/owner/services",
  },
  {
    icon: Users,
    url: "/owner/customers",
  },
  {
    icon: Settings,
    url: "/owner/settings",
  },
];

export const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const hours = [9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8];
