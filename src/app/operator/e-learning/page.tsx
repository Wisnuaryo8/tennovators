import type { Metadata } from "next";
import { ELearning } from "@/components/elearning/ELearning";

export const metadata: Metadata = {
  title: "E-Learning",
};

export default function ELearningPage() {
  return <ELearning />;
}
