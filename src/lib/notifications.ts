import type { Role } from "./auth";
import { formatRupiah } from "./format";
import type { ProtoState } from "./store";
import { operatorProfile, quota } from "@/data/dashboard";

export type Notice = {
  id: string;
  title: string;
  body: string;
  href?: string;
  /** Epoch ms for events that happened in the prototype; sample-data notices have none. */
  at?: number;
  icon: "warning" | "coin" | "nav-elearning" | "lock";
};

const percent = Math.round((quota.used / quota.total) * 100);

/** Notifications are built from the sample data plus what happened in this browser. */
export function noticesFor(role: Role, state: ProtoState): Notice[] {
  const settings = state.settings[role];
  const timed: Notice[] = [];
  const standing: Notice[] = [];

  if (role === "operator") {
    if (settings.quotaAlerts) {
      for (const alert of state.quotaAlerts) {
        timed.push({
          id: alert.id,
          title: `${alert.from} sent you a quota alert`,
          body: `You have used ${percent}% of your carbon quota this week.`,
          href: "/operator",
          at: alert.at,
          icon: "warning",
        });
      }
      standing.push({
        id: "operator-quota",
        title: `You have used ${percent}% of your carbon quota`,
        body: `${quota.used} of ${quota.total} kg CO₂ this week.`,
        href: "/operator",
        icon: "warning",
      });
    }
    for (const voucher of state.vouchers) {
      timed.push({
        id: voucher.id,
        title: `Your ${formatRupiah(voucher.amount)} voucher is ready`,
        body: `Code ${voucher.code}`,
        href: "/operator/redeem",
        at: voucher.at,
        icon: "coin",
      });
    }
    if (settings.learningReminders) {
      standing.push({
        id: "operator-stage-2",
        title: "Stage 2 is waiting for you",
        body: "Introduction to Carbon Tax, 30 mins.",
        href: "/operator/e-learning",
        icon: "nav-elearning",
      });
    }
  } else {
    if (settings.resetRequests) {
      for (const request of state.resetRequests) {
        timed.push({
          id: request.id,
          title: `${request.name} asked for a password reset`,
          body: `Username ${request.username}. Contact them to set a new password.`,
          at: request.at,
          icon: "lock",
        });
      }
    }
    if (settings.quotaAlerts) {
      const sent = state.quotaAlerts.length > 0;
      standing.push({
        id: "admin-quota",
        title: `${operatorProfile.name} has used ${percent}% of his quota`,
        body: sent ? "You already sent him an alert." : "Send him an alert from the Operator Dashboard.",
        href: "/admin/operator",
        icon: "warning",
      });
    }
  }

  timed.sort((a, b) => (b.at ?? 0) - (a.at ?? 0));
  return [...timed, ...standing];
}
