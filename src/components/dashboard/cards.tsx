"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import {
  carbonProduction,
  fuelConsumption,
  operatorProfile,
  quota,
  ratios,
  score,
  unit,
  type LeaderRow,
} from "@/data/dashboard";
import { CarbonProductionChart, Donut, FuelConsumptionChart, FuelScale, HalfGauge } from "./charts";
import s from "./dashboard.module.css";

export function Card({ className = "", children, label }: { className?: string; children: ReactNode; label?: string }) {
  return (
    <section className={`${s.card} ${className}`} aria-label={label}>
      {children}
    </section>
  );
}

function Co2() {
  return (
    <>
      CO<sub>2</sub>
    </>
  );
}

export function Unit({ children }: { children: ReactNode }) {
  return <span className={s.unitText}>{children}</span>;
}

export function ExpandMark() {
  return (
    <span className={s.expand} aria-hidden>
      <svg width="16" height="16" viewBox="0 0 16 16">
        <path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="#2c2e34" strokeWidth="1.8" />
      </svg>
    </span>
  );
}

export function SelectBox({
  label,
  options,
  className = "",
  ariaLabel,
}: {
  label: string;
  options?: string[];
  className?: string;
  ariaLabel: string;
}) {
  return (
    <label className={`${s.selectBox} ${className}`}>
      <span className="sr-only">{ariaLabel}</span>
      <select defaultValue={label}>
        {[label, ...(options ?? []).filter((o) => o !== label)].map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <Icon name="select-caret" width={8} height={5} className={s.selectCaret} />
    </label>
  );
}

/* Page header: title, period tabs, range picker */

const PERIODS = ["Weekly", "Monthly", "Annual"] as const;

export function DashboardToolbar({ title = "Dashboard" }: { title?: string }) {
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>("Weekly");
  return (
    <div className={s.toolbar}>
      <h1 className={s.pageTitle}>{title}</h1>
      <div className={s.periods} role="group" aria-label="Period">
        {PERIODS.map((p) => (
          <button key={p} type="button" className={s.period} aria-pressed={period === p} onClick={() => setPeriod(p)}>
            {p}
          </button>
        ))}
      </div>
      <button type="button" className={s.range}>
        <span className={s.rangeLabel}>
          <Icon name="calendar" size={22} />
          This Week
        </span>
        <Icon name="select-button" size={34} />
      </button>
    </div>
  );
}

export function ActionBar({ chatHref }: { chatHref: string }) {
  return (
    <div className={s.actions}>
      <Link href={chatHref} className={s.generate}>
        Generate Analysis
        <Icon name="sparkles" size={21} />
      </Link>
      <div className={s.export}>
        <span id="export-label">Export as</span>
        <button type="button" className={s.exportBox} aria-labelledby="export-label export-format" onClick={() => window.print()}>
          <span id="export-format">PDF</span>
          <Icon name="select-caret" width={8} height={5} />
        </button>
      </div>
    </div>
  );
}

/* Section bar with a yellow edge, used for "Operator", "Site Scope", "Unit" */

export function SectionBar({
  title,
  tone = "white",
  size = "lg",
  children,
}: {
  title: string;
  tone?: "white" | "grey";
  size?: "lg" | "md";
  children?: ReactNode;
}) {
  return (
    <div className={s.sectionBar} data-tone={tone} data-size={size}>
      <h2>{title}</h2>
      {children && <div className={s.sectionControls}>{children}</div>}
    </div>
  );
}

export function UnitTypeSelect() {
  return (
    <label className={s.fieldSelect}>
      <span className="sr-only">Unit type</span>
      <select defaultValue="">
        <option value="">Select Unit Type</option>
        {["Excavator", "Wheel Loader", "Bulldozer", "Motor Grader", "Dump Truck"].map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <Icon name="select-button" size={28} className={s.fieldButton} />
    </label>
  );
}

export function SearchField({ placeholder, size = 28 }: { placeholder: string; size?: 28 | 34 }) {
  return (
    <form className={s.search} data-size={size} role="search" onSubmit={(e) => e.preventDefault()}>
      <input type="search" placeholder={placeholder} aria-label={placeholder} />
      <button type="submit" aria-label="Search">
        <Icon name="search-button" size={size} />
      </button>
    </form>
  );
}

/* Cards */

export function DetailUnitCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className={s.detailUnit} data-compact={compact}>
      <h2 className={compact ? s.blockTitleSm : s.cardTitle}>Detail Unit</h2>
      <Image
        src={unit.image}
        alt="Komatsu PC300-8M2 hydraulic excavator"
        width={211}
        height={154}
        className={s.unitImage}
      />
      <div className={s.unitName}>
        <strong>{unit.model}</strong>
        <span>{unit.type}</span>
      </div>
      <dl className={s.specs}>
        <div>
          <dt>Bucket Capacity</dt>
          <dd>
            : <b>{unit.bucket}</b>
          </dd>
        </div>
        <div>
          <dt>Fuel Capacity</dt>
          <dd>
            : <b>{unit.fuel}</b>
          </dd>
        </div>
      </dl>
    </div>
  );
}

export function QuotaHeader({ title = "Carbon Quota", wide = false }: { title?: string; wide?: boolean }) {
  return (
    <div className={s.pill} data-wide={wide}>
      <h3>
        {title}
        {title === "Carbon Quota" && (
          <Unit>
            (kg <Co2 />)
          </Unit>
        )}
      </h3>
      <Icon name="info-gold" size={16} />
    </div>
  );
}

export function QuotaDonut({ small = false }: { small?: boolean }) {
  const left = quota.total - quota.used;
  return (
    <div className={s.quota} data-small={small}>
      <div className={s.quotaChart}>
        <Donut
          width={166}
          height={140}
          cx={79}
          cy={70}
          title={`Carbon quota: ${quota.used}kg used, ${left}kg left of ${quota.total}kg`}
          segments={[
            { value: quota.used, color: "#ffd501" },
            { value: left, color: "#ccaa00" },
          ]}
          labels={[
            { text: `${left}kg`, x: 0, y: 13, line: "24,10 29,10 33,17" },
            { text: `${quota.used}kg`, x: 166, y: 11, anchor: "end", line: "137,8 131,8 124,17" },
          ]}
        />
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
        </ul>
        <p className={s.quotaTotal}>
          <span>Quota Used</span>
          <span>
            <b>{quota.used}kg</b> <small>/ {quota.total}kg</small>
          </span>
        </p>
      </div>
    </div>
  );
}

export function ScoreGauge() {
  return (
    <div className={s.score}>
      <span className={s.flag}>
        <Icon name="normal-flag" width={65} height={31} />
        <span>{score.label}</span>
      </span>
      <HalfGauge size={184} value={score.value / score.max} color="#ffd501" track="rgba(190,190,190,0.2)" label={`Score ${score.value} out of ${score.max}, ${score.label}`} />
      <span className={s.scoreValue}>{score.value}</span>
    </div>
  );
}

export function QuotaScoreRow() {
  return (
    <div className={s.quotaScore}>
      <div className={s.quotaBlock}>
        <QuotaHeader />
        <QuotaDonut />
      </div>
      <span className={s.vDivider} aria-hidden />
      <div className={s.scoreBlock}>
        <div className={s.pill}>
          <h3>Score</h3>
          <Icon name="info-gold" size={16} />
        </div>
        <ScoreGauge />
      </div>
    </div>
  );
}

export function OperatorSummaryCard() {
  return (
    <Card className={s.summary} label="Operator summary">
      <div className={s.summaryTop}>
        <div className={s.me}>
          <Image src={operatorProfile.avatar} alt="" width={60} height={60} className={s.meAvatar} />
          <div>
            <p className={s.meName}>{operatorProfile.name}</p>
            <p className={s.meSite}>
              <Icon name="pin" size={20} />
              {operatorProfile.site}
            </p>
          </div>
        </div>
        <div className={s.credit}>
          <Icon name="coin" size={36} />
          <p>
            <span>Carbon Credit</span>
            <strong>{operatorProfile.credit}</strong>
          </p>
        </div>
        <button type="button" className={s.redeem}>
          <Icon name="redeem" size={36} />
          Redeem
        </button>
      </div>
      <QuotaScoreRow />
    </Card>
  );
}

export function Leaderboard({
  rows,
  self,
  withSelect = false,
}: {
  rows: LeaderRow[];
  self: { rank: number; name: string; score: string };
  withSelect?: boolean;
}) {
  return (
    <Card className={s.leaderboard} label="Leaderboard">
      <div className={s.cardHead}>
        <h2 className={s.cardTitle}>Leaderboard</h2>
        <ExpandMark />
      </div>
      {withSelect && <SelectBox label="Site" options={["Operator"]} ariaLabel="Leaderboard scope" className={s.lbSelect} />}
      <div className={s.lbTable} data-select={withSelect}>
        <div className={s.lbHead}>
          <span>Site</span>
          <span>Score</span>
        </div>
        <ol className={s.lbList} tabIndex={0} aria-label="Ranking">
          {rows.map((r, i) => (
            <li key={`${r.name}-${i}`}>
              <span>
                {i + 1}. {r.name}
              </span>
              <span>{r.score}</span>
            </li>
          ))}
        </ol>
        <p className={s.lbSelf}>
          <span>
            {self.rank}. {self.name}
          </span>
          <span>{self.score}</span>
        </p>
      </div>
    </Card>
  );
}

export function CarbonProductionCard() {
  const c = carbonProduction;
  return (
    <Card className={s.production} label="Carbon production">
      <div className={s.cardHead}>
        <h2 className={s.cardTitle}>
          Carbon Production
          <Unit>
            (kg <Co2 />)
          </Unit>
        </h2>
        <ExpandMark />
      </div>
      <div className={s.productionBody}>
        <div className={s.productionSide}>
          <ul className={s.legendLg}>
            <li>
              <i style={{ background: "#ffd501" }} />
              Actual
            </li>
            <li>
              <i style={{ background: "#837116" }} />
              Forecast
            </li>
          </ul>
          <dl className={s.stats}>
            <dt>Total:</dt>
            <dd>{c.total}</dd>
            <dd className={s.change}>
              <svg width="13" height="11" viewBox="0 0 13 11" aria-hidden>
                <path d="M6.5 0 13 11H0Z" fill="#d93535" />
              </svg>
              <span className="sr-only">Up </span>
              {c.change}
            </dd>
            <dt>Average:</dt>
            <dd>{c.average}</dd>
          </dl>
        </div>
        <CarbonProductionChart days={c.days} values={c.values} lastActual={c.lastActual} />
      </div>
    </Card>
  );
}

export function FuelConsumptionCard() {
  return (
    <Card className={s.fuel} label="Fuel consumption">
      <div className={s.cardHead}>
        <h2 className={s.cardTitle}>
          Fuel Consumption <Unit>(Liters)</Unit>
        </h2>
        <Icon name="info-grey" size={16} />
      </div>
      <FuelConsumptionChart {...fuelConsumption} />
    </Card>
  );
}

export function AvgFuelBlock({ value = 17.5 }: { value?: number }) {
  return (
    <div className={s.avgFuel}>
      <div className={s.cardHead}>
        <h2 className={s.blockTitle}>
          Avg Fuel Consumption <Unit>(Liters)</Unit>
        </h2>
        <Icon name="info-grey" size={16} />
      </div>
      <FuelScale value={value} label={`Average fuel consumption ${value} liters on a 0 to 20 scale`} />
      <hr className={s.hr} />
      <ul className={s.ratios}>
        {ratios.map((r) => (
          <li key={r.label}>
            <span className={s.ratioLabel}>{r.label}</span>
            <span className={s.ratioGauge}>
              <HalfGauge size={94} value={r.value} color={r.color} track="rgba(190,190,190,0.4)" label={`${r.label} ${r.value}`} />
              <span aria-hidden>{r.value}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AvgFuelCard({ value }: { value?: number }) {
  return (
    <Card className={s.avgFuelCard} label="Average fuel consumption">
      <AvgFuelBlock value={value} />
    </Card>
  );
}
