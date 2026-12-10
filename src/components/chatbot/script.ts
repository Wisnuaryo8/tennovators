// Scripted replies for the front-end prototype. No language model is connected.

import { carbonProduction, fuelConsumption, quota, score } from "@/data/dashboard";

export type Topic = {
  title: string;
  icon: string;
  items: string[];
  /** Items that can be sent as a prompt. */
  prompts: boolean;
};

export const topics: Topic[] = [
  {
    title: "Examples",
    icon: "chat-topic",
    prompts: true,
    items: [
      "How is my carbon score calculated?",
      "Why did fuel use rise on 21 Nov?",
      "How much carbon quota do I have left?",
    ],
  },
  {
    title: "Capabilities",
    icon: "chat-topic",
    prompts: false,
    items: [
      "Explains your carbon and fuel figures in plain words.",
      "Suggests ways to cut idling and fuel use on site.",
      "Remembers what you said earlier in the conversation.",
    ],
  },
  {
    title: "Limitations",
    icon: "chat-topic",
    prompts: false,
    items: [
      "May occasionally generate incorrect information.",
      "May occasionally produce harmful instructions or biased content.",
      "Limited knowledge of world and events after 2021.",
    ],
  },
];

export const starterHistory = [
  "This week’s analysis",
  "How to reduce carbon emissions?",
  "Can you provide me some actionable steps to reduce carbon?",
];

const peakIndex = fuelConsumption.values.indexOf(Math.max(...fuelConsumption.values));

const replies: { match: RegExp; text: string }[] = [
  {
    match: /score/i,
    text: `Your score this week is ${score.value} out of ${score.max}, which sits in the "${score.label}" band. It combines fuel used per working hour, idling time, travel ratio and how much of your carbon quota you have used.`,
  },
  {
    match: /fuel|21 nov|liter/i,
    text: `Fuel use peaked at ${fuelConsumption.values[peakIndex].toFixed(1)} L on ${fuelConsumption.days[peakIndex]}. Days like that usually come from longer idling between loads or more travel without a bucket load. Shutting the engine down during long waits is the quickest fix.`,
  },
  {
    match: /quota|left|remaining/i,
    text: `You have used ${quota.used}kg of your ${quota.total}kg carbon quota, so ${quota.total - quota.used}kg is left for this period.`,
  },
  {
    match: /analysis|week/i,
    text: `This week you produced ${carbonProduction.total} of CO2, about ${carbonProduction.average} per day. Production rose ${carbonProduction.change} against last week, and the forecast keeps rising if idling stays at the current level.`,
  },
  {
    match: /reduce|cut|lower|step|action/i,
    text: "Three habits move the numbers most: cut idling between loads, use Economy (E) mode for loading work, and plan routes so the unit travels loaded more often.",
  },
];

export function replyTo(message: string): string {
  const hit = replies.find((r) => r.match.test(message));
  return (
    hit?.text ??
    "I can answer questions about your carbon production, fuel use, quota and score. Try one of the examples, or ask about a specific day."
  );
}
