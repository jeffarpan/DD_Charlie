import type { Metadata } from "next";
import { BrandApplicationsPage } from "@/components/sections/brand-applications/BrandApplicationsPage";

export const metadata: Metadata = { title: "Presentations & Pitch Decks · Brand Applications — Deer Designer Brand OS" };

export default function PresentationsPage() {
  return <BrandApplicationsPage tab="presentations" />;
}
