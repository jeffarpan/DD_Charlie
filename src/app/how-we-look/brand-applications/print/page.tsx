import type { Metadata } from "next";
import { BrandApplicationsPage } from "@/components/sections/brand-applications/BrandApplicationsPage";

export const metadata: Metadata = { title: "Print Media · Brand Applications — Deer Designer Brand OS" };

export default function PrintMediaPage() {
  return <BrandApplicationsPage tab="print" />;
}
