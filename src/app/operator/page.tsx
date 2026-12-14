import type { Metadata } from "next";
import {
  ActionBar,
  AvgFuelCard,
  CarbonProductionCard,
  Card,
  DashboardToolbar,
  DetailUnitCard,
  FuelConsumptionCard,
  Leaderboard,
  OperatorSummaryCard,
} from "@/components/dashboard/cards";
import s from "@/components/dashboard/dashboard.module.css";
import { operatorLeaderboard, operatorSelf } from "@/data/dashboard";

export const metadata: Metadata = {
  title: "Operator Dashboard",
};

export default function OperatorDashboard() {
  return (
    <div className={s.page}>
      <DashboardToolbar />
      <div className={s.stack}>
        <div className={`${s.row} ${s.rowTop}`}>
          <Card label="Detail unit">
            <DetailUnitCard />
          </Card>
          <OperatorSummaryCard />
          <Leaderboard
            scopes={[{ label: "Site", column: "Operator", rows: operatorLeaderboard, self: operatorSelf, selfNote: "you" }]}
          />
        </div>
        <div className={`${s.row} ${s.rowBottom}`}>
          <CarbonProductionCard />
          <FuelConsumptionCard />
          <AvgFuelCard />
        </div>
      </div>
      <ActionBar chatHref="/operator/chatbot" />
    </div>
  );
}
