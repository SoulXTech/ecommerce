import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "The counter — Admin — Ember & Drift",
  description:
    "Manage sample figures, product stock, prices, orders, and homepage marquee banners for Ember & Drift.",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
