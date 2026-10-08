import type { Metadata } from "next";
import { BrandApplicationsPage } from "@/components/sections/brand-applications/BrandApplicationsPage";

export const metadata: Metadata = { title: "Social Media · Brand Applications — Deer Designer Brand OS" };

export default function SocialMediaPage() {
  return <BrandApplicationsPage tab="social" />;
}
