"use client";

import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { useDismiss } from "@/components/ui/useDismiss";
import type { Role } from "@/lib/auth";
import { formatStamp } from "@/lib/format";
import { noticesFor } from "@/lib/notifications";
import { markRead, useProto } from "@/lib/store";
import s from "./shell.module.css";

export function Notifications({ role }: { role: Role }) {
  const state = useProto();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, close, wrap, button);

  const notices = noticesFor(role, state);
  const unread = notices.filter((n) => !state.read.includes(n.id));
  const settings = state.settings[role];
  const allOff = !settings.quotaAlerts && (role === "operator" ? !settings.learningReminders : !settings.resetRequests);

  return (
    <div className={s.notify} ref={wrap}>
      <button
        ref={button}
        type="button"
        className={s.iconButton}
        aria-label={unread.length ? `Notifications, ${unread.length} unread` : "Notifications"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="bell" size={30} />
        {unread.length > 0 && (
          <span className={s.badge} aria-hidden>
            {unread.length > 9 ? "9+" : unread.length}
          </span>
        )}
      </button>

      {open && (
        <div id={panelId} className={s.notifyPanel} role="dialog" aria-label="Notifications">
          <div className={s.notifyHead}>
            <h2>Notifications</h2>
            <button
              type="button"
              className={s.markRead}
              disabled={unread.length === 0}
              onClick={() => markRead(notices.map((n) => n.id))}
            >
              Mark all as read
            </button>
          </div>

          {notices.length === 0 ? (
            <div className={s.notifyEmpty}>
              <strong>No notifications</strong>
              {allOff ? (
                <p>
                  Notifications are turned off.{" "}
                  <Link href={`/${role}/settings`} onClick={close}>
                    Turn them on in Setting
                  </Link>
                  .
                </p>
              ) : (
                <p>Quota alerts and voucher updates will show up here.</p>
              )}
            </div>
          ) : (
            <ul className={s.notifyList}>
              {notices.map((n) => {
                const isUnread = !state.read.includes(n.id);
                const body = (
                  <>
                    <span className={s.notifyIcon}>
                      <Icon name={n.icon} size={20} />
                    </span>
                    <span className={s.notifyText}>
                      <strong>{n.title}</strong>
                      <span>{n.body}</span>
                      {n.at && <time dateTime={new Date(n.at).toISOString()}>{formatStamp(n.at)}</time>}
                    </span>
                    {isUnread && (
                      <span className={s.unreadDot}>
                        <span className="sr-only">Unread</span>
                      </span>
                    )}
                  </>
                );
                return (
                  <li key={n.id}>
                    {n.href ? (
                      <Link
                        href={n.href}
                        className={s.notifyItem}
                        data-unread={isUnread}
                        onClick={() => {
                          markRead([n.id]);
                          close();
                        }}
                      >
                        {body}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className={s.notifyItem}
                        data-unread={isUnread}
                        onClick={() => markRead([n.id])}
                      >
                        {body}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
