"use client";

import { useState } from "react";
import ui from "@/components/ui/ui.module.css";
import { operatorProfile, unit } from "@/data/dashboard";
import { AssignedOperatorCard, OperatorProfileCard, QuotaAlertCard, UnitCarbonCard } from "./admin";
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
  SelectBox,
  UNIT_TYPES,
  UnitTypeSelect,
} from "./cards";
import s from "./dashboard.module.css";

/** The sample data has one operator, Wisnu Aryo, who runs an excavator. */
const SAMPLE_UNIT_TYPE = "Excavator";

export function AdminOperatorView() {
  const [type, setType] = useState("");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const typeMatches = type === "" || type === SAMPLE_UNIT_TYPE;
  const queryMatches = q === "" || operatorProfile.name.toLowerCase().includes(q) || operatorProfile.id.includes(q);

  return (
    <div className={s.page}>
      <DashboardToolbar />
      <SectionBar title="Operator">
        <UnitTypeSelect value={type} onChange={setType} />
        <SearchField placeholder="Search Operator" value={query} onChange={setQuery} />
      </SectionBar>
      {typeMatches && queryMatches ? (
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
      ) : (
        <Card className={s.noResult} label="No operator found">
          <strong>No operator matches these filters</strong>
          <p>
            {!typeMatches
              ? `No operator runs a ${type.toLowerCase()} in this prototype's sample data. ${operatorProfile.name} runs an excavator.`
              : `Nobody is called "${query.trim()}". Search by name or operator ID, for example ${operatorProfile.id}.`}
          </p>
          <button
            type="button"
            className={ui.secondary}
            onClick={() => {
              setType("");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        </Card>
      )}
      <ActionBar chatHref="/admin/chatbot" />
    </div>
  );
}

export function UnitDashboardView() {
  const [type, setType] = useState(SAMPLE_UNIT_TYPE);
  const hasData = type === SAMPLE_UNIT_TYPE;

  return (
    <div className={s.page}>
      <DashboardToolbar />
      <SectionBar title="Unit">
        <SelectBox label={SAMPLE_UNIT_TYPE} options={UNIT_TYPES} ariaLabel="Unit type" value={type} onChange={setType} />
        {hasData && <SelectBox label={unit.model} ariaLabel="Unit model" />}
      </SectionBar>
      {hasData ? (
        <div className={s.stack}>
          <div className={`${s.row} ${s.rowTop}`}>
            <Card label="Detail unit">
              <DetailUnitCard />
            </Card>
            <AssignedOperatorCard />
            <AvgFuelCard />
          </div>
          <div className={`${s.row} ${s.rowBottom}`}>
            <CarbonProductionCard />
            <FuelConsumptionCard />
            <UnitCarbonCard />
          </div>
        </div>
      ) : (
        <Card className={s.noResult} label="No unit data">
          <strong>No {type.toLowerCase()} readings yet</strong>
          <p>
            This prototype only has Komtrax-style sample readings for one unit, the {unit.model} excavator. Other units appear
            here once live data is connected.
          </p>
          <button type="button" className={ui.secondary} onClick={() => setType(SAMPLE_UNIT_TYPE)}>
            Show the {unit.model}
          </button>
        </Card>
      )}
      <ActionBar chatHref="/admin/chatbot" />
    </div>
  );
}
