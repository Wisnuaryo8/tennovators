// SVG charts drawn in the same coordinate space as the Figma frames, so 1px here is 1px in the design at 1440px.

type Point = [number, number];

function polar(cx: number, cy: number, r: number, deg: number): Point {
  const a = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

/** Ring segment from angle a0 to a1, measured clockwise from 12 o'clock. */
function ringSlice(cx: number, cy: number, ro: number, ri: number, a0: number, a1: number) {
  const large = a1 - a0 > 180 ? 1 : 0;
  const [x0, y0] = polar(cx, cy, ro, a0);
  const [x1, y1] = polar(cx, cy, ro, a1);
  const [x2, y2] = polar(cx, cy, ri, a1);
  const [x3, y3] = polar(cx, cy, ri, a0);
  const f = (n: number) => n.toFixed(2);
  return `M${f(x0)} ${f(y0)}A${ro} ${ro} 0 ${large} 1 ${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${ri} ${ri} 0 ${large} 0 ${f(x3)} ${f(y3)}Z`;
}

type DonutLabel = { text: string; x: number; y: number; anchor?: "start" | "end"; line: string };

export function Donut({
  width,
  height,
  cx,
  cy,
  r = 70,
  thickness = 20,
  segments,
  labels = [],
  title,
}: {
  width: number;
  height: number;
  cx: number;
  cy: number;
  r?: number;
  thickness?: number;
  segments: { value: number; color: string }[];
  labels?: DonutLabel[];
  title: string;
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const arcs = segments.map((seg, i) => {
    const before = segments.slice(0, i).reduce((sum, s) => sum + s.value, 0);
    return { ...seg, a0: (before / total) * 360, a1: ((before + seg.value) / total) * 360 };
  });
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={title}>
      {arcs.map((a, i) => (
        <path key={i} d={ringSlice(cx, cy, r, r - thickness, a.a0, a.a1)} fill={a.color} />
      ))}
      {labels.map((l) => (
        <g key={l.text + l.x}>
          <polyline points={l.line} fill="none" stroke="rgba(103,103,103,0.4)" strokeWidth="1" />
          <text x={l.x} y={l.y} textAnchor={l.anchor ?? "start"} fontSize="10" fill="#2c2e34" fontFamily="var(--font-sf)">
            {l.text}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Half-ring gauge. `value` is 0..1 of the arc. Inner radius is 80% of the outer, as in the design. */
export function HalfGauge({
  size,
  value,
  color,
  track,
  label,
}: {
  size: number;
  value: number;
  color: string;
  track: string;
  label: string;
}) {
  const r = size / 2;
  const ri = r * 0.8;
  const h = r + 1;
  return (
    <svg viewBox={`0 0 ${size} ${h}`} width={size} height={h} role="img" aria-label={label}>
      <path d={ringSlice(r, r, r, ri, -90, 90)} fill={track} />
      <path d={ringSlice(r, r, r, ri, -90, -90 + 180 * Math.min(Math.max(value, 0), 1))} fill={color} />
    </svg>
  );
}

const SF = "var(--font-sf-display)";

export function CarbonProductionChart({
  days,
  values,
  lastActual,
}: {
  days: string[];
  values: number[];
  lastActual: number;
}) {
  const x0 = 30;
  const step = 45.6;
  const y = (v: number) => 185 - v * 2.25;
  const pts = values.map((v, i) => [x0 + i * step, y(v)] as Point);
  const line = (p: Point[]) => p.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
  const ticks = [80, 60, 40, 20, 0];
  return (
    <svg viewBox="0 0 370 229" className="chart" role="img" aria-label={`Carbon production per day: ${days.map((d, i) => `${d} ${values[i]}`).join(", ")}`}>
      {ticks.map((t) => (
        <g key={t}>
          <text x="13" y={y(t) + 3} textAnchor="end" fontSize="9" fontWeight="500" fill="#2c2e34" fontFamily={SF}>
            {t}
          </text>
          <rect x="30" y={y(t) - 0.5} width="326" height="1" fill="rgba(66,66,66,0.3)" />
        </g>
      ))}
      <polyline points={line(pts.slice(0, lastActual + 1))} fill="none" stroke="#ffd501" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={line(pts.slice(lastActual))} fill="none" stroke="#837116" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map(([px, py], i) => (
        <g key={days[i]}>
          <circle cx={px} cy={py} r="6" fill={i <= lastActual ? "#ffd501" : "#837116"} />
          <circle cx={px} cy={py} r="2.5" fill="#fff" />
          <text x={px} y={py - 11} textAnchor="middle" fontSize="10" fontWeight="700" fill="#2c2e34" fontFamily={SF}>
            {values[i].toFixed(1).replace(".", ",")}
          </text>
          <text
            x={px}
            y="224"
            textAnchor="middle"
            fontSize="9"
            fontWeight="500"
            fill="#2c2e34"
            fontFamily={SF}
            transform={`rotate(-30 ${px} 221)`}
          >
            {days[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function FuelConsumptionChart({
  days,
  values,
  highlight,
}: {
  days: string[];
  values: number[];
  highlight: number;
}) {
  const y = (v: number) => 186 - v * 2.25;
  const barX = (i: number) => 25 + i * 63;
  const cx = (i: number) => barX(i) + 8.5;
  const ticks = [80, 60, 40, 20, 0];
  return (
    <svg viewBox="0 0 297 220" className="chart" role="img" aria-label={`Fuel consumption in liters: ${days.map((d, i) => `${d} ${values[i]}`).join(", ")}`}>
      {ticks.map((t) => (
        <g key={t}>
          <text x="12" y={y(t) + 3} textAnchor="end" fontSize="9" fontWeight="500" fill="#2c2e34" fontFamily={SF}>
            {t}
          </text>
          <rect x="25" y={y(t) - 0.5} width="272" height="1" fill="rgba(66,66,66,0.3)" />
        </g>
      ))}
      {values.map((v, i) => {
        const top = y(v);
        return (
          <path
            key={days[i]}
            d={`M${barX(i)} 186V${top + 2.8}q0 -2.8 2.8 -2.8h11.4q2.8 0 2.8 2.8V186Z`}
            fill="#ffd500"
          />
        );
      })}
      <polyline points={values.map((v, i) => `${cx(i)},${y(v)}`).join(" ")} fill="none" stroke="#2c2e34" strokeWidth="2" />
      {values.map((v, i) => (
        <g key={days[i]}>
          <circle cx={cx(i)} cy={y(v)} r="4" fill="#2c2e34" />
          <circle cx={cx(i)} cy={y(v)} r="2" fill="#ffd501" />
          {i === highlight ? (
            <g>
              <path d={`M${cx(i) - 20} ${y(v) - 33}h40v19h-16l-4 4-4-4h-16Z`} fill="#ffd500" />
              <text x={cx(i)} y={y(v) - 18} textAnchor="middle" fontSize="14.1" fontWeight="700" fill="#2c2e34" fontFamily={SF}>
                {v.toFixed(1).replace(".", ",")}
              </text>
            </g>
          ) : (
            <text x={cx(i)} y={y(v) - 13} textAnchor="middle" fontSize="10" fontWeight="700" fill="#2c2e34" fontFamily={SF}>
              {v.toFixed(1).replace(".", ",")}
            </text>
          )}
          <text
            x={cx(i)}
            y="216"
            textAnchor="middle"
            fontSize="9"
            fontWeight="500"
            fill="#2c2e34"
            fontFamily={SF}
            transform={`rotate(-30 ${cx(i)} 213)`}
          >
            {days[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function FuelScale({ value, max = 20, label }: { value: number; max?: number; label: string }) {
  const left = 2.5;
  const span = 202;
  const ticks = [0, 5, 10, 15, 20];
  const end = left + (value / max) * span * 0.98;
  return (
    <svg viewBox="0 0 210 42" className="chart" role="img" aria-label={label}>
      {ticks.map((t) => {
        const x = left + (t / max) * span;
        return (
          <g key={t}>
            <rect x={x - 0.5} y="0" width="1" height="32" fill="rgba(66,66,66,0.3)" />
            <text x={x} y="40" textAnchor="middle" fontSize="9" fill="#2c2e34" fontFamily="var(--font-sf)">
              {t}
            </text>
          </g>
        );
      })}
      <path d={`M${left} 9h${end - left - 2.5}q2.5 0 2.5 2.5v12q0 2.5 -2.5 2.5H${left}Z`} fill="#ffd500" />
      <text x={end - 3} y="21" textAnchor="end" fontSize="8.2" fontWeight="700" fill="#2c2e34" fontFamily="var(--font-sf)">
        {value.toFixed(1)}
      </text>
    </svg>
  );
}

export function UnitBars({ rows, max = 30 }: { rows: { label: string; value: number }[]; max?: number }) {
  const x0 = 108;
  const span = 120;
  const ticks = [0, 10, 20, 30];
  const rowH = 47;
  return (
    <svg viewBox="0 0 245 252" className="chart" role="img" aria-label={`Carbon production by unit type: ${rows.map((r) => `${r.label} ${r.value}`).join(", ")}`}>
      {ticks.map((t) => {
        const x = x0 + (t / max) * span;
        return (
          <g key={t}>
            {t > 0 && <line x1={x} y1="0" x2={x} y2="241" stroke="rgba(103,103,103,0.25)" strokeWidth="1.5" />}
            <text x={x} y="251" textAnchor="middle" fontSize="9" fill="#1b1b1b" fontFamily={SF}>
              {t}
            </text>
          </g>
        );
      })}
      {rows.map((r, i) => {
        const yy = 19 + i * rowH;
        const w = (r.value / max) * span;
        return (
          <g key={r.label}>
            <text x="0" y={yy + 13} fontSize="11.4" fill="#1b1b1b" fontFamily="var(--font-sf)">
              {r.label}
            </text>
            <path d={`M${x0} ${yy}h${w - 5}q5 0 5 5v8q0 5 -5 5H${x0}Z`} fill="#ecb91f" />
          </g>
        );
      })}
    </svg>
  );
}
