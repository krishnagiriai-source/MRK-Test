import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Blog — Recipes, Product Insights & Industry News",
  description: "MRK Foods blog — recipes from India's top chefs, product insights on premium international brands, and industry news from the food import and hospitality sector.",
  alternates: { canonical: `${SITE_CONFIG.url}/blog` },
};

export default function BlogPage() {
  return <BlogClient />;
}
