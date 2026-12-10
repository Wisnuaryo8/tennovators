import type { Metadata } from "next";
import { OperatorProfileCard, QuotaAlertCard } from "@/components/dashboard/admin";
import {
  ActionBar,
  AvgFuelCard,
  CarbonProductionCard,
  Card,
  DashboardToolbar,
  DetailUnitCard,
  FuelConsumptionCard,
  SearchField,
  SectionBar,
  UnitTypeSelect,
} from "@/components/dashboard/cards";
import s from "@/components/dashboard/dashboard.module.css";

export const metadata: Metadata = {
  title: "Operator Dashboard",
};

export default function AdminOperatorDashboard() {
  return (
    <div className={s.page}>
      <DashboardToolbar />
      <SectionBar title="Operator">
        <UnitTypeSelect />
        <SearchField placeholder="Search Operator" />
      </SectionBar>
      <div className={s.stack}>
        <div className={`${s.row} ${s.rowTop}`}>
          <OperatorProfileCard />
          <QuotaAlertCard />
          <Card label="Detail unit">
            <DetailUnitCard />
          </Card>
        </div>
        <div className={`${s.row} ${s.rowBottom}`}>
          <CarbonProductionCard />
          <FuelConsumptionCard />
          <AvgFuelCard />
        </div>
      </div>
      <ActionBar chatHref="/admin/chatbot" />
    </div>
  );
}
