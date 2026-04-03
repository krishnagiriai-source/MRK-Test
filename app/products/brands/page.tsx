import type { Metadata } from "next";
import BrandsClient from "./BrandsClient";
import { SITE_CONFIG } from "@/lib/data";

export const metadata: Metadata = {
  title: "International Brand Partners — 22 Premium Brands",
  description: "Explore MRK Foods' portfolio of 22+ premium international food brands — Lee Kum Kee, Figaro, Urbani Truffles, La Valle, Cirio, Molino Pagani and many more. Import partners for India's finest kitchens.",
  alternates: { canonical: `${SITE_CONFIG.url}/products/brands` },
  openGraph: {
    title: "MRK Foods Brand Partners — 22 Premium International Brands",
    description: "22+ international brands from Italy, Spain, Hong Kong, Thailand, Germany and more. Trusted by India's 5-star hotels.",
  },
};

export default function BrandsPage() {
  return <BrandsClient />;
}
