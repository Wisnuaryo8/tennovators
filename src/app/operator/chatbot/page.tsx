import type { Metadata } from "next";
import { Chatbot } from "@/components/chatbot/Chatbot";

export const metadata: Metadata = {
  title: "Chatbot",
};

export default function OperatorChatbotPage() {
  return <Chatbot />;
}
