import type { Metadata } from "next";
import BranchOfficesClient from "./BranchOfficesClient";
import { SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "Branch Offices — 8 Offices Across India",
  description: "MRK Foods has 8 offices across India — Mumbai (Head Office), Delhi, Kolkata, Jaipur, Hyderabad, Chennai, Bengaluru and Pune. Find your nearest branch.",
  alternates: { canonical: `${SITE_CONFIG.url}/contact/branch-offices` },
  openGraph: {
    title: "MRK Foods Branch Offices — Pan-India Presence",
    description: "8 strategic offices across India. Click any branch for full address, phone, email and Google Maps directions.",
  },
};

export default function BranchOfficesPage() {
  return <BranchOfficesClient />;
}
