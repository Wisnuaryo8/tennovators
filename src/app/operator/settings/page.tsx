import type { Metadata } from "next";
import { Settings } from "@/components/settings/Settings";

export const metadata: Metadata = {
  title: "Setting",
};

export default function SettingsPage() {
  return <Settings role="operator" />;
}
