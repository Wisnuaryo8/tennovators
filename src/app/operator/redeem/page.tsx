import type { Metadata } from "next";
import { Redeem } from "@/components/credit/Redeem";

export const metadata: Metadata = {
  title: "Carbon Credit",
};

export default function RedeemPage() {
  return <Redeem />;
}
