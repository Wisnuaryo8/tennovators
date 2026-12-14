"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import ui from "@/components/ui/ui.module.css";
import { useDismiss } from "@/components/ui/useDismiss";
import { operatorProfile, quota, site, unitCarbon, unitPopulation } from "@/data/dashboard";
import { useSession } from "@/lib/auth";
import { sendQuotaAlert, useProto } from "@/lib/store";
import { AvgFuelBlock, Card, DetailUnitCard, QuotaHeader, QuotaScoreRow, SelectBox } from "./cards";
import { Donut, HalfGauge, UnitBars } from "./charts";
import s from "./dashboard.module.css";

export function OperatorProfileCard() {
  const p = operatorProfile;
  return (
    <Card className={s.profileCard} label="Operator profile">
      <h2 className={s.cardTitle}>Operator Profile</h2>
      <div className={s.profileGroup}>
        <div className={s.profileTop}>
          <Image src={p.avatar} alt="" width={60} height={60} />
          <div>
            <strong>{p.name}</strong>
            <span className={s.profileMeta}>{p.id}</span>
            <p className={s.profileSite}>
              <Icon name="pin-small" size={14} />
              {p.site}
            </p>
          </div>
        </div>
        <div className={s.profileSection}>
          <h3>Contact Information</h3>
          <ul className={s.contactList}>
            <li>
              <Icon name="email" size={16} />
              <a href={`mailto:${p.email}`}>{p.email}</a>
            </li>
            <li>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
                <path
                  d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"
                  fill="#2c2e34"
                />
              </svg>
              <a href={`tel:${p.phone.replace(/[^+\d]/g, "")}`}>{p.phone}</a>
            </li>
          </ul>
        </div>
        <div className={s.profileSection}>
          <h3>Reports to</h3>
          <div className={s.supervisor}>
            <Image src={p.supervisor.avatar} alt="" width={36} height={36} />
            <div>
              <strong>{p.supervisor.name}</strong>
              <span>{p.supervisor.role}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function QuotaAlertCard() {
  const admin = useSession();
  const { quotaAlerts } = useProto();
  const sent = quotaAlerts.length > 0;
  const percent = Math.round((quota.used / quota.total) * 100);
  return (
    <Card className={s.quotaCard} label="Carbon quota and score">
      <QuotaScoreRow />
      <div className={s.alert}>
        <p>
          <b>{operatorProfile.name}</b> has used <b>{percent}%</b> of his quota
        </p>
        <button
          type="button"
          className={s.sendAlert}
          aria-pressed={sent}
          onClick={() => {
            if (!sent) sendQuotaAlert(admin?.name ?? "Admin");
          }}
        >
          {sent ? "Alert Sent" : "Send Alert"}
          {!sent && <Icon name="warning" size={18} />}
        </button>
      </div>
      <p className="sr-only" role="status">
        {sent ? `Alert sent to ${operatorProfile.name}. It shows up in his notifications.` : ""}
      </p>
    </Card>
  );
}

function MiniGauge({ value, color, flagColor, flagText }: { value: number; color: string; flagColor: string; flagText: string }) {
  return (
    <div className={s.miniGauge}>
      <span className={s.miniFlag} style={{ background: flagColor, color: flagText }}>
        Good
      </span>
      <HalfGauge size={98} value={value / 10} color={color} track="#e5e5e5" label={`Score ${value} out of 10, good`} />
      <span className={s.miniValue}>{value}</span>
    </div>
  );
}

function SiteQuota({ title, variant }: { title: string; variant: "site" | "company" }) {
  const left = quota.total - quota.used;
  return (
    <div className={s.siteQuotaCol}>
      <h3>{title}</h3>
      <div className={s.quota} data-small>
        <div className={s.quotaChart} style={{ paddingTop: 0 }}>
          {variant === "site" ? (
            <Donut
              width={166}
              height={140}
              cx={79}
              cy={70}
              title={`${title} carbon quota: ${quota.used}kg used, ${left}kg left`}
              segments={[
                { value: quota.used, color: "#ffd501" },
                { value: left, color: "#ccaa00" },
              ]}
              labels={[
                { text: `${left}kg`, x: 0, y: 13, line: "24,10 29,10 33,17" },
                { text: `${quota.used}kg`, x: 166, y: 11, anchor: "end", line: "137,8 131,8 124,17" },
              ]}
            />
          ) : (
            <Donut
              width={192}
              height={140}
              cx={79}
              cy={70}
              title={`${title} carbon quota: Site Kalimantan Selatan 195kg, quota used 500kg, quota left 55kg`}
              segments={[
                { value: 35, color: "#837116" },
                { value: 225, color: "#ffd501" },
                { value: 100, color: "#ccaa00" },
              ]}
              labels={[
                { text: "55kg", x: 0, y: 13, line: "24,10 29,10 33,17" },
                { text: "195kg", x: 137, y: 11, line: "112,22 124,8 133,8" },
                { text: "500kg", x: 160, y: 96, line: "149,80 152,92 158,92" },
              ]}
            />
          )}
        </div>
        <div className={s.quotaSide}>
          <ul className={s.legend}>
            <li>
              <i style={{ background: "#ffd501" }} />
              Quota Used
            </li>
            <li>
              <i style={{ background: "#ccaa00" }} />
              Quota Left
            </li>
            {variant === "company" && (
              <li>
                <i style={{ background: "#837116" }} />
                Site Kalimantan Selatan
              </li>
            )}
          </ul>
          <p className={s.quotaTotal}>
            <span>Quota Used</span>
            <span>
              <b>{quota.used}kg</b> <small>/ {quota.total}kg</small>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function SiteSummaryCard() {
  return (
    <Card className={s.siteCard} label="Site summary">
      <div className={s.siteHead}>
        <div className={s.siteName}>
          <h2>{site.name}</h2>
          <p>
            <Icon name="area" size={20} />
            {site.area} m²
          </p>
        </div>
        <ul className={s.siteTotals}>
          {site.totals.map((t) => (
            <li key={t.label}>
              {t.icon === "unit" ? (
                <Image src="/images/unit-truck.webp" alt="" width={36} height={26} />
              ) : (
                <Icon name={t.icon} width={36} height={t.icon === "helmet" ? 32 : 36} />
              )}
              <p>
                <span>{t.label}</span>
                <strong>{t.value}</strong>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className={s.siteBody}>
        <div className={s.siteQuota}>
          <QuotaHeader wide />
          <div className={s.siteQuotaCols}>
            <SiteQuota title="Site Kalimantan Selatan" variant="site" />
            <span className={s.vDivider} aria-hidden />
            <SiteQuota title="United Tractors" variant="company" />
          </div>
        </div>
        <span className={s.vDivider} aria-hidden />
        <div className={s.siteScores}>
          <div className={s.pill}>
            <h3>Score</h3>
            <Icon name="info-gold" size={16} />
          </div>
          <div className={s.siteScore}>
            <h3>Site Kalimantan Selatan</h3>
            <MiniGauge value={6.7} color="#837116" flagColor="#837116" flagText="#fff" />
          </div>
          <div className={s.siteScore}>
            <h3>United Tractors</h3>
            <MiniGauge value={6.7} color="#ffd500" flagColor="#ffd501" flagText="#2c2e34" />
          </div>
        </div>
      </div>
    </Card>
  );
}

export function UnitPopulationCard() {
  return (
    <Card className={s.softCard} label="Unit population">
      <div className={s.cardHead}>
        <h2 className={s.cardTitle}>Unit Population</h2>
        <Icon name="info-grey" size={16} />
      </div>
      <SelectBox label="All" options={unitPopulation.map((u) => u.label)} ariaLabel="Unit type" />
      <Image
        src="/images/unit-population.svg"
        alt="Unit population by type: excavators are the largest group, followed by dump trucks, bulldozers, motor graders and wheel loaders."
        width={233}
        height={200}
        className={s.population}
      />
      <ul className={s.populationLegend}>
        {unitPopulation.map((u) => (
          <li key={u.label}>
            <i style={{ background: u.color }} />
            {u.label}
          </li>
        ))}
      </ul>
    </Card>
  );
}

const SORTS = [
  { id: "high", label: "Highest first" },
  { id: "low", label: "Lowest first" },
  { id: "name", label: "Unit type A to Z" },
] as const;

export function UnitCarbonCard() {
  const [type, setType] = useState("All");
  const [sort, setSort] = useState<(typeof SORTS)[number]["id"]>("high");
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const menuId = useId();
  useDismiss(open, close, wrap, button);

  const rows = unitCarbon
    .filter((u) => type === "All" || u.label === type)
    .slice()
    .sort((a, b) => (sort === "name" ? a.label.localeCompare(b.label) : sort === "high" ? b.value - a.value : a.value - b.value));

  return (
    <Card className={`${s.softCard} ${s.unitCarbon}`} label="Carbon production by unit">
      <div className={s.cardHead}>
        <h2 className={s.cardTitle}>Unit - Carbon Production</h2>
        <Icon name="info-grey" size={16} />
      </div>
      <div className={s.unitCarbonFilter}>
        <SelectBox label="All" options={unitCarbon.map((u) => u.label)} ariaLabel="Unit type" value={type} onChange={setType} />
        <div className={s.sortWrap} ref={wrap}>
          <button
            ref={button}
            type="button"
            className={s.sortButton}
            aria-label={`Sort: ${SORTS.find((o) => o.id === sort)?.label}`}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name="filter-button" size={32} />
          </button>
          {open && (
            <div id={menuId} className={ui.popover} role="dialog" aria-label="Sort units">
              <h3>Sort by</h3>
              <ul className={s.sortList}>
                {SORTS.map((o) => (
                  <li key={o.id}>
                    <button
                      type="button"
                      aria-pressed={sort === o.id}
                      onClick={() => {
                        setSort(o.id);
                        close();
                        button.current?.focus();
                      }}
                    >
                      {o.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      <div className={s.unitCarbonChart}>
        <UnitBars rows={rows} />
      </div>
    </Card>
  );
}

export function UnitDetailSection() {
  return (
    <div className={s.unitSection}>
      <UnitSectionBar />
      <Card className={s.unitCard} label="Unit detail">
        <DetailUnitCard compact />
        <span className={s.vDivider} aria-hidden />
        <AvgFuelBlock />
      </Card>
    </div>
  );
}

function UnitSectionBar() {
  return (
    <div className={s.sectionBar} data-tone="grey" data-size="md">
      <h2>Unit</h2>
      <div className={s.sectionControls}>
        <SelectBox label="Excavator" options={unitCarbon.map((u) => u.label)} ariaLabel="Unit type" />
        <SelectBox label="PC300-8M2" ariaLabel="Unit model" />
      </div>
    </div>
  );
}

/** The operator who runs the selected unit (in the Figma file, Wisnu Aryo on the PC300-8M2). */
export function AssignedOperatorCard() {
  const p = operatorProfile;
  return (
    <Card className={s.summary} label="Assigned operator">
      <div className={s.assignedHead}>
        <h2 className={s.cardTitle}>Assigned Operator</h2>
        <Link href="/admin/operator" className={ui.textLink}>
          Open operator dashboard
        </Link>
      </div>
      <div className={s.profileTop}>
        <Image src={p.avatar} alt="" width={60} height={60} />
        <div>
          <strong>{p.name}</strong>
          <span className={s.profileMeta}>{p.id}</span>
          <p className={s.profileSite}>
            <Icon name="pin-small" size={14} />
            {p.site}
          </p>
        </div>
      </div>
      <QuotaScoreRow />
    </Card>
  );
}
