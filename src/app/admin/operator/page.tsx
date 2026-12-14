import type { Metadata } from "next";
import { AdminOperatorView } from "@/components/dashboard/views";

export const metadata: Metadata = {
  title: "Operator Dashboard",
};

export default function AdminOperatorDashboard() {
  return <AdminOperatorView />;
}
