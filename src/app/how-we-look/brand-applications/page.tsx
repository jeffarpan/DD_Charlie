import type { Metadata } from "next";
import { BrandApplicationsPage } from "@/components/sections/brand-applications/BrandApplicationsPage";

export const metadata: Metadata = { title: "Brand Applications — Deer Designer Brand OS" };

export default function WebsiteTabPage() {
  return <BrandApplicationsPage tab="website" />;
}
