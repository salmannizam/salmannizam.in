"use client";

import { useMemo, useState } from "react";
import {
  CopyButton,
  INPUT_CLASS,
  LABEL_CLASS,
  MONO_TEXTAREA_CLASS,
  ToolAlert,
  ToolButton,
  ToolStat,
  ToolTabs,
} from "@/features/tools/components/ToolWorkspaceUi";

export default function CalculatorTools({ slug }: { slug: string }) {
  switch (slug) {
    case "age-calculator":
      return <AgeCalculatorTool />;
    case "percentage-calculator":
      return <PercentageCalculatorTool />;
    case "bmi-calculator":
      return <BmiCalculatorTool />;
    case "ratio-calculator":
      return <RatioCalculatorTool />;
    case "average-calculator":
      return <AverageStatsTool />;
    case "fraction-calculator":
      return <FractionCalculatorTool />;
    case "number-to-words":
      return <NumberToWordsTool />;
    case "roman-numeral-converter":
      return <RomanNumeralTool />;
    case "tip-split-bill-calculator":
      return <TipSplitBillTool />;
    case "discount-calculator":
      return <DiscountCalculatorTool />;
    default:
      return null;
  }
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/* -------------------------------------------------------------------------- */
/* 1. Age Calculator                                                          */
/* -------------------------------------------------------------------------- */
function AgeCalculatorTool() {
  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [dob, setDob] = useState("1999-06-15");
  const [asOf, setAsOf] = useState(todayStr);

  const calc = useMemo(() => {
    const birth = new Date(`${dob}T00:00:00`);
    const ref = new Date(`${asOf}T00:00:00`);
    if (Number.isNaN(birth.getTime()) || Number.isNaN(ref.getTime())) {
      return { ok: false as const, error: "Please select valid dates." };
    }
    if (birth > ref) {
      return { ok: false as const, error: "Date of birth cannot be after the target reference date." };
    }

    let years = ref.getFullYear() - birth.getFullYear();
    let months = ref.getMonth() - birth.getMonth();
    let days = ref.getDate() - birth.getDate();

    if (days < 0) {
      const prevMonthDays = new Date(ref.getFullYear(), ref.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const totalDays = Math.floor((ref.getTime() - birth.getTime()) / 86400000);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;

    const nextBday = new Date(ref.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBday <= ref) nextBday.setFullYear(ref.getFullYear() + 1);
    const daysUntilBday = Math.ceil((nextBday.getTime() - ref.getTime()) / 86400000);

    const birthDayName = birth.toLocaleDateString("en-US", { weekday: "long" });
    const nextBdayName = nextBday.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" });

    return {
      ok: true as const,
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalMonths,
      totalHours,
      birthDayName,
      daysUntilBday,
      nextBdayName,
    };
  }, [dob, asOf]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="age-dob" className={LABEL_CLASS}>Date of Birth</label>
          <input id="age-dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label htmlFor="age-asof" className={LABEL_CLASS}>Calculate Age As Of</label>
          <input id="age-asof" type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
      </div>

      {!calc.ok ? (
        <ToolAlert type="error" message={calc.error} />
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-copper/40 bg-charcoal p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">Exact Chronological Age</p>
              <p className="font-display text-3xl sm:text-4xl font-semibold text-ink-light mt-1">
                {calc.years} years, {calc.months} months, {calc.days} days
              </p>
              <p className="text-xs font-mono text-ink-light-muted mt-1.5">
                Born on a <span className="text-teal-tech">{calc.birthDayName}</span>
              </p>
            </div>
            <CopyButton
              text={`${calc.years} years, ${calc.months} months, ${calc.days} days (${calc.totalDays.toLocaleString()} total days)`}
              label="Copy Result"
              toolSlug="age-calculator"
              category="calculators"
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <ToolStat label="Total Days Lived" value={calc.totalDays.toLocaleString()} accent="copper" />
            <ToolStat label="Total Weeks" value={calc.totalWeeks.toLocaleString()} />
            <ToolStat label="Total Months" value={calc.totalMonths.toLocaleString()} />
            <ToolStat label="Next Birthday" value={`${calc.daysUntilBday} days`} sub={calc.nextBdayName} accent="teal" />
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Percentage Calculator (All-in-One)                                      */
/* -------------------------------------------------------------------------- */
function PercentageCalculatorTool() {
  const [p1, setP1] = useState("18");
  const [n1, setN1] = useState("5000");
  const [x2, setX2] = useState("45");
  const [y2, setY2] = useState("180");
  const [oldV, setOldV] = useState("1200");
  const [newV, setNewV] = useState("1560");
  const [dA, setDA] = useState("80");
  const [dB, setDB] = useState("100");

  const r1 = (Number(p1) / 100) * Number(n1);
  const r2 = Number(y2) !== 0 ? (Number(x2) / Number(y2)) * 100 : null;
  const r3 = Number(oldV) !== 0 ? ((Number(newV) - Number(oldV)) / Math.abs(Number(oldV))) * 100 : null;
  const avg4 = (Math.abs(Number(dA)) + Math.abs(Number(dB))) / 2;
  const r4 = avg4 !== 0 ? (Math.abs(Number(dA) - Number(dB)) / avg4) * 100 : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-border-dark bg-charcoal p-5 space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-copper">1. What is X% of Y?</p>
        <div className="grid grid-cols-2 gap-2.5">
          <input type="number" aria-label="Percentage" value={p1} onChange={(e) => setP1(e.target.value)} className={`${INPUT_CLASS} font-mono`} placeholder="%" />
          <input type="number" aria-label="Base number" value={n1} onChange={(e) => setN1(e.target.value)} className={`${INPUT_CLASS} font-mono`} placeholder="of Y" />
        </div>
        <ToolStat label="Result" value={Number.isFinite(r1) ? Number(r1.toFixed(4)).toLocaleString() : "—"} sub={`${p1}% × ${n1}`} accent="copper" />
      </div>

      <div className="rounded-xl border border-border-dark bg-charcoal p-5 space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-copper">2. X is what % of Y?</p>
        <div className="grid grid-cols-2 gap-2.5">
          <input type="number" aria-label="Part X" value={x2} onChange={(e) => setX2(e.target.value)} className={`${INPUT_CLASS} font-mono`} placeholder="X" />
          <input type="number" aria-label="Whole Y" value={y2} onChange={(e) => setY2(e.target.value)} className={`${INPUT_CLASS} font-mono`} placeholder="of Y" />
        </div>
        <ToolStat label="Percentage" value={r2 !== null ? `${Number(r2.toFixed(4))}%` : "Divide by 0"} sub={`(${x2} / ${y2}) × 100`} accent="teal" />
      </div>

      <div className="rounded-xl border border-border-dark bg-charcoal p-5 space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-copper">3. % Increase / Decrease</p>
        <div className="grid grid-cols-2 gap-2.5">
          <input type="number" aria-label="Original value" value={oldV} onChange={(e) => setOldV(e.target.value)} className={`${INPUT_CLASS} font-mono`} placeholder="From" />
          <input type="number" aria-label="New value" value={newV} onChange={(e) => setNewV(e.target.value)} className={`${INPUT_CLASS} font-mono`} placeholder="To" />
        </div>
        <ToolStat
          label={r3 !== null && r3 >= 0 ? "Percentage Increase" : "Percentage Decrease"}
          value={r3 !== null ? `${r3 >= 0 ? "+" : ""}${Number(r3.toFixed(2))}%` : "Baseline 0"}
          sub={`Delta: ${(Number(newV) - Number(oldV)).toLocaleString()}`}
          accent={r3 !== null && r3 >= 0 ? "teal" : "copper"}
        />
      </div>

      <div className="rounded-xl border border-border-dark bg-charcoal p-5 space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-copper">4. Percentage Difference</p>
        <div className="grid grid-cols-2 gap-2.5">
          <input type="number" aria-label="Value A" value={dA} onChange={(e) => setDA(e.target.value)} className={`${INPUT_CLASS} font-mono`} placeholder="Value A" />
          <input type="number" aria-label="Value B" value={dB} onChange={(e) => setDB(e.target.value)} className={`${INPUT_CLASS} font-mono`} placeholder="Value B" />
        </div>
        <ToolStat label="Symmetric Difference" value={r4 !== null ? `${Number(r4.toFixed(2))}%` : "—"} sub={`|${dA} − ${dB}| / avg`} accent="copper" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. BMI Calculator                                                          */
/* -------------------------------------------------------------------------- */
function BmiCalculatorTool() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [kg, setKg] = useState("72");
  const [cm, setCm] = useState("175");
  const [lbs, setLbs] = useState("160");
  const [ft, setFt] = useState("5");
  const [inches, setInches] = useState("9");

  const calc = useMemo(() => {
    const heightM =
      unit === "metric"
        ? Number(cm) / 100
        : (Number(ft) * 12 + Number(inches)) * 0.0254;
    const weightKg = unit === "metric" ? Number(kg) : Number(lbs) * 0.45359237;
    if (heightM <= 0 || weightKg <= 0) return null;
    const bmi = weightKg / (heightM * heightM);
    const minKg = 18.5 * heightM * heightM;
    const maxKg = 24.9 * heightM * heightM;
    const category =
      bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal Weight" : bmi < 30 ? "Overweight" : "Obese";
    const pct = Math.min(100, Math.max(0, ((bmi - 12) / 28) * 100));
    return {
      bmi,
      category,
      pct,
      healthyRange:
        unit === "metric"
          ? `${minKg.toFixed(1)} – ${maxKg.toFixed(1)} kg`
          : `${(minKg / 0.45359237).toFixed(1)} – ${(maxKg / 0.45359237).toFixed(1)} lbs`,
    };
  }, [unit, kg, cm, lbs, ft, inches]);

  return (
    <div className="space-y-5">
      <ToolTabs
        value={unit}
        onChange={setUnit}
        tabs={[
          { id: "metric", label: "Metric (kg / cm)" },
          { id: "imperial", label: "Imperial (lbs / ft-in)" },
        ]}
      />

      {unit === "metric" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLASS}>Weight (kg)</label>
            <input type="number" value={kg} onChange={(e) => setKg(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Height (cm)</label>
            <input type="number" value={cm} onChange={(e) => setCm(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={LABEL_CLASS}>Weight (lbs)</label>
            <input type="number" value={lbs} onChange={(e) => setLbs(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Height (ft)</label>
            <input type="number" value={ft} onChange={(e) => setFt(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Height (in)</label>
            <input type="number" value={inches} onChange={(e) => setInches(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
          </div>
        </div>
      )}

      {calc ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ToolStat label="Your BMI" value={calc.bmi.toFixed(1)} accent="copper" />
            <ToolStat label="WHO Classification" value={calc.category} accent={calc.category === "Normal Weight" ? "teal" : "copper"} />
            <ToolStat label="Healthy Weight Range" value={calc.healthyRange} sub="BMI 18.5 – 24.9" />
          </div>
          <div className="space-y-1.5">
            <div className="h-3 rounded-full overflow-hidden flex bg-charcoal border border-border-dark relative">
              <div className="w-[23%] bg-sky-500/50" />
              <div className="w-[23%] bg-teal-tech/70" />
              <div className="w-[18%] bg-copper/75" />
              <div className="flex-1 bg-red-500/65" />
              <div
                className="absolute top-0 bottom-0 w-1 bg-ink-light shadow"
                style={{ left: `${calc.pct}%` }}
              />
            </div>
            <div className="flex justify-between font-mono text-[10px] text-ink-light-muted">
              <span>Underweight (&lt;18.5)</span>
              <span>Normal (18.5–24.9)</span>
              <span>Overweight (25–29.9)</span>
              <span>Obese (30+)</span>
            </div>
          </div>
        </div>
      ) : (
        <ToolAlert type="error" message="Enter positive height and weight values." />
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Ratio & Aspect Ratio Calculator                                         */
/* -------------------------------------------------------------------------- */
function RatioCalculatorTool() {
  const [a, setA] = useState("1920");
  const [b, setB] = useState("1080");
  const [targetW, setTargetW] = useState("1200");

  const numA = Number(a) || 0;
  const numB = Number(b) || 0;
  const divisor = numA > 0 && numB > 0 ? gcd(numA, numB) : 1;
  const simA = numA > 0 ? Math.round(numA / divisor) : 0;
  const simB = numB > 0 ? Math.round(numB / divisor) : 0;
  const scaledH = numA > 0 ? (Number(targetW || 0) * numB) / numA : 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          { label: "16:9 HD", w: "1920", h: "1080" },
          { label: "4:3 Editorial", w: "1600", h: "1200" },
          { label: "1:1 Square", w: "1080", h: "1080" },
          { label: "Open Graph", w: "1200", h: "630" },
          { label: "9:16 Reels", w: "1080", h: "1920" },
        ].map((p) => (
          <ToolButton key={p.label} variant="secondary" onClick={() => { setA(p.w); setB(p.h); }}>
            {p.label}
          </ToolButton>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={LABEL_CLASS}>Width / Term A</label>
          <input type="number" value={a} onChange={(e) => setA(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Height / Term B</label>
          <input type="number" value={b} onChange={(e) => setB(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Solve Height for Width C</label>
          <input type="number" value={targetW} onChange={(e) => setTargetW(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <ToolStat label="Simplified Ratio" value={numA > 0 && numB > 0 ? `${simA} : ${simB}` : "—"} accent="copper" />
        <ToolStat label="Decimal Aspect" value={numB > 0 ? `${(numA / numB).toFixed(4)} : 1` : "—"} />
        <ToolStat label="Scaled Output Dimensions" value={`${targetW} × ${Number(scaledH.toFixed(1))}`} accent="teal" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Average, Median, Mode & Statistics Calculator                           */
/* -------------------------------------------------------------------------- */
function AverageStatsTool() {
  const [input, setInput] = useState("42, 58, 61, 61, 74, 89, 95, 110");

  const stats = useMemo(() => {
    const nums = input
      .split(/[\s,;]+/)
      .map((s) => Number(s))
      .filter((n) => sFinite(n));
    if (!nums.length) return null;
    const sorted = [...nums].sort((x, y) => x - y);
    const sum = nums.reduce((acc, n) => acc + n, 0);
    const mean = sum / nums.length;
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];

    const freq = new Map<number, number>();
    let maxF = 0;
    for (const n of nums) {
      const c = (freq.get(n) || 0) + 1;
      freq.set(n, c);
      if (c > maxF) maxF = c;
    }
    const modes = maxF > 1 ? Array.from(freq.entries()).filter(([, c]) => c === maxF).map(([k]) => k) : [];
    const sqDiffSum = nums.reduce((acc, n) => acc + (n - mean) ** 2, 0);
    const popStd = Math.sqrt(sqDiffSum / nums.length);
    const sampleStd = nums.length > 1 ? Math.sqrt(sqDiffSum / (nums.length - 1)) : 0;

    return {
      count: nums.length,
      sum,
      mean,
      median,
      mode: modes.length ? modes.join(", ") : "None (all unique)",
      min: sorted[0],
      max: sorted[sorted.length - 1],
      range: sorted[sorted.length - 1] - sorted[0],
      popStd,
      sampleStd,
    };
  }, [input]);

  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="avg-in" className={LABEL_CLASS}>Enter Numbers (comma, space, or newline separated)</label>
        <textarea id="avg-in" rows={4} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
      </div>

      {stats ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          <ToolStat label="Mean (Average)" value={Number(stats.mean.toFixed(4)).toLocaleString()} accent="copper" />
          <ToolStat label="Median" value={Number(stats.median.toFixed(4)).toLocaleString()} accent="teal" />
          <ToolStat label="Mode" value={stats.mode} />
          <ToolStat label="Count" value={stats.count} />
          <ToolStat label="Sum" value={Number(stats.sum.toFixed(4)).toLocaleString()} />
          <ToolStat label="Min / Max" value={`${stats.min} / ${stats.max}`} sub={`Range: ${Number(stats.range.toFixed(4))}`} />
          <ToolStat label="Sample Std Dev (s)" value={Number(stats.sampleStd.toFixed(4))} />
          <ToolStat label="Pop. Std Dev (σ)" value={Number(stats.popStd.toFixed(4))} />
        </div>
      ) : (
        <ToolAlert type="info" message="Enter at least one valid number above to compute statistics." />
      )}
    </div>
  );
}

function sFinite(n: number) {
  return typeof n === "number" && Number.isFinite(n);
}

/* -------------------------------------------------------------------------- */
/* 6. Fraction Calculator                                                     */
/* -------------------------------------------------------------------------- */
function FractionCalculatorTool() {
  const [n1, setN1] = useState("3");
  const [d1, setD1] = useState("4");
  const [n2, setN2] = useState("5");
  const [d2, setD2] = useState("6");
  const [op, setOp] = useState<"+" | "-" | "*" | "/">("+");

  const res = useMemo(() => {
    const a = Math.round(Number(n1));
    const b = Math.round(Number(d1));
    const c = Math.round(Number(n2));
    const d = Math.round(Number(d2));
    if (!b || !d || (op === "/" && c === 0)) {
      return { ok: false as const, error: "Denominators (and divisor numerator) cannot be zero." };
    }
    let num = 0;
    let den = 1;
    if (op === "+") { num = a * d + c * b; den = b * d; }
    else if (op === "-") { num = a * d - c * b; den = b * d; }
    else if (op === "*") { num = a * c; den = b * d; }
    else { num = a * d; den = b * c; }

    if (den < 0) { num = -num; den = -den; }
    const g = gcd(num, den);
    const rn = num / g;
    const rd = den / g;
    const whole = Math.trunc(rn / rd);
    const rem = Math.abs(rn % rd);
    const mixed = rd === 1 ? String(rn) : whole !== 0 ? `${whole} ${rem}/${rd}` : `${rn}/${rd}`;
    return {
      ok: true as const,
      simplified: rd === 1 ? String(rn) : `${rn}/${rd}`,
      mixed,
      decimal: Number((rn / rd).toFixed(6)),
    };
  }, [n1, d1, n2, d2, op]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
        <div className="md:col-span-4 space-y-2 p-4 rounded-xl border border-border-dark bg-charcoal">
          <p className={LABEL_CLASS}>Fraction 1</p>
          <input type="number" aria-label="Numerator 1" value={n1} onChange={(e) => setN1(e.target.value)} className={`${INPUT_CLASS} font-mono text-center`} />
          <div className="h-[1px] bg-copper/60" />
          <input type="number" aria-label="Denominator 1" value={d1} onChange={(e) => setD1(e.target.value)} className={`${INPUT_CLASS} font-mono text-center`} />
        </div>

        <div className="md:col-span-3 flex justify-center gap-1.5">
          {(["+", "-", "*", "/"] as const).map((sym) => (
            <button
              key={sym}
              type="button"
              onClick={() => setOp(sym)}
              className={`w-11 h-11 rounded-xl border font-mono text-lg cursor-pointer ${
                op === sym ? "bg-copper border-copper text-obsidian font-bold" : "bg-charcoal border-border-dark text-ink-light"
              }`}
            >
              {sym === "*" ? "×" : sym === "/" ? "÷" : sym}
            </button>
          ))}
        </div>

        <div className="md:col-span-4 space-y-2 p-4 rounded-xl border border-border-dark bg-charcoal">
          <p className={LABEL_CLASS}>Fraction 2</p>
          <input type="number" aria-label="Numerator 2" value={n2} onChange={(e) => setN2(e.target.value)} className={`${INPUT_CLASS} font-mono text-center`} />
          <div className="h-[1px] bg-copper/60" />
          <input type="number" aria-label="Denominator 2" value={d2} onChange={(e) => setD2(e.target.value)} className={`${INPUT_CLASS} font-mono text-center`} />
        </div>
      </div>

      {!res.ok ? (
        <ToolAlert type="error" message={res.error} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ToolStat label="Simplified Fraction" value={res.simplified} accent="copper" />
          <ToolStat label="Mixed Number" value={res.mixed} accent="teal" />
          <ToolStat label="Decimal Equivalent" value={res.decimal} />
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Number to Words (Indian Lakh/Crore & International)                     */
/* -------------------------------------------------------------------------- */
const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function twoDigits(n: number): string {
  if (n === 0) return "";
  if (n < 20) return ONES[n];
  return `${TENS[Math.floor(n / 10)]}${n % 10 ? " " + ONES[n % 10] : ""}`;
}

function threeDigits(n: number): string {
  if (n === 0) return "";
  const h = Math.floor(n / 100);
  const rem = n % 100;
  return `${h ? ONES[h] + " Hundred" : ""}${h && rem ? " " : ""}${twoDigits(rem)}`;
}

function intToIndianWords(num: number): string {
  if (num === 0) return "Zero";
  let n = Math.floor(Math.abs(num));
  const parts: string[] = [];
  const arab = Math.floor(n / 1e9); n %= 1e9;
  const crore = Math.floor(n / 1e7); n %= 1e7;
  const lakh = Math.floor(n / 1e5); n %= 1e5;
  const thousand = Math.floor(n / 1e3); n %= 1e3;
  if (arab) parts.push(`${threeDigits(arab)} Arab`);
  if (crore) parts.push(`${twoDigits(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (n) parts.push(threeDigits(n));
  return parts.join(" ");
}

function intToIntlWords(num: number): string {
  if (num === 0) return "Zero";
  let n = Math.floor(Math.abs(num));
  const scales = ["", "Thousand", "Million", "Billion", "Trillion"];
  const parts: string[] = [];
  let idx = 0;
  while (n > 0 && idx < scales.length) {
    const chunk = n % 1000;
    if (chunk) parts.unshift(`${threeDigits(chunk)}${scales[idx] ? " " + scales[idx] : ""}`);
    n = Math.floor(n / 1000);
    idx++;
  }
  return parts.join(" ");
}

function NumberToWordsTool() {
  const [raw, setRaw] = useState("1254500.75");
  const [system, setSystem] = useState<"indian" | "international">("indian");
  const [currency, setCurrency] = useState<"plain" | "inr" | "usd">("inr");

  const result = useMemo(() => {
    const cleaned = raw.replace(/,/g, "").trim();
    const num = Number(cleaned);
    if (!cleaned || !Number.isFinite(num) || Math.abs(num) > 999999999999) {
      return { ok: false as const, error: "Enter a valid number up to 12 digits.", words: "", formatted: "" };
    }
    const neg = num < 0 ? "Minus " : "";
    const abs = Math.abs(num);
    const whole = Math.floor(abs);
    const frac = Math.round((abs - whole) * 100);
    const baseWords = system === "indian" ? intToIndianWords(whole) : intToIntlWords(whole);

    let words = `${neg}${baseWords}`;
    if (currency === "inr") {
      words = `${neg}Rupees ${baseWords}${frac > 0 ? ` and ${twoDigits(frac)} Paise` : ""} Only`;
    } else if (currency === "usd") {
      words = `${neg}${baseWords} Dollars${frac > 0 ? ` and ${twoDigits(frac)} Cents` : ""} Only`;
    } else if (frac > 0) {
      words = `${neg}${baseWords} Point ${String(frac).padStart(2, "0").split("").map((d) => (d === "0" ? "Zero" : ONES[Number(d)])).join(" ")}`;
    }

    const formatted = abs.toLocaleString(system === "indian" ? "en-IN" : "en-US", {
      maximumFractionDigits: 2,
    });
    return { ok: true as const, words, formatted: `${num < 0 ? "-" : ""}${formatted}` };
  }, [raw, system, currency]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div>
          <label htmlFor="n2w-in" className={LABEL_CLASS}>Enter Number</label>
          <input id="n2w-in" value={raw} onChange={(e) => setRaw(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <p className={LABEL_CLASS}>Numbering System</p>
          <ToolTabs
            value={system}
            onChange={setSystem}
            tabs={[
              { id: "indian", label: "Indian (Lakh/Crore)" },
              { id: "international", label: "International (M/B)" },
            ]}
          />
        </div>
        <div>
          <label className={LABEL_CLASS}>Formatting Mode</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value as "plain" | "inr" | "usd")} className={INPUT_CLASS}>
            <option value="inr">INR Cheque (Rupees / Paise)</option>
            <option value="usd">USD Cheque (Dollars / Cents)</option>
            <option value="plain">Plain Words</option>
          </select>
        </div>
      </div>

      {!result.ok ? (
        <ToolAlert type="error" message={result.error} />
      ) : (
        <div className="rounded-2xl border border-copper/40 bg-charcoal p-6 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-teal-tech">{result.formatted}</span>
            <CopyButton text={result.words} label="Copy Words" toolSlug="number-to-words" category="calculators" />
          </div>
          <p className="font-display text-xl sm:text-2xl font-medium text-ink-light leading-snug">
            {result.words}
          </p>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Roman Numeral Converter                                                 */
/* -------------------------------------------------------------------------- */
const ROMAN_MAP: [number, string][] = [
  [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
  [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
  [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
];

function toRoman(num: number): string {
  let n = num;
  let out = "";
  for (const [val, sym] of ROMAN_MAP) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out;
}

function fromRoman(str: string): number | null {
  const s = str.trim().toUpperCase();
  if (!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(s) || !s) return null;
  let i = 0;
  let total = 0;
  for (const [val, sym] of ROMAN_MAP) {
    while (s.startsWith(sym, i)) {
      total += val;
      i += sym.length;
    }
  }
  return total;
}

function RomanNumeralTool() {
  const [numIn, setNumIn] = useState("2026");
  const [romIn, setRomIn] = useState("MMXXVI");

  const nVal = Math.round(Number(numIn));
  const numOk = Number.isInteger(nVal) && nVal >= 1 && nVal <= 3999;
  const decoded = fromRoman(romIn);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="p-5 rounded-xl border border-border-dark bg-charcoal space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-copper">Number → Roman (1–3999)</p>
        <input type="number" min={1} max={3999} value={numIn} onChange={(e) => setNumIn(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        {numOk ? (
          <div className="flex items-center justify-between gap-2 p-4 rounded-xl bg-obsidian border border-border-dark">
            <span className="font-display text-2xl font-semibold text-copper-light">{toRoman(nVal)}</span>
            <CopyButton text={toRoman(nVal)} toolSlug="roman-numeral-converter" category="calculators" />
          </div>
        ) : (
          <ToolAlert type="error" message="Enter an integer between 1 and 3,999." />
        )}
      </div>

      <div className="p-5 rounded-xl border border-border-dark bg-charcoal space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-teal-tech">Roman → Number</p>
        <input value={romIn} onChange={(e) => setRomIn(e.target.value)} className={`${INPUT_CLASS} font-mono uppercase`} />
        {decoded !== null ? (
          <div className="flex items-center justify-between gap-2 p-4 rounded-xl bg-obsidian border border-border-dark">
            <span className="font-display text-2xl font-semibold text-teal-tech">{decoded.toLocaleString()}</span>
            <CopyButton text={String(decoded)} toolSlug="roman-numeral-converter" category="calculators" />
          </div>
        ) : (
          <ToolAlert type="error" message="Not a valid canonical Roman numeral." />
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. Tip & Split Bill Calculator                                             */
/* -------------------------------------------------------------------------- */
function TipSplitBillTool() {
  const [bill, setBill] = useState("2400");
  const [tipPct, setTipPct] = useState(10);
  const [taxPct, setTaxPct] = useState("5");
  const [people, setPeople] = useState(4);

  const b = Math.max(0, Number(bill) || 0);
  const tax = (b * Math.max(0, Number(taxPct) || 0)) / 100;
  const tip = (b * Math.max(0, tipPct)) / 100;
  const total = b + tax + tip;
  const count = Math.max(1, Math.round(people));
  const perPerson = total / count;

  const summary = `Bill: ${b.toFixed(2)} | Tax: ${tax.toFixed(2)} | Tip (${tipPct}%): ${tip.toFixed(2)} | Total: ${total.toFixed(2)} | Split (${count}): ${perPerson.toFixed(2)} each`;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={LABEL_CLASS}>Bill Subtotal</label>
          <input type="number" min={0} value={bill} onChange={(e) => setBill(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Tax / GST (%)</label>
          <input type="number" min={0} value={taxPct} onChange={(e) => setTaxPct(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Split Between (People)</label>
          <input type="number" min={1} value={people} onChange={(e) => setPeople(Number(e.target.value) || 1)} className={`${INPUT_CLASS} font-mono`} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-ink-light-muted mr-1">Tip %:</span>
        {[0, 5, 10, 15, 18, 20].map((p) => (
          <ToolButton key={p} variant={tipPct === p ? "primary" : "secondary"} onClick={() => setTipPct(p)}>
            {p}%
          </ToolButton>
        ))}
        <input
          type="number"
          min={0}
          aria-label="Custom tip %"
          value={tipPct}
          onChange={(e) => setTipPct(Number(e.target.value) || 0)}
          className={`${INPUT_CLASS} w-24 font-mono`}
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <ToolStat label="Per Person" value={perPerson.toFixed(2)} accent="copper" />
        <ToolStat label="Grand Total" value={total.toFixed(2)} accent="teal" />
        <ToolStat label="Total Tip" value={tip.toFixed(2)} sub={`${(tip / count).toFixed(2)} / person`} />
        <ToolStat label="Tax Amount" value={tax.toFixed(2)} />
      </div>

      <CopyButton text={summary} label="Copy Split Summary" toolSlug="tip-split-bill-calculator" category="calculators" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 10. Discount & Double-Discount Calculator                                  */
/* -------------------------------------------------------------------------- */
function DiscountCalculatorTool() {
  const [price, setPrice] = useState("4999");
  const [d1, setD1] = useState("30");
  const [d2, setD2] = useState("10");
  const [tax, setTax] = useState("0");

  const orig = Math.max(0, Number(price) || 0);
  const afterD1 = orig * (1 - Math.min(100, Math.max(0, Number(d1) || 0)) / 100);
  const afterD2 = afterD1 * (1 - Math.min(100, Math.max(0, Number(d2) || 0)) / 100);
  const savings = orig - afterD2;
  const effPct = orig > 0 ? (savings / orig) * 100 : 0;
  const taxAmt = afterD2 * (Math.max(0, Number(tax) || 0) / 100);
  const finalTotal = afterD2 + taxAmt;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={LABEL_CLASS}>Original Price</label>
          <input type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Primary Discount (%)</label>
          <input type="number" min={0} max={100} value={d1} onChange={(e) => setD1(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Extra Stacked Discount (%)</label>
          <input type="number" min={0} max={100} value={d2} onChange={(e) => setD2(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Tax / GST (%)</label>
          <input type="number" min={0} value={tax} onChange={(e) => setTax(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <ToolStat label="Final Checkout Price" value={finalTotal.toFixed(2)} accent="copper" />
        <ToolStat label="You Save" value={savings.toFixed(2)} accent="teal" />
        <ToolStat label="Effective Combined Discount" value={`${effPct.toFixed(2)}%`} />
        <ToolStat label="Tax Added" value={taxAmt.toFixed(2)} />
      </div>
    </div>
  );
}
