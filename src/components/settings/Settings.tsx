"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { OperatorProfileCard } from "@/components/dashboard/admin";
import { Card } from "@/components/dashboard/cards";
import d from "@/components/dashboard/dashboard.module.css";
import { Dialog } from "@/components/ui/Dialog";
import ui from "@/components/ui/ui.module.css";
import { setRemembered, useRemembered, useSession, type Role } from "@/lib/auth";
import { resetPrototype, updateSettings, useProto, type Period, type Settings as SettingsShape } from "@/lib/store";
import st from "./settings.module.css";

const PERIODS: Period[] = ["Weekly", "Monthly", "Annual"];

export function Settings({ role }: { role: Role }) {
  const session = useSession();
  const remembered = useRemembered();
  const state = useProto();
  const settings = state.settings[role];
  const id = useId();
  const [confirmReset, setConfirmReset] = useState(false);
  const [status, setStatus] = useState("");

  const set = (patch: Partial<SettingsShape>) => {
    updateSettings(role, patch);
    setStatus("Saved.");
  };

  const notificationRows =
    role === "operator"
      ? [
          {
            key: "quotaAlerts" as const,
            title: "Carbon quota alerts",
            text: "Your quota use, and alerts your admin sends you.",
          },
          {
            key: "learningReminders" as const,
            title: "E-Learning reminders",
            text: "The next stage you have not finished yet.",
          },
        ]
      : [
          {
            key: "quotaAlerts" as const,
            title: "Operator quota warnings",
            text: "Operators who have used most of their carbon quota.",
          },
          {
            key: "resetRequests" as const,
            title: "Password reset requests",
            text: "Requests sent from the Forgot Password page.",
          },
        ];

  return (
    <div className={st.page}>
      <h1 className={d.pageTitle}>Setting</h1>

      <div className={st.grid}>
        <div className={st.profileCol}>
          {role === "operator" ? (
            <OperatorProfileCard />
          ) : (
            <Card className={d.profileCard} label="Your profile">
              <h2 className={d.cardTitle}>Your Profile</h2>
              <div className={d.profileTop}>
                {session && <Image src={session.avatar} alt="" width={60} height={60} />}
                <div>
                  <strong>{session?.name}</strong>
                  <span className={d.profileMeta}>Admin</span>
                </div>
              </div>
            </Card>
          )}
          <p className={ui.status}>Profile details are sample data from the Figma file and cannot be edited here.</p>
        </div>

        <div className={st.stack}>
          <Card className={st.card} label="Dashboard">
            <h2 className={d.cardTitle}>Dashboard</h2>
            <fieldset className={st.fieldset}>
              <legend>Default period</legend>
              <p className={st.help}>The period the dashboard opens on.</p>
              <div className={st.segments}>
                {PERIODS.map((p) => (
                  <label key={p} className={st.segment}>
                    <input
                      type="radio"
                      name={`${id}-period`}
                      value={p}
                      checked={settings.defaultPeriod === p}
                      onChange={() => set({ defaultPeriod: p })}
                    />
                    <span>{p}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </Card>

          <Card className={st.card} label="Notifications">
            <h2 className={d.cardTitle}>Notifications</h2>
            <div>
              {notificationRows.map((row) => (
                <label key={row.key} className={ui.switchRow}>
                  <span className={ui.switchText}>
                    <strong>{row.title}</strong>
                    <span>{row.text}</span>
                  </span>
                  <span className={ui.switch}>
                    <input
                      type="checkbox"
                      role="switch"
                      checked={settings[row.key]}
                      onChange={(e) => set({ [row.key]: e.target.checked })}
                    />
                    <i aria-hidden />
                  </span>
                </label>
              ))}
            </div>
          </Card>

          <Card className={st.card} label="Session">
            <h2 className={d.cardTitle}>Session</h2>
            <label className={ui.switchRow}>
              <span className={ui.switchText}>
                <strong>Keep me signed in on this device</strong>
                <span>When this is off, closing the tab signs you out. Same as Remember Me on the login page.</span>
              </span>
              <span className={ui.switch}>
                <input
                  type="checkbox"
                  role="switch"
                  checked={remembered}
                  onChange={(e) => {
                    setRemembered(e.target.checked);
                    setStatus("Saved.");
                  }}
                />
                <i aria-hidden />
              </span>
            </label>
          </Card>

          <Card className={st.card} label="Prototype data">
            <h2 className={d.cardTitle}>Prototype Data</h2>
            <p className={st.help}>
              Vouchers, sent alerts, reset requests, read notifications and these settings are kept in this browser only.
            </p>
            <div>
              <button type="button" className={ui.secondary} onClick={() => setConfirmReset(true)}>
                Reset prototype data
              </button>
            </div>
          </Card>

          <p className={ui.status} role="status">
            {status}
          </p>
        </div>
      </div>

      <Dialog open={confirmReset} onClose={() => setConfirmReset(false)} title="Reset prototype data?">
        <p className={st.confirmText}>
          This deletes the vouchers, alerts, reset requests and read notifications saved in this browser, and puts every
          setting back to its default. You stay signed in.
        </p>
        <div className={ui.actions}>
          <button type="button" className={ui.secondary} onClick={() => setConfirmReset(false)}>
            Cancel
          </button>
          <button
            type="button"
            className={ui.primary}
            onClick={() => {
              resetPrototype();
              setConfirmReset(false);
              setStatus("Prototype data reset.");
            }}
          >
            Reset data
          </button>
        </div>
      </Dialog>
    </div>
  );
}
