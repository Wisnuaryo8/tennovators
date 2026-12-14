import type { Metadata } from "next";
import { SiteSummaryCard, UnitCarbonCard, UnitDetailSection, UnitPopulationCard } from "@/components/dashboard/admin";
import {
  ActionBar,
  AvgFuelCard,
  CarbonProductionCard,
  DashboardToolbar,
  FuelConsumptionCard,
  Leaderboard,
  SectionBar,
  SelectBox,
} from "@/components/dashboard/cards";
import s from "@/components/dashboard/dashboard.module.css";
import { operatorLeaderboard, operatorSelf, siteLeaderboard, siteSelf } from "@/data/dashboard";

export const metadata: Metadata = {
  title: "Site Dashboard",
};

export default function AdminSiteDashboard() {
  return (
    <div className={s.page}>
      <DashboardToolbar />
      <div className={s.stack}>
        <div className={s.rowSite}>
          <SiteSummaryCard />
          <Leaderboard
            scopes={[
              { label: "Site", column: "Site", rows: siteLeaderboard, self: siteSelf, selfNote: "this site" },
              { label: "Operator", column: "Operator", rows: operatorLeaderboard, self: operatorSelf, selfNote: "from this site" },
            ]}
          />
        </div>
        <SectionBar title="Site Scope" tone="grey" size="md">
          <SelectBox label="All" options={["Site Kalimantan Selatan"]} ariaLabel="Site scope" />
        </SectionBar>
        <div className={`${s.row} ${s.rowBottom}`}>
          <CarbonProductionCard />
          <FuelConsumptionCard />
          <AvgFuelCard />
        </div>
        <div className={s.rowUnits}>
          <UnitPopulationCard />
          <UnitCarbonCard />
          <UnitDetailSection />
        </div>
      </div>
      <ActionBar chatHref="/admin/chatbot" />
    </div>
  );
}
