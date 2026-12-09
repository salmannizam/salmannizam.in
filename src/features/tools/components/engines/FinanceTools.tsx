"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  CopyButton,
  DownloadButton,
  INPUT_CLASS,
  LABEL_CLASS,
  ToolAlert,
  ToolButton,
  ToolStat,
  ToolTabs,
} from "@/features/tools/components/ToolWorkspaceUi";

export default function FinanceTools({ slug }: { slug: string }) {
  switch (slug) {
    case "emi-calculator":
      return <EmiCalculatorTool />;
    case "gst-calculator":
      return <GstCalculatorTool />;
    case "interest-calculator":
      return <InterestCalculatorTool />;
    case "salary-calculator":
      return <SalaryCalculatorTool />;
    case "profit-margin-calculator":
      return <ProfitMarginTool />;
    case "invoice-calculator":
      return <InvoiceCalculatorTool />;
    case "commission-calculator":
      return <CommissionFreelanceTool />;
    case "project-cost-calculator":
      return <ProjectCostTool />;
    default:
      return null;
  }
}

function fmtMoney(n: number, sym = "₹") {
  return `${sym}${Math.round(n).toLocaleString("en-IN")}`;
}

/* -------------------------------------------------------------------------- */
/* 1. EMI & Loan Amortization Calculator                                      */
/* -------------------------------------------------------------------------- */
function EmiCalculatorTool() {
  const [currency, setCurrency] = useState("₹");
  const [principal, setPrincipal] = useState("2500000");
  const [annualRate, setAnnualRate] = useState("8.75");
  const [tenureVal, setTenureVal] = useState("15");
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");
  const [scheduleMode, setScheduleMode] = useState<"yearly" | "monthly">("yearly");

  const calc = useMemo(() => {
    const P = Math.max(0, Number(principal) || 0);
    const r = Math.max(0, Number(annualRate) || 0) / 12 / 100;
    const n = Math.min(600, Math.max(1, Math.round((Number(tenureVal) || 1) * (tenureUnit === "years" ? 12 : 1))));
    if (P <= 0) return null;

    const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - P;

    let balance = P;
    const monthly: { period: number; emi: number; principal: number; interest: number; balance: number }[] = [];
    for (let m = 1; m <= n; m++) {
      const interest = balance * r;
      const princ = Math.min(balance, emi - interest);
      balance = Math.max(0, balance - princ);
      monthly.push({ period: m, emi, principal: princ, interest, balance });
    }

    const yearly: { period: number; emi: number; principal: number; interest: number; balance: number }[] = [];
    for (let y = 0; y < Math.ceil(n / 12); y++) {
      const slice = monthly.slice(y * 12, (y + 1) * 12);
      yearly.push({
        period: y + 1,
        emi: slice.reduce((a, x) => a + x.emi, 0),
        principal: slice.reduce((a, x) => a + x.principal, 0),
        interest: slice.reduce((a, x) => a + x.interest, 0),
        balance: slice[slice.length - 1]?.balance ?? 0,
      });
    }

    return {
      emi,
      totalPayment,
      totalInterest,
      principalShare: (P / totalPayment) * 100,
      months: n,
      monthly,
      yearly,
    };
  }, [principal, annualRate, tenureVal, tenureUnit]);

  const csvSchedule = useMemo(() => {
    if (!calc) return "";
    const rows = scheduleMode === "yearly" ? calc.yearly : calc.monthly;
    const label = scheduleMode === "yearly" ? "Year" : "Month";
    return [
      `${label},Total Payment,Principal Paid,Interest Paid,Remaining Balance`,
      ...rows.map((r) => `${r.period},${r.emi.toFixed(2)},${r.principal.toFixed(2)},${r.interest.toFixed(2)},${r.balance.toFixed(2)}`),
    ].join("\n");
  }, [calc, scheduleMode]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className={LABEL_CLASS}>Loan Amount ({currency})</label>
          <input type="number" min={0} value={principal} onChange={(e) => setPrincipal(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Annual Interest Rate (%)</label>
          <input type="number" step="0.05" min={0} max={50} value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Loan Tenure</label>
          <div className="flex gap-2">
            <input type="number" min={1} value={tenureVal} onChange={(e) => setTenureVal(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
            <select value={tenureUnit} onChange={(e) => setTenureUnit(e.target.value as "years" | "months")} className={`${INPUT_CLASS} w-28 font-mono`}>
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
        </div>
        <div>
          <label className={LABEL_CLASS}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={`${INPUT_CLASS} font-mono`}>
            <option value="₹">INR (₹)</option>
            <option value="$">USD ($)</option>
            <option value="€">EUR (€)</option>
            <option value="£">GBP (£)</option>
          </select>
        </div>
      </div>

      {calc ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ToolStat label="Monthly EMI" value={fmtMoney(calc.emi, currency)} sub={`${calc.months} monthly installments`} accent="copper" />
            <ToolStat label="Total Interest Payable" value={fmtMoney(calc.totalInterest, currency)} sub={`${(100 - calc.principalShare).toFixed(1)}% of total`} />
            <ToolStat label="Total Repayment" value={fmtMoney(calc.totalPayment, currency)} sub={`Principal: ${calc.principalShare.toFixed(1)}%`} accent="teal" />
          </div>

          {/* Principal vs Interest Visual Bar */}
          <div className="space-y-1.5">
            <div className="h-3.5 rounded-full overflow-hidden flex bg-charcoal border border-border-dark">
              <div className="bg-teal-tech transition-all" style={{ width: `${calc.principalShare}%` }} />
              <div className="bg-copper flex-1" />
            </div>
            <div className="flex justify-between font-mono text-xs text-ink-light-muted">
              <span className="text-teal-tech">Principal ({calc.principalShare.toFixed(1)}%)</span>
              <span className="text-copper-light">Interest ({(100 - calc.principalShare).toFixed(1)}%)</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ToolTabs
                value={scheduleMode}
                onChange={setScheduleMode}
                tabs={[
                  { id: "yearly", label: `Yearly Schedule (${calc.yearly.length} yrs)` },
                  { id: "monthly", label: `Monthly Schedule (${calc.monthly.length} mos)` },
                ]}
              />
              <DownloadButton content={csvSchedule} filename={`emi-${scheduleMode}-schedule.csv`} mimeType="text/csv" label="Export CSV" toolSlug="emi-calculator" category="finance-tools" />
            </div>

            <div className="overflow-x-auto rounded-xl border border-border-dark bg-obsidian max-h-[340px]">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-charcoal text-copper-light sticky top-0 border-b border-border-dark">
                  <tr>
                    <th className="px-3.5 py-2.5">{scheduleMode === "yearly" ? "Year" : "Month"}</th>
                    <th className="px-3.5 py-2.5">Principal</th>
                    <th className="px-3.5 py-2.5">Interest</th>
                    <th className="px-3.5 py-2.5">Total Paid</th>
                    <th className="px-3.5 py-2.5">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dark/60 text-ink-light">
                  {(scheduleMode === "yearly" ? calc.yearly : calc.monthly).map((row) => (
                    <tr key={row.period} className="hover:bg-charcoal/50">
                      <td className="px-3.5 py-2 text-ink-light-muted">{row.period}</td>
                      <td className="px-3.5 py-2 text-teal-tech">{fmtMoney(row.principal, currency)}</td>
                      <td className="px-3.5 py-2 text-copper-light">{fmtMoney(row.interest, currency)}</td>
                      <td className="px-3.5 py-2">{fmtMoney(row.emi, currency)}</td>
                      <td className="px-3.5 py-2 text-ink-light-muted">{fmtMoney(row.balance, currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. GST Calculator + GSTIN Validator                                        */
/* -------------------------------------------------------------------------- */
const GSTIN_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function validateGstin(raw: string): { valid: boolean; reason: string; stateCode?: string; pan?: string } {
  const g = raw.trim().toUpperCase();
  if (!g) return { valid: false, reason: "" };
  if (!/^[0-3][0-9][A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(g)) {
    return { valid: false, reason: "Invalid GSTIN format. Expected 15 chars: 2-digit State + 10-char PAN + Entity + Z + Checksum." };
  }
  const stateNum = Number(g.slice(0, 2));
  if (stateNum < 1 || stateNum > 38) {
    return { valid: false, reason: `State code "${g.slice(0, 2)}" is outside valid Indian GST state range (01–38).` };
  }
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const code = GSTIN_CHARS.indexOf(g[i]);
    const factor = i % 2 === 0 ? 1 : 2;
    const prod = code * factor;
    sum += Math.floor(prod / 36) + (prod % 36);
  }
  const expected = GSTIN_CHARS[(36 - (sum % 36)) % 36];
  if (g[14] !== expected) {
    return { valid: false, reason: `Checksum mismatch: expected final character "${expected}", found "${g[14]}".` };
  }
  return { valid: true, reason: "Valid 15-character GSTIN format & mod-36 checksum.", stateCode: g.slice(0, 2), pan: g.slice(2, 12) };
}

function GstCalculatorTool() {
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState(18);
  const [gstin, setGstin] = useState("");

  const val = Math.max(0, Number(amount) || 0);
  const base = mode === "exclusive" ? val : val / (1 + rate / 100);
  const gstAmt = mode === "exclusive" ? (val * rate) / 100 : val - base;
  const total = mode === "exclusive" ? val + gstAmt : val;
  const gstCheck = useMemo(() => validateGstin(gstin), [gstin]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToolTabs
          value={mode}
          onChange={setMode}
          tabs={[
            { id: "exclusive", label: "Add GST (Exclusive)" },
            { id: "inclusive", label: "Remove GST (Inclusive)" },
          ]}
        />
        <div className="flex flex-wrap gap-1.5">
          {[5, 12, 18, 28].map((slab) => (
            <ToolButton key={slab} variant={rate === slab ? "primary" : "secondary"} onClick={() => setRate(slab)}>
              {slab}%
            </ToolButton>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_CLASS}>
            {mode === "exclusive" ? "Pre-Tax Base Amount (₹)" : "GST-Inclusive Total Amount (₹)"}
          </label>
          <input type="number" min={0} value={amount} onChange={(e) => setAmount(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>GST Rate (%)</label>
          <input type="number" min={0} max={100} value={rate} onChange={(e) => setRate(Number(e.target.value) || 0)} className={`${INPUT_CLASS} font-mono`} />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <ToolStat label="Pre-Tax Base" value={`₹${base.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`} />
        <ToolStat label={`Total GST (${rate}%)`} value={`₹${gstAmt.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`} accent="copper" />
        <ToolStat label={`CGST + SGST (${rate / 2}% each)`} value={`₹${(gstAmt / 2).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`} sub="Intra-state split" />
        <ToolStat label="Final Invoice Total" value={`₹${total.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`} accent="teal" />
      </div>

      <div className="pt-5 border-t border-border-dark space-y-3">
        <label htmlFor="gstin-in" className={LABEL_CLASS}>Optional: Indian GSTIN Format &amp; Checksum Validator</label>
        <input
          id="gstin-in"
          maxLength={15}
          value={gstin}
          onChange={(e) => setGstin(e.target.value.toUpperCase())}
          placeholder="e.g. 06AABCU9603R1ZM (15 characters)"
          className={`${INPUT_CLASS} font-mono uppercase`}
        />
        {gstin.trim() ? (
          <ToolAlert
            type={gstCheck.valid ? "success" : "error"}
            message={gstCheck.valid ? `${gstCheck.reason} State Code: ${gstCheck.stateCode} · Embedded PAN: ${gstCheck.pan}` : gstCheck.reason}
          />
        ) : null}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Simple & Compound Interest Calculator                                   */
/* -------------------------------------------------------------------------- */
function InterestCalculatorTool() {
  const [principal, setPrincipal] = useState("100000");
  const [rate, setRate] = useState("10");
  const [years, setYears] = useState("10");
  const [freq, setFreq] = useState(12);
  const [monthlyAdd, setMonthlyAdd] = useState("5000");

  const calc = useMemo(() => {
    const P = Math.max(0, Number(principal) || 0);
    const r = Math.max(0, Number(rate) || 0) / 100;
    const t = Math.min(60, Math.max(1, Math.round(Number(years) || 1)));
    const pmt = Math.max(0, Number(monthlyAdd) || 0);

    const schedule: { year: number; invested: number; compound: number; simple: number }[] = [];
    for (let y = 1; y <= t; y++) {
      const invested = P + pmt * 12 * y;
      const compBase = P * Math.pow(1 + r / freq, freq * y);
      const rm = r / 12;
      const compSip = rm === 0 ? pmt * 12 * y : pmt * ((Math.pow(1 + rm, 12 * y) - 1) / rm);
      const simple = invested + P * r * y + pmt * 12 * y * (r * (y / 2));
      schedule.push({ year: y, invested, compound: compBase + compSip, simple });
    }
    const last = schedule[schedule.length - 1];
    return { schedule, last };
  }, [principal, rate, years, freq, monthlyAdd]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div><label className={LABEL_CLASS}>Initial Principal</label><input type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
        <div><label className={LABEL_CLASS}>Annual Rate (%)</label><input type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
        <div><label className={LABEL_CLASS}>Years (1–60)</label><input type="number" min={1} max={60} value={years} onChange={(e) => setYears(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
        <div>
          <label className={LABEL_CLASS}>Compounding</label>
          <select value={freq} onChange={(e) => setFreq(Number(e.target.value))} className={`${INPUT_CLASS} font-mono`}>
            <option value={1}>Annually</option>
            <option value={4}>Quarterly</option>
            <option value={12}>Monthly</option>
            <option value={365}>Daily</option>
          </select>
        </div>
        <div><label className={LABEL_CLASS}>Monthly Addition</label><input type="number" min={0} value={monthlyAdd} onChange={(e) => setMonthlyAdd(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
      </div>

      {calc.last ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ToolStat label="Compound Final Value" value={fmtMoney(calc.last.compound)} sub={`Gain: ${fmtMoney(calc.last.compound - calc.last.invested)}`} accent="teal" />
            <ToolStat label="Total Invested" value={fmtMoney(calc.last.invested)} />
            <ToolStat label="Simple Interest Value" value={fmtMoney(calc.last.simple)} sub={`Compounding Advantage: +${fmtMoney(Math.max(0, calc.last.compound - calc.last.simple))}`} accent="copper" />
          </div>

          <div className="overflow-x-auto rounded-xl border border-border-dark bg-obsidian max-h-[300px]">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-charcoal text-copper-light sticky top-0 border-b border-border-dark">
                <tr>
                  <th className="px-3.5 py-2.5">Year</th>
                  <th className="px-3.5 py-2.5">Invested</th>
                  <th className="px-3.5 py-2.5">Compound Value</th>
                  <th className="px-3.5 py-2.5">Simple Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-dark/60 text-ink-light">
                {calc.schedule.map((row) => (
                  <tr key={row.year}>
                    <td className="px-3.5 py-2 text-ink-light-muted">Year {row.year}</td>
                    <td className="px-3.5 py-2">{fmtMoney(row.invested)}</td>
                    <td className="px-3.5 py-2 text-teal-tech">{fmtMoney(row.compound)}</td>
                    <td className="px-3.5 py-2 text-ink-light-muted">{fmtMoney(row.simple)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Salary, Hourly & Hike Calculator                                        */
/* -------------------------------------------------------------------------- */
function SalaryCalculatorTool() {
  const [tab, setTab] = useState<"convert" | "hike">("convert");
  const [amount, setAmount] = useState("1800000");
  const [period, setPeriod] = useState<"annual" | "monthly" | "hourly">("annual");
  const [hoursWeek, setHoursWeek] = useState(40);

  const [currentSal, setCurrentSal] = useState("1500000");
  const [hikePct, setHikePct] = useState("25");

  const annual =
    period === "annual"
      ? Number(amount) || 0
      : period === "monthly"
        ? (Number(amount) || 0) * 12
        : (Number(amount) || 0) * hoursWeek * 52;

  const newSal = (Number(currentSal) || 0) * (1 + (Number(hikePct) || 0) / 100);
  const deltaSal = newSal - (Number(currentSal) || 0);

  return (
    <div className="space-y-5">
      <ToolTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "convert", label: "Hourly / Monthly / Annual" },
          { id: "hike", label: "Salary Hike Calculator" },
        ]}
      />

      {tab === "convert" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label className={LABEL_CLASS}>Gross Pay Amount</label><input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
            <div>
              <label className={LABEL_CLASS}>Input Period</label>
              <select value={period} onChange={(e) => setPeriod(e.target.value as "annual" | "monthly" | "hourly")} className={INPUT_CLASS}>
                <option value="annual">Annual</option>
                <option value="monthly">Monthly</option>
                <option value="hourly">Hourly</option>
              </select>
            </div>
            <div><label className={LABEL_CLASS}>Hours / Week</label><input type="number" min={1} max={100} value={hoursWeek} onChange={(e) => setHoursWeek(Number(e.target.value) || 40)} className={`${INPUT_CLASS} font-mono`} /></div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <ToolStat label="Annual" value={Math.round(annual).toLocaleString()} accent="copper" />
            <ToolStat label="Monthly" value={Math.round(annual / 12).toLocaleString()} accent="teal" />
            <ToolStat label="Weekly" value={Math.round(annual / 52).toLocaleString()} />
            <ToolStat label="Hourly" value={(annual / (hoursWeek * 52)).toFixed(2)} sub={`${hoursWeek * 52} hrs/yr`} />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className={LABEL_CLASS}>Current Annual Salary</label><input type="number" value={currentSal} onChange={(e) => setCurrentSal(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
            <div><label className={LABEL_CLASS}>Appraisal / Offer Hike (%)</label><input type="number" value={hikePct} onChange={(e) => setHikePct(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ToolStat label="New Annual Salary" value={Math.round(newSal).toLocaleString()} accent="teal" />
            <ToolStat label="Annual Increase" value={`+${Math.round(deltaSal).toLocaleString()}`} accent="copper" />
            <ToolStat label="New Monthly Gross" value={Math.round(newSal / 12).toLocaleString()} sub={`+${Math.round(deltaSal / 12).toLocaleString()}/mo`} />
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Profit Margin, Markup & Break-Even Calculator                           */
/* -------------------------------------------------------------------------- */
function ProfitMarginTool() {
  const [tab, setTab] = useState<"margin" | "breakeven">("margin");
  const [cost, setCost] = useState("600");
  const [revenue, setRevenue] = useState("1000");

  const [fixedCosts, setFixedCosts] = useState("150000");
  const [unitPrice, setUnitPrice] = useState("1200");
  const [varCost, setVarCost] = useState("450");

  const c = Number(cost) || 0;
  const r = Number(revenue) || 0;
  const profit = r - c;
  const marginPct = r > 0 ? (profit / r) * 100 : 0;
  const markupPct = c > 0 ? (profit / c) * 100 : 0;

  const contrib = (Number(unitPrice) || 0) - (Number(varCost) || 0);
  const beUnits = contrib > 0 ? Math.ceil((Number(fixedCosts) || 0) / contrib) : null;
  const beRev = beUnits !== null ? beUnits * (Number(unitPrice) || 0) : null;

  return (
    <div className="space-y-5">
      <ToolTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "margin", label: "Profit Margin & Markup" },
          { id: "breakeven", label: "Break-Even Analysis" },
        ]}
      />

      {tab === "margin" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><label className={LABEL_CLASS}>Cost Price</label><input type="number" value={cost} onChange={(e) => setCost(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
            <div><label className={LABEL_CLASS}>Selling Price (Revenue)</label><input type="number" value={revenue} onChange={(e) => setRevenue(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ToolStat label="Gross Profit" value={profit.toFixed(2)} accent={profit >= 0 ? "teal" : "copper"} />
            <ToolStat label="Profit Margin %" value={`${marginPct.toFixed(2)}%`} sub="Profit ÷ Revenue" accent="copper" />
            <ToolStat label="Markup %" value={`${markupPct.toFixed(2)}%`} sub="Profit ÷ Cost" />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label className={LABEL_CLASS}>Monthly Fixed Costs</label><input type="number" value={fixedCosts} onChange={(e) => setFixedCosts(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
            <div><label className={LABEL_CLASS}>Unit Selling Price</label><input type="number" value={unitPrice} onChange={(e) => setUnitPrice(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
            <div><label className={LABEL_CLASS}>Variable Cost / Unit</label><input type="number" value={varCost} onChange={(e) => setVarCost(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
          </div>
          {beUnits !== null && beRev !== null ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <ToolStat label="Break-Even Units" value={beUnits.toLocaleString()} accent="copper" />
              <ToolStat label="Break-Even Revenue" value={beRev.toLocaleString()} accent="teal" />
              <ToolStat label="Contribution / Unit" value={contrib.toFixed(2)} />
            </div>
          ) : (
            <ToolAlert type="error" message="Unit Selling Price must exceed Variable Cost per unit to break even." />
          )}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Invoice Calculator                                                      */
/* -------------------------------------------------------------------------- */
function InvoiceCalculatorTool() {
  const [currency, setCurrency] = useState("₹");
  const [discountPct, setDiscountPct] = useState("0");
  const [taxPct, setTaxPct] = useState("18");
  const [items, setItems] = useState([
    { id: 1, desc: "Full-Stack Architecture & Next.js Build", qty: 1, rate: 85000 },
    { id: 2, desc: "Cloud Deployment & Docker Setup", qty: 1, rate: 25000 },
  ]);

  const subtotal = items.reduce((a, it) => a + it.qty * it.rate, 0);
  const discount = subtotal * (Math.max(0, Number(discountPct) || 0) / 100);
  const taxable = Math.max(0, subtotal - discount);
  const tax = taxable * (Math.max(0, Number(taxPct) || 0) / 100);
  const grandTotal = taxable + tax;

  const summary = [
    ...items.map((it, i) => `${i + 1}. ${it.desc} (${it.qty} × ${currency}${it.rate}) = ${currency}${(it.qty * it.rate).toLocaleString()}`),
    `Subtotal: ${currency}${subtotal.toLocaleString()}`,
    ...(discount > 0 ? [`Discount (${discountPct}%): -${currency}${discount.toFixed(2)}`] : []),
    `Tax (${taxPct}%): ${currency}${tax.toFixed(2)}`,
    `Grand Total: ${currency}${grandTotal.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`,
  ].join("\n");

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        {items.map((it) => (
          <div key={it.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-3 rounded-xl border border-border-dark bg-charcoal">
            <input
              value={it.desc}
              onChange={(e) => setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, desc: e.target.value } : x)))}
              placeholder="Deliverable description"
              className={`${INPUT_CLASS} sm:col-span-6`}
            />
            <input
              type="number"
              min={1}
              value={it.qty}
              onChange={(e) => setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, qty: Number(e.target.value) || 0 } : x)))}
              className={`${INPUT_CLASS} sm:col-span-2 font-mono`}
              placeholder="Qty"
            />
            <input
              type="number"
              min={0}
              value={it.rate}
              onChange={(e) => setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, rate: Number(e.target.value) || 0 } : x)))}
              className={`${INPUT_CLASS} sm:col-span-3 font-mono`}
              placeholder="Rate"
            />
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== it.id))}
              aria-label="Delete line item"
              className="sm:col-span-1 h-10 rounded-xl border border-border-dark bg-obsidian text-ink-light-muted hover:text-red-400 flex items-center justify-center cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        <ToolButton variant="secondary" onClick={() => setItems((p) => [...p, { id: Date.now(), desc: "New Line Item", qty: 1, rate: 0 }])}>
          <Plus className="w-3.5 h-3.5 text-copper" />
          <span>Add Line Item</span>
        </ToolButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={LABEL_CLASS}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            <option value="₹">INR (₹)</option>
            <option value="$">USD ($)</option>
            <option value="€">EUR (€)</option>
            <option value="£">GBP (£)</option>
          </select>
        </div>
        <div><label className={LABEL_CLASS}>Discount (%)</label><input type="number" min={0} max={100} value={discountPct} onChange={(e) => setDiscountPct(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
        <div><label className={LABEL_CLASS}>GST / VAT (%)</label><input type="number" min={0} value={taxPct} onChange={(e) => setTaxPct(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <ToolStat label="Subtotal" value={fmtMoney(subtotal, currency)} />
        <ToolStat label="Discount" value={`-${fmtMoney(discount, currency)}`} />
        <ToolStat label={`Tax (${taxPct}%)`} value={fmtMoney(tax, currency)} accent="copper" />
        <ToolStat label="Grand Total" value={fmtMoney(grandTotal, currency)} accent="teal" />
      </div>

      <CopyButton text={summary} label="Copy Invoice Breakdown" toolSlug="invoice-calculator" category="finance-tools" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Commission & Freelance Hourly Rate Calculator                           */
/* -------------------------------------------------------------------------- */
function CommissionFreelanceTool() {
  const [tab, setTab] = useState<"freelance" | "commission">("freelance");
  const [targetIncome, setTargetIncome] = useState("2400000");
  const [overhead, setOverhead] = useState("240000");
  const [vacWeeks, setVacWeeks] = useState("4");
  const [utilization, setUtilization] = useState("65");

  const [saleAmt, setSaleAmt] = useState("250000");
  const [commRate, setCommRate] = useState("8");
  const [basePay, setBasePay] = useState("40000");

  const billableHrs = Math.max(1, (52 - (Number(vacWeeks) || 0)) * 40 * ((Number(utilization) || 65) / 100));
  const hourlyRate = ((Number(targetIncome) || 0) + (Number(overhead) || 0)) / billableHrs;

  const commAmt = ((Number(saleAmt) || 0) * (Number(commRate) || 0)) / 100;

  return (
    <div className="space-y-5">
      <ToolTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "freelance", label: "Freelance Hourly Rate" },
          { id: "commission", label: "Sales Commission" },
        ]}
      />

      {tab === "freelance" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div><label className={LABEL_CLASS}>Target Annual Income</label><input type="number" value={targetIncome} onChange={(e) => setTargetIncome(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
            <div><label className={LABEL_CLASS}>Annual Overhead / Tools</label><input type="number" value={overhead} onChange={(e) => setOverhead(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
            <div><label className={LABEL_CLASS}>Vacation + Sick Weeks</label><input type="number" min={0} max={25} value={vacWeeks} onChange={(e) => setVacWeeks(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
            <div><label className={LABEL_CLASS}>Billable Utilization (%)</label><input type="number" min={20} max={100} value={utilization} onChange={(e) => setUtilization(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ToolStat label="Minimum Hourly Rate" value={Math.ceil(hourlyRate).toLocaleString()} sub={`${Math.round(billableHrs)} billable hrs/yr`} accent="copper" />
            <ToolStat label="Day Rate (8 hrs)" value={Math.ceil(hourlyRate * 8).toLocaleString()} accent="teal" />
            <ToolStat label="Monthly Retainer Eq." value={Math.ceil((hourlyRate * billableHrs) / 12).toLocaleString()} />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div><label className={LABEL_CLASS}>Total Sales Amount</label><input type="number" value={saleAmt} onChange={(e) => setSaleAmt(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
            <div><label className={LABEL_CLASS}>Commission Rate (%)</label><input type="number" step="0.5" value={commRate} onChange={(e) => setCommRate(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
            <div><label className={LABEL_CLASS}>Base Pay (Optional)</label><input type="number" value={basePay} onChange={(e) => setBasePay(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ToolStat label="Commission Earned" value={commAmt.toFixed(2)} accent="copper" />
            <ToolStat label="Total Payout (Base + Comm)" value={(commAmt + (Number(basePay) || 0)).toFixed(2)} accent="teal" />
            <ToolStat label="Net After Commission" value={((Number(saleAmt) || 0) - commAmt).toFixed(2)} />
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Software Project Cost & Sprint Estimator                                */
/* -------------------------------------------------------------------------- */
function ProjectCostTool() {
  const [currency, setCurrency] = useState("$");
  const [bufferPct, setBufferPct] = useState(15);
  const [infraCost, setInfraCost] = useState("250");
  const [roles, setRoles] = useState([
    { id: 1, role: "Software Architect / Lead", hours: 30, rate: 85 },
    { id: 2, role: "Full-Stack Developer", hours: 100, rate: 55 },
    { id: 3, role: "UI/UX Designer", hours: 35, rate: 50 },
    { id: 4, role: "QA & DevOps Rollout", hours: 25, rate: 45 },
  ]);

  const totalHours = roles.reduce((a, r) => a + r.hours, 0);
  const labor = roles.reduce((a, r) => a + r.hours * r.rate, 0);
  const buffer = labor * (bufferPct / 100);
  const infra = Math.max(0, Number(infraCost) || 0);
  const total = labor + buffer + infra;

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        {roles.map((r) => (
          <div key={r.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-3 rounded-xl border border-border-dark bg-charcoal">
            <input value={r.role} onChange={(e) => setRoles((p) => p.map((x) => (x.id === r.id ? { ...x, role: e.target.value } : x)))} className={`${INPUT_CLASS} sm:col-span-5`} />
            <input type="number" min={0} value={r.hours} onChange={(e) => setRoles((p) => p.map((x) => (x.id === r.id ? { ...x, hours: Number(e.target.value) || 0 } : x)))} className={`${INPUT_CLASS} sm:col-span-3 font-mono`} placeholder="Hours" />
            <input type="number" min={0} value={r.rate} onChange={(e) => setRoles((p) => p.map((x) => (x.id === r.id ? { ...x, rate: Number(e.target.value) || 0 } : x)))} className={`${INPUT_CLASS} sm:col-span-3 font-mono`} placeholder="Rate/hr" />
            <button type="button" onClick={() => setRoles((p) => p.filter((x) => x.id !== r.id))} aria-label="Remove role" className="sm:col-span-1 h-10 rounded-xl border border-border-dark bg-obsidian text-ink-light-muted hover:text-red-400 flex items-center justify-center cursor-pointer">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        <ToolButton variant="secondary" onClick={() => setRoles((p) => [...p, { id: Date.now(), role: "Specialist", hours: 20, rate: 60 }])}>
          <Plus className="w-3.5 h-3.5 text-copper" />
          <span>Add Role</span>
        </ToolButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={LABEL_CLASS}>Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={INPUT_CLASS}>
            <option value="$">USD ($)</option>
            <option value="₹">INR (₹)</option>
            <option value="€">EUR (€)</option>
          </select>
        </div>
        <div><label className={LABEL_CLASS}>Contingency Buffer ({bufferPct}%)</label><input type="range" min={0} max={35} value={bufferPct} onChange={(e) => setBufferPct(Number(e.target.value))} className="w-full accent-[#D99B58] mt-2" /></div>
        <div><label className={LABEL_CLASS}>Cloud / Tooling Fixed Cost</label><input type="number" min={0} value={infraCost} onChange={(e) => setInfraCost(e.target.value)} className={`${INPUT_CLASS} font-mono`} /></div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <ToolStat label="Estimated Total Budget" value={`${currency}${Math.round(total).toLocaleString()}`} accent="copper" />
        <ToolStat label="Engineering Effort" value={`${totalHours} hrs`} sub={`~${(totalHours / 40).toFixed(1)} person-weeks`} accent="teal" />
        <ToolStat label="Base Labor" value={`${currency}${Math.round(labor).toLocaleString()}`} />
        <ToolStat label={`Contingency (${bufferPct}%)`} value={`${currency}${Math.round(buffer).toLocaleString()}`} />
      </div>
    </div>
  );
}
