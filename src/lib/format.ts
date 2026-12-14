/** Rp120.000 (Indonesian thousands separator, no decimals). */
export function formatRupiah(value: number) {
  return `Rp${Math.round(value).toLocaleString("id-ID")}`;
}

const stamp = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

/** 14 Dec, 16:05 */
export function formatStamp(at: number) {
  return stamp.format(at);
}
