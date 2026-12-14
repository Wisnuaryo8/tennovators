import type { Metadata } from "next";
import { UnitDashboardView } from "@/components/dashboard/views";

export const metadata: Metadata = {
  title: "Unit Dashboard",
};

export default function AdminUnitDashboard() {
  return <UnitDashboardView />;
}
