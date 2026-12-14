"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { Card, SectionBar, useCreditBalance } from "@/components/dashboard/cards";
import d from "@/components/dashboard/dashboard.module.css";
import { Dialog } from "@/components/ui/Dialog";
import ui from "@/components/ui/ui.module.css";
import { operatorProfile } from "@/data/dashboard";
import { formatRupiah, formatStamp } from "@/lib/format";
import { redeemCredit, useProto, type Voucher } from "@/lib/store";
import c from "./credit.module.css";

const digitsOnly = (text: string) => text.replace(/\D/g, "").replace(/^0+(?=\d)/, "");

export function Redeem() {
  const balance = useCreditBalance();
  const { vouchers } = useProto();
  const id = useId();
  const [amountText, setAmountText] = useState("");
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState<number | null>(null);
  const [done, setDone] = useState<Voucher | null>(null);

  const amount = amountText === "" ? 0 : Number(amountText);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (amountText === "") return setError("Enter the amount you want to redeem.");
    if (amount <= 0) return setError("Enter an amount above Rp0.");
    if (amount > balance) return setError(`You can redeem up to ${formatRupiah(balance)}.`);
    setError("");
    setConfirming(amount);
  }

  function confirm() {
    if (confirming === null) return;
    setDone(redeemCredit(confirming));
    setConfirming(null);
    setAmountText("");
  }

  return (
    <div className={c.page}>
      <div className={c.head}>
        <h1 className={d.pageTitle}>Carbon Credit</h1>
        <Link href="/operator" className={ui.textLink}>
          Back to Dashboard
        </Link>
      </div>

      <div className={c.grid}>
        <Card className={c.redeemCard} label="Redeem carbon credit">
          <div className={c.balance}>
            <Icon name="coin" size={48} />
            <p>
              <span>Your carbon credit</span>
              <strong>{formatRupiah(balance)}</strong>
              <small>
                {operatorProfile.name}, {operatorProfile.site}
              </small>
            </p>
          </div>

          {balance > 0 ? (
            <form className={c.form} onSubmit={onSubmit} noValidate>
              <label htmlFor={`${id}-amount`} className={c.label}>
                Amount to redeem
              </label>
              <div className={c.amountRow}>
                <div className={c.amount} data-invalid={error !== ""}>
                  <span aria-hidden>Rp</span>
                  <input
                    id={`${id}-amount`}
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="0"
                    value={amountText === "" ? "" : Number(amountText).toLocaleString("id-ID")}
                    onChange={(e) => {
                      setAmountText(digitsOnly(e.target.value));
                      setError("");
                      setDone(null);
                    }}
                    aria-invalid={error !== ""}
                    aria-describedby={`${id}-hint ${id}-error`}
                  />
                </div>
                <button
                  type="button"
                  className={ui.secondary}
                  onClick={() => {
                    setAmountText(String(balance));
                    setError("");
                  }}
                >
                  Use full balance
                </button>
              </div>
              <p id={`${id}-hint`} className={c.hint}>
                The amount becomes one shopping voucher.
              </p>
              <p id={`${id}-error`} className={c.error} role="alert">
                {error}
              </p>
              <button type="submit" className={ui.primary}>
                Redeem as voucher
                <Icon name="redeem" size={22} />
              </button>
              <p className={ui.status} role="status">
                {done ? `Voucher ${done.code} for ${formatRupiah(done.amount)} is ready in My Vouchers.` : ""}
              </p>
            </form>
          ) : (
            <div className={ui.empty}>
              <strong>Nothing left to redeem</strong>
              <p>Your carbon credit is Rp0. Credit comes back when you produce less carbon than your quota.</p>
            </div>
          )}
        </Card>

        <Card className={c.howCard} label="How carbon credit works">
          <h2 className={d.cardTitle}>How carbon credit works</h2>
          <ol className={c.steps}>
            <li>Every operator gets a carbon credit allocation tied to an eco-friendly operating target.</li>
            <li>Credit follows emission efficiency: an operator who produces only 80% of the emission limit keeps 20 credits.</li>
            <li>
              Of the company&apos;s unused credit, 70% funds environmental and community programs such as reforestation, and 30%
              goes back to operators as money.
            </li>
            <li>
              One operator credit is worth 30% of the company&apos;s sale price per credit. At Rp1.000.000 per credit, that is
              Rp300.000.
            </li>
            <li>Credit you have left turns into shopping vouchers here.</li>
          </ol>
          <p className={ui.status}>Summarized from the UT ACE poster in the Figma file.</p>
        </Card>
      </div>

      <SectionBar title="My Vouchers" tone="grey" size="md" />
      {vouchers.length === 0 ? (
        <div className={ui.empty}>
          <strong>No vouchers yet</strong>
          <p>Redeem part of your carbon credit above and the voucher code shows up here.</p>
        </div>
      ) : (
        <>
          <p className={c.note}>
            Prototype vouchers: the codes are made in this browser and do not work at any store.
          </p>
          <ul className={c.vouchers}>
            {vouchers.map((v) => (
              <VoucherCard key={v.id} voucher={v} />
            ))}
          </ul>
        </>
      )}

      <Dialog open={confirming !== null} onClose={() => setConfirming(null)} title={`Redeem ${formatRupiah(confirming ?? 0)}?`}>
        <p className={c.confirmText}>
          Your carbon credit goes from {formatRupiah(balance)} to {formatRupiah(balance - (confirming ?? 0))}, and you get a
          shopping voucher code right away.
        </p>
        <div className={ui.actions}>
          <button type="button" className={ui.secondary} onClick={() => setConfirming(null)}>
            Cancel
          </button>
          <button type="button" className={ui.primary} onClick={confirm}>
            Redeem {formatRupiah(confirming ?? 0)}
          </button>
        </div>
      </Dialog>
    </div>
  );
}

function VoucherCard({ voucher }: { voucher: Voucher }) {
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <li className={c.voucher}>
      <div className={c.voucherTop}>
        <strong>{formatRupiah(voucher.amount)}</strong>
        <span>Shopping voucher</span>
      </div>
      <p className={c.code}>{voucher.code}</p>
      <div className={c.voucherFoot}>
        <time dateTime={new Date(voucher.at).toISOString()}>Issued {formatStamp(voucher.at)}</time>
        <button
          type="button"
          className={ui.secondary}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(voucher.code);
              setCopy("copied");
            } catch {
              setCopy("failed");
            }
          }}
        >
          {copy === "copied" ? "Copied" : "Copy code"}
        </button>
      </div>
      <p className={c.copyStatus} role="status">
        {copy === "failed" ? "Copy did not work here. Select the code and copy it by hand." : ""}
      </p>
    </li>
  );
}
