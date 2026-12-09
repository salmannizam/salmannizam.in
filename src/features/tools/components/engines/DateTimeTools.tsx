"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import {
  CopyButton,
  DownloadButton,
  INPUT_CLASS,
  LABEL_CLASS,
  ResetButton,
  ToolAlert,
  ToolButton,
  ToolStat,
  ToolTabs,
} from "@/features/tools/components/ToolWorkspaceUi";
import { trackToolEvent } from "@/features/tools/utils/analytics";

function formatLocalInputDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function formatLocalInputDateTime(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${formatLocalInputDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatRelative(msDiff: number): string {
  const abs = Math.abs(msDiff);
  const suffix = msDiff >= 0 ? "from now" : "ago";
  if (abs < 60_000) return `${Math.round(abs / 1000)}s ${suffix}`;
  if (abs < 3_600_000) return `${Math.round(abs / 60_000)}m ${suffix}`;
  if (abs < 86_400_000) return `${(abs / 3_600_000).toFixed(1)}h ${suffix}`;
  return `${(abs / 86_400_000).toFixed(1)} days ${suffix}`;
}

/* =========================================================================
 * 1. UNIX TIMESTAMP CONVERTER
 * ========================================================================= */
function UnixTimestampTool() {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [paused, setPaused] = useState(false);
  const [epochInput, setEpochInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [unitOverride, setUnitOverride] = useState<"auto" | "s" | "ms" | "us">("auto");
  const [dateInput, setDateInput] = useState(() => formatLocalInputDateTime(new Date()));

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [paused]);

  const epochParsed = useMemo(() => {
    const trimmed = epochInput.trim();
    if (!trimmed || !/^-?\d+$/.test(trimmed)) return { error: "Enter a whole integer Unix timestamp." };
    const n = Number(trimmed);
    if (!Number.isFinite(n)) return { error: "Timestamp out of numeric range." };
    const digits = trimmed.replace("-", "").length;
    const unit =
      unitOverride !== "auto"
        ? unitOverride
        : digits >= 15
          ? "us"
          : digits >= 12
            ? "ms"
            : "s";
    const ms = unit === "s" ? n * 1000 : unit === "us" ? Math.round(n / 1000) : n;
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return { error: "Resulting date is outside valid JavaScript Date bounds." };
    return {
      unit,
      date: d,
      iso: d.toISOString(),
      utc: d.toUTCString(),
      local: d.toLocaleString("en-US", { dateStyle: "full", timeStyle: "long" }),
      ist: new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "full",
        timeStyle: "long",
      }).format(d),
      rel: formatRelative(ms - nowMs),
    };
  }, [epochInput, unitOverride, nowMs]);

  const dateToEpoch = useMemo(() => {
    if (!dateInput) return null;
    const d = new Date(dateInput);
    if (Number.isNaN(d.getTime())) return null;
    return {
      seconds: Math.floor(d.getTime() / 1000),
      ms: d.getTime(),
      iso: d.toISOString(),
    };
  }, [dateInput]);

  const currentSec = Math.floor(nowMs / 1000);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-copper/35 bg-charcoal p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper">Live Current Unix Epoch (Seconds)</p>
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-ink-light mt-0.5">{currentSec}</p>
          <p className="font-mono text-xs text-ink-light-muted mt-0.5">Milliseconds: {nowMs}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ToolButton variant="secondary" onClick={() => setPaused((p) => !p)}>
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{paused ? "Resume" : "Pause"}</span>
          </ToolButton>
          <CopyButton text={String(currentSec)} label="Copy Seconds" toolSlug="unix-timestamp-converter" category="date-time-tools" />
          <CopyButton text={String(nowMs)} label="Copy ms" toolSlug="unix-timestamp-converter" category="date-time-tools" />
        </div>
      </div>

      {/* Timestamp -> Date */}
      <div className="space-y-4 rounded-xl border border-border-dark bg-charcoal/50 p-4 sm:p-5">
        <p className="font-display text-base font-semibold text-ink-light">1. Timestamp → Human Date</p>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-8">
            <label className={LABEL_CLASS} htmlFor="ts-in">Unix Timestamp</label>
            <input
              id="ts-in"
              value={epochInput}
              onChange={(e) => setEpochInput(e.target.value)}
              className={`${INPUT_CLASS} font-mono`}
            />
          </div>
          <div className="sm:col-span-4">
            <label className={LABEL_CLASS} htmlFor="ts-unit">Precision</label>
            <select
              id="ts-unit"
              value={unitOverride}
              onChange={(e) => setUnitOverride(e.target.value as "auto" | "s" | "ms" | "us")}
              className={INPUT_CLASS}
            >
              <option value="auto">Auto-Detect (s / ms / µs)</option>
              <option value="s">Seconds (10 digits)</option>
              <option value="ms">Milliseconds (13 digits)</option>
              <option value="us">Microseconds (16 digits)</option>
            </select>
          </div>
        </div>

        {"error" in epochParsed ? (
          <ToolAlert type="error" message={epochParsed.error || "Invalid timestamp"} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { label: `ISO-8601 (${epochParsed.unit})`, val: epochParsed.iso },
              { label: "UTC / GMT", val: epochParsed.utc },
              { label: "India Standard Time (Asia/Kolkata)", val: epochParsed.ist },
              { label: `Your Local Time (${epochParsed.rel})`, val: epochParsed.local },
            ].map((row) => (
              <div key={row.label} className="rounded-xl border border-border-dark bg-obsidian p-3.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-light-muted">{row.label}</p>
                  <p className="font-mono text-xs sm:text-sm text-ink-light mt-1 break-all">{row.val}</p>
                </div>
                <CopyButton text={row.val} label="" toolSlug="unix-timestamp-converter" category="date-time-tools" className="px-2.5 shrink-0" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Date -> Timestamp */}
      <div className="space-y-4 rounded-xl border border-border-dark bg-charcoal/50 p-4 sm:p-5">
        <p className="font-display text-base font-semibold text-ink-light">2. Human Date → Unix Timestamp</p>
        <div className="max-w-sm">
          <label className={LABEL_CLASS} htmlFor="dt-in">Local Date &amp; Time</label>
          <input id="dt-in" type="datetime-local" value={dateInput} onChange={(e) => setDateInput(e.target.value)} className={INPUT_CLASS} />
        </div>
        {dateToEpoch ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <ToolStat label="Epoch Seconds" value={dateToEpoch.seconds} accent="copper" />
            <ToolStat label="Epoch Milliseconds" value={dateToEpoch.ms} accent="teal" />
            <ToolStat label="ISO-8601 UTC" value={dateToEpoch.iso} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* =========================================================================
 * 2. DATE DIFFERENCE, BUSINESS DAYS & DATE ADD/SUBTRACT
 * ========================================================================= */
function parseIsoDateUtc(str: string): Date | null {
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return Number.isNaN(d.getTime()) ? null : d;
}

function DateDifferenceTool() {
  const [tab, setTab] = useState<"diff" | "add">("diff");
  const todayStr = useMemo(() => formatLocalInputDate(new Date()), []);
  const [startStr, setStartStr] = useState(todayStr);
  const [endStr, setEndStr] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 45);
    return formatLocalInputDate(d);
  });
  const [includeEnd, setIncludeEnd] = useState(false);
  const [holidaysText, setHolidaysText] = useState("");

  // Add/Subtract state
  const [baseStr, setBaseStr] = useState(todayStr);
  const [op, setOp] = useState<"add" | "sub">("add");
  const [amount, setAmount] = useState(30);
  const [unit, setUnit] = useState<"days" | "business" | "weeks" | "months" | "years">("days");

  const diffStats = useMemo(() => {
    const s = parseIsoDateUtc(startStr);
    const e = parseIsoDateUtc(endStr);
    if (!s || !e) return null;
    const reversed = s > e;
    const a = reversed ? e : s;
    const b = reversed ? s : e;

    const holidaySet = new Set(
      holidaysText
        .split(/[\s,]+/)
        .map((x) => x.trim())
        .filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x))
    );

    const rawDays = Math.round((b.getTime() - a.getTime()) / 86_400_000);
    const totalDays = rawDays + (includeEnd ? 1 : 0);

    // Calendar Y/M/D
    let years = b.getUTCFullYear() - a.getUTCFullYear();
    let months = b.getUTCMonth() - a.getUTCMonth();
    let days = b.getUTCDate() - a.getUTCDate();
    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 0)).getUTCDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    // Count weekdays / weekends / holidays safely up to 40,000 days (~109 yrs)
    let businessDays = 0;
    let weekendDays = 0;
    let holidaysHit = 0;
    if (totalDays <= 40000) {
      const cur = new Date(a.getTime());
      const limit = includeEnd ? b.getTime() : b.getTime() - 86_400_000;
      while (cur.getTime() <= limit) {
        const dow = cur.getUTCDay();
        const iso = cur.toISOString().slice(0, 10);
        if (dow === 0 || dow === 6) {
          weekendDays += 1;
        } else if (holidaySet.has(iso)) {
          holidaysHit += 1;
        } else {
          businessDays += 1;
        }
        cur.setUTCDate(cur.getUTCDate() + 1);
      }
    }

    return {
      reversed,
      totalDays,
      weeks: Math.floor(totalDays / 7),
      remDays: totalDays % 7,
      hours: totalDays * 24,
      calendar: `${years}y ${months}m ${days}d`,
      businessDays,
      weekendDays,
      holidaysHit,
      tooWide: totalDays > 40000,
    };
  }, [startStr, endStr, includeEnd, holidaysText]);

  const addResult = useMemo(() => {
    const base = parseIsoDateUtc(baseStr);
    if (!base || !Number.isFinite(amount)) return null;
    const sign = op === "add" ? 1 : -1;
    const d = new Date(base.getTime());

    if (unit === "days") d.setUTCDate(d.getUTCDate() + sign * amount);
    else if (unit === "weeks") d.setUTCDate(d.getUTCDate() + sign * amount * 7);
    else if (unit === "months") d.setUTCMonth(d.getUTCMonth() + sign * amount);
    else if (unit === "years") d.setUTCFullYear(d.getUTCFullYear() + sign * amount);
    else if (unit === "business") {
      let remaining = Math.min(Math.abs(Math.round(amount)), 10000);
      while (remaining > 0) {
        d.setUTCDate(d.getUTCDate() + sign);
        const dow = d.getUTCDay();
        if (dow !== 0 && dow !== 6) remaining -= 1;
      }
    }

    return {
      iso: d.toISOString().slice(0, 10),
      readable: d.toLocaleDateString("en-US", {
        timeZone: "UTC",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      deltaDays: Math.round((d.getTime() - base.getTime()) / 86_400_000),
    };
  }, [baseStr, op, amount, unit]);

  return (
    <div className="space-y-5">
      <ToolTabs
        tabs={[
          { id: "diff", label: "Date Diff & Business Days" },
          { id: "add", label: "Add / Subtract Interval" },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === "diff" ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS} htmlFor="dd-start">Start Date</label>
              <input id="dd-start" type="date" value={startStr} onChange={(e) => setStartStr(e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="dd-end">End Date</label>
              <input id="dd-end" type="date" value={endStr} onChange={(e) => setEndStr(e.target.value)} className={INPUT_CLASS} />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={includeEnd} onChange={(e) => setIncludeEnd(e.target.checked)} className="accent-copper w-4 h-4" />
            <span>Include end date in day count (inclusive SLA count)</span>
          </label>

          <div>
            <label className={LABEL_CLASS} htmlFor="dd-hol">Optional Holidays to Exclude (YYYY-MM-DD, comma or newline separated)</label>
            <input
              id="dd-hol"
              value={holidaysText}
              onChange={(e) => setHolidaysText(e.target.value)}
              placeholder="2026-01-26, 2026-08-15, 2026-10-02"
              className={INPUT_CLASS}
            />
          </div>

          {diffStats ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <ToolStat label="Total Days" value={diffStats.totalDays.toLocaleString()} sub={`${diffStats.weeks}w ${diffStats.remDays}d`} accent="copper" />
              <ToolStat
                label="Working Business Days"
                value={diffStats.tooWide ? "Range > 109y" : diffStats.businessDays.toLocaleString()}
                sub={diffStats.holidaysHit > 0 ? `Excl. ${diffStats.holidaysHit} holiday(s)` : "Mon–Fri"}
                accent="teal"
              />
              <ToolStat label="Calendar Span" value={diffStats.calendar} sub={diffStats.reversed ? "Start > End" : "Exact calendar"} />
              <ToolStat label="Weekend Days" value={diffStats.tooWide ? "—" : diffStats.weekendDays.toLocaleString()} sub={`${diffStats.hours.toLocaleString()} hours`} />
            </div>
          ) : null}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className={LABEL_CLASS} htmlFor="da-base">Start Date</label>
              <input id="da-base" type="date" value={baseStr} onChange={(e) => setBaseStr(e.target.value)} className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="da-op">Operation</label>
              <select id="da-op" value={op} onChange={(e) => setOp(e.target.value as "add" | "sub")} className={INPUT_CLASS}>
                <option value="add">Add (+)</option>
                <option value="sub">Subtract (−)</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="da-amt">Amount</label>
              <input id="da-amt" type="number" min={0} max={10000} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="da-unit">Unit</label>
              <select id="da-unit" value={unit} onChange={(e) => setUnit(e.target.value as "days" | "business" | "weeks" | "months" | "years")} className={INPUT_CLASS}>
                <option value="days">Calendar Days</option>
                <option value="business">Business Days (Mon–Fri)</option>
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
                <option value="years">Years</option>
              </select>
            </div>
          </div>

          {addResult ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <ToolStat label="Resulting Date" value={addResult.readable} accent="copper" />
              <ToolStat label="ISO-8601" value={addResult.iso} accent="teal" />
              <ToolStat label="Calendar Delta" value={`${addResult.deltaDays >= 0 ? "+" : ""}${addResult.deltaDays} days`} />
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * 3. WORLD CLOCK, DST-AWARE TIME ZONE CONVERTER & MEETING PLANNER
 * ========================================================================= */
const TECH_ZONES = [
  { id: "Asia/Kolkata", city: "Gurugram / India (IST)" },
  { id: "UTC", city: "UTC (Coordinated)" },
  { id: "America/New_York", city: "New York (US East)" },
  { id: "America/Los_Angeles", city: "San Francisco (US West)" },
  { id: "Europe/London", city: "London (UK)" },
  { id: "Europe/Berlin", city: "Berlin (CET/CEST)" },
  { id: "Asia/Dubai", city: "Dubai (GST)" },
  { id: "Asia/Singapore", city: "Singapore (SGT)" },
  { id: "Asia/Tokyo", city: "Tokyo (JST)" },
  { id: "Australia/Sydney", city: "Sydney (AEST/AEDT)" },
];

function formatInZone(date: Date, timeZone: string) {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
  const datePart = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);
  const tzPart =
    new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "short" })
      .formatToParts(date)
      .find((p) => p.type === "timeZoneName")?.value || "";
  const hourNum = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", hour12: false }).format(date)
  );
  return { time, datePart, tzPart, hourNum };
}

function getZoneOffsetMinutes(date: Date, timeZone: string): number {
  const utcStr = date.toLocaleString("en-US", { timeZone: "UTC" });
  const tzStr = date.toLocaleString("en-US", { timeZone });
  return Math.round((new Date(tzStr).getTime() - new Date(utcStr).getTime()) / 60000);
}

function WorldClockTimezoneTool() {
  const [now, setNow] = useState(() => new Date());
  const [tab, setTab] = useState<"clocks" | "convert" | "meeting">("clocks");
  const [sourceZone, setSourceZone] = useState("Asia/Kolkata");
  const [sourceDateTime, setSourceDateTime] = useState(() => formatLocalInputDateTime(new Date()));
  const [meetingHour, setMeetingHour] = useState(18); // 18:00 IST default

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const convertedInstant = useMemo(() => {
    if (!sourceDateTime) return now;
    const [dPart, tPart] = sourceDateTime.split("T");
    if (!dPart || !tPart) return now;
    const [yr, mo, dy] = dPart.split("-").map(Number);
    const [hr, mn] = tPart.split(":").map(Number);
    const naiveUtc = new Date(Date.UTC(yr, mo - 1, dy, hr, mn, 0));
    const offsetMin = getZoneOffsetMinutes(naiveUtc, sourceZone);
    return new Date(naiveUtc.getTime() - offsetMin * 60_000);
  }, [sourceDateTime, sourceZone, now]);

  const meetingInstant = useMemo(() => {
    const today = new Date();
    const naiveUtc = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), meetingHour, 0, 0));
    const offsetMin = getZoneOffsetMinutes(naiveUtc, sourceZone);
    return new Date(naiveUtc.getTime() - offsetMin * 60_000);
  }, [meetingHour, sourceZone]);

  return (
    <div className="space-y-5">
      <ToolTabs
        tabs={[
          { id: "clocks", label: "Live World Clocks" },
          { id: "convert", label: "Convert Any Date/Time" },
          { id: "meeting", label: "Meeting Overlap Planner" },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === "clocks" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TECH_ZONES.map((z) => {
            const info = formatInZone(now, z.id);
            const isWork = info.hourNum >= 9 && info.hourNum < 18;
            return (
              <div key={z.id} className="rounded-xl border border-border-dark bg-charcoal p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-ink-light">{z.city}</p>
                  <p className="font-mono text-2xl font-semibold text-copper-light mt-1">{info.time}</p>
                  <p className="font-mono text-[11px] text-ink-light-muted mt-0.5">
                    {info.datePart} · {info.tzPart}
                  </p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full font-mono text-[10px] border ${
                    isWork
                      ? "border-teal-tech/40 bg-teal-tech/10 text-teal-tech"
                      : "border-border-dark bg-obsidian text-ink-light-muted"
                  }`}
                >
                  {isWork ? "Work Hrs" : "Off Hrs"}
                </span>
              </div>
            );
          })}
        </div>
      ) : tab === "convert" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS} htmlFor="tz-src">Source Time Zone</label>
              <select id="tz-src" value={sourceZone} onChange={(e) => setSourceZone(e.target.value)} className={INPUT_CLASS}>
                {TECH_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>{z.city} ({z.id})</option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="tz-dt">Date &amp; Time in Source Zone</label>
              <input id="tz-dt" type="datetime-local" value={sourceDateTime} onChange={(e) => setSourceDateTime(e.target.value)} className={INPUT_CLASS} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TECH_ZONES.map((z) => {
              const info = formatInZone(convertedInstant, z.id);
              return (
                <div key={z.id} className="rounded-xl border border-border-dark bg-obsidian p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs text-ink-light-muted">{z.city}</p>
                    <p className="font-mono text-base font-semibold text-ink-light mt-0.5">
                      {info.time.slice(0, 5)} <span className="text-xs text-copper-light font-normal">{info.tzPart}</span>
                    </p>
                  </div>
                  <span className="font-mono text-xs text-ink-light-muted">{info.datePart}</span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-border-dark bg-charcoal">
            <div>
              <label className={LABEL_CLASS} htmlFor="mp-base">Anchor Time Zone</label>
              <select id="mp-base" value={sourceZone} onChange={(e) => setSourceZone(e.target.value)} className={INPUT_CLASS}>
                {TECH_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>{z.city}</option>
                ))}
              </select>
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono text-ink-light-muted mb-1">
                <span>Proposed Meeting Hour (Anchor Zone)</span>
                <span className="text-copper-light">{String(meetingHour).padStart(2, "0")}:00</span>
              </div>
              <input
                type="range"
                min={0}
                max={23}
                value={meetingHour}
                onChange={(e) => setMeetingHour(Number(e.target.value))}
                className="w-full accent-copper mt-2"
              />
            </div>
          </div>

          <div className="space-y-2">
            {TECH_ZONES.slice(0, 7).map((z) => {
              const info = formatInZone(meetingInstant, z.id);
              const status =
                info.hourNum >= 9 && info.hourNum < 18
                  ? { label: "Ideal Business Hours", cls: "border-teal-tech/45 bg-teal-tech/10 text-teal-tech" }
                  : info.hourNum >= 7 && info.hourNum < 21
                    ? { label: "Stretch Window", cls: "border-copper/40 bg-copper/10 text-copper-light" }
                    : { label: "Night / Sleeping", cls: "border-border-dark bg-obsidian text-ink-light-muted" };
              return (
                <div key={z.id} className="rounded-xl border border-border-dark bg-charcoal px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-ink-light">{z.city}</p>
                    <p className="font-mono text-xs text-ink-light-muted">{info.datePart} · {info.tzPart}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-lg font-semibold text-ink-light">{info.time.slice(0, 5)}</span>
                    <span className={`px-2.5 py-1 rounded-full border font-mono text-[10px] ${status.cls}`}>
                      {status.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * 4. COUNTDOWN CALCULATOR
 * ========================================================================= */
function CountdownCalculatorTool() {
  const [label, setLabel] = useState("Product Launch");
  const [target, setTarget] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    d.setHours(9, 0, 0, 0);
    return formatLocalInputDateTime(d);
  });
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const stats = useMemo(() => {
    const t = new Date(target).getTime();
    if (Number.isNaN(t)) return null;
    const rawDiff = t - nowMs;
    const isPast = rawDiff < 0;
    const abs = Math.abs(rawDiff);
    const days = Math.floor(abs / 86_400_000);
    const hours = Math.floor((abs % 86_400_000) / 3_600_000);
    const minutes = Math.floor((abs % 3_600_000) / 60_000);
    const seconds = Math.floor((abs % 60_000) / 1000);
    return { isPast, days, hours, minutes, seconds, totalHours: Math.floor(abs / 3_600_000) };
  }, [target, nowMs]);

  const setPresetDays = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    d.setHours(9, 0, 0, 0);
    setTarget(formatLocalInputDateTime(d));
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_CLASS} htmlFor="cd-label">Event Label</label>
          <input id="cd-label" value={label} onChange={(e) => setLabel(e.target.value)} className={INPUT_CLASS} />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="cd-target">Target Date &amp; Time</label>
          <input id="cd-target" type="datetime-local" value={target} onChange={(e) => setTarget(e.target.value)} className={INPUT_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <ToolButton variant="secondary" onClick={() => setPresetDays(1)} className="text-xs px-3 py-1.5">Tomorrow</ToolButton>
        <ToolButton variant="secondary" onClick={() => setPresetDays(7)} className="text-xs px-3 py-1.5">+7 Days</ToolButton>
        <ToolButton variant="secondary" onClick={() => setPresetDays(30)} className="text-xs px-3 py-1.5">+30 Days</ToolButton>
        <ToolButton
          variant="secondary"
          onClick={() => {
            const nextYr = new Date().getFullYear() + 1;
            setTarget(`${nextYr}-01-01T00:00`);
            setLabel(`New Year ${nextYr}`);
          }}
          className="text-xs px-3 py-1.5"
        >
          Next New Year
        </ToolButton>
      </div>

      {stats ? (
        <div className="rounded-2xl border border-border-dark bg-obsidian p-6 space-y-5 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-copper">
            {stats.isPast ? `Time Elapsed Since ${label || "Event"}` : `Countdown to ${label || "Event"}`}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <ToolStat label="Days" value={stats.days} accent="copper" />
            <ToolStat label="Hours" value={String(stats.hours).padStart(2, "0")} accent="teal" />
            <ToolStat label="Minutes" value={String(stats.minutes).padStart(2, "0")} />
            <ToolStat label="Seconds" value={String(stats.seconds).padStart(2, "0")} />
          </div>
          <p className="font-mono text-xs text-ink-light-muted">
            Total equivalent: {stats.totalHours.toLocaleString()} hours
          </p>
        </div>
      ) : null}
    </div>
  );
}

/* =========================================================================
 * 5. STOPWATCH & COUNTDOWN TIMER (Drift-free + Web Audio Chime)
 * ========================================================================= */
function formatMsClock(ms: number): string {
  const safe = Math.max(0, Math.floor(ms));
  const hrs = Math.floor(safe / 3_600_000);
  const mins = Math.floor((safe % 3_600_000) / 60_000);
  const secs = Math.floor((safe % 60_000) / 1000);
  const cs = Math.floor((safe % 1000) / 10);
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + idx * 0.16 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.16 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.16);
      osc.stop(ctx.currentTime + idx * 0.16 + 0.6);
    });
  } catch {
    // AudioContext blocked or unsupported
  }
}

function StopwatchTimerTool() {
  const [tab, setTab] = useState<"stopwatch" | "timer">("stopwatch");

  // Stopwatch state
  const [swRunning, setSwRunning] = useState(false);
  const [swElapsed, setSwElapsed] = useState(0);
  const [laps, setLaps] = useState<{ lap: number; split: number; total: number }[]>([]);
  const swStartRef = useRef<number>(0);

  // Timer state
  const [timerMins, setTimerMins] = useState(25);
  const [timerSecs, setTimerSecs] = useState(0);
  const [timerTotalMs, setTimerTotalMs] = useState(25 * 60_000);
  const [timerRemainMs, setTimerRemainMs] = useState(25 * 60_000);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerDone, setTimerDone] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const timerEndRef = useRef<number>(0);

  useEffect(() => {
    if (!swRunning) return;
    swStartRef.current = Date.now() - swElapsed;
    const id = setInterval(() => {
      setSwElapsed(Date.now() - swStartRef.current);
    }, 37);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [swRunning]);

  useEffect(() => {
    if (!timerRunning) return;
    timerEndRef.current = Date.now() + timerRemainMs;
    const id = setInterval(() => {
      const rem = timerEndRef.current - Date.now();
      if (rem <= 0) {
        setTimerRemainMs(0);
        setTimerRunning(false);
        setTimerDone(true);
        if (soundOn) playGentleChime();
      } else {
        setTimerRemainMs(rem);
      }
    }, 100);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerRunning, soundOn]);

  const recordLap = () => {
    const prevTotal = laps.length > 0 ? laps[0].total : 0;
    const next = { lap: laps.length + 1, split: swElapsed - prevTotal, total: swElapsed };
    setLaps((prev) => [next, ...prev]);
    trackToolEvent("tool_use", { tool_slug: "stopwatch-timer", tool_category: "date-time-tools", action_label: "lap" });
  };

  const lapsCsv = useMemo(() => {
    if (!laps.length) return "";
    return ["Lap,Split,Total", ...[...laps].reverse().map((l) => `${l.lap},${formatMsClock(l.split)},${formatMsClock(l.total)}`)].join("\n");
  }, [laps]);

  const setTimerPreset = (m: number) => {
    setTimerRunning(false);
    setTimerDone(false);
    setTimerMins(m);
    setTimerSecs(0);
    setTimerTotalMs(m * 60_000);
    setTimerRemainMs(m * 60_000);
  };

  const timerProgress = timerTotalMs > 0 ? Math.min(100, Math.max(0, (timerRemainMs / timerTotalMs) * 100)) : 0;

  return (
    <div className="space-y-5">
      <ToolTabs
        tabs={[
          { id: "stopwatch", label: "Stopwatch & Laps" },
          { id: "timer", label: "Focus / Pomodoro Timer" },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === "stopwatch" ? (
        <div className="space-y-5">
          <div className="rounded-2xl border border-border-dark bg-obsidian p-6 sm:p-8 text-center space-y-5">
            <p className="font-mono text-4xl sm:text-6xl font-semibold tracking-tight text-ink-light tabular-nums">
              {formatMsClock(swElapsed)}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <ToolButton onClick={() => setSwRunning((r) => !r)}>
                {swRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{swRunning ? "Pause" : swElapsed > 0 ? "Resume" : "Start"}</span>
              </ToolButton>
              <ToolButton variant="secondary" disabled={!swRunning} onClick={recordLap}>
                Record Lap
              </ToolButton>
              <ResetButton
                onClick={() => {
                  setSwRunning(false);
                  setSwElapsed(0);
                  setLaps([]);
                }}
              />
            </div>
          </div>

          {laps.length > 0 ? (
            <div className="rounded-xl border border-border-dark bg-charcoal overflow-hidden">
              <div className="px-4 py-3 border-b border-border-dark flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-ink-light">
                  Recorded Laps ({laps.length})
                </span>
                <DownloadButton content={lapsCsv} filename="stopwatch-laps.csv" mimeType="text/csv" label="Export CSV" toolSlug="stopwatch-timer" category="date-time-tools" />
              </div>
              <div className="max-h-60 overflow-y-auto divide-y divide-border-dark/60 font-mono text-xs">
                {laps.map((l) => (
                  <div key={l.lap} className="px-4 py-2.5 grid grid-cols-3">
                    <span className="text-copper-light">Lap #{l.lap}</span>
                    <span className="text-ink-light">+{formatMsClock(l.split)}</span>
                    <span className="text-ink-light-muted text-right">{formatMsClock(l.total)}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2 items-center">
            {[
              { label: "Pomodoro 25m", m: 25 },
              { label: "Short Break 5m", m: 5 },
              { label: "Standup 15m", m: 15 },
              { label: "Deep Work 50m", m: 50 },
            ].map((p) => (
              <ToolButton key={p.label} variant="secondary" onClick={() => setTimerPreset(p.m)} className="text-xs px-3 py-1.5">
                {p.label}
              </ToolButton>
            ))}
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-dark bg-charcoal text-xs text-ink-light-muted hover:text-ink-light cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5 text-teal-tech" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{soundOn ? "Chime On" : "Muted"}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-xs">
            <div>
              <label className={LABEL_CLASS} htmlFor="tm-m">Minutes</label>
              <input
                id="tm-m"
                type="number"
                min={0}
                max={300}
                disabled={timerRunning}
                value={timerMins}
                onChange={(e) => {
                  const m = Math.max(0, Number(e.target.value));
                  setTimerMins(m);
                  const ms = (m * 60 + timerSecs) * 1000;
                  setTimerTotalMs(ms);
                  setTimerRemainMs(ms);
                  setTimerDone(false);
                }}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS} htmlFor="tm-s">Seconds</label>
              <input
                id="tm-s"
                type="number"
                min={0}
                max={59}
                disabled={timerRunning}
                value={timerSecs}
                onChange={(e) => {
                  const s = Math.max(0, Math.min(59, Number(e.target.value)));
                  setTimerSecs(s);
                  const ms = (timerMins * 60 + s) * 1000;
                  setTimerTotalMs(ms);
                  setTimerRemainMs(ms);
                  setTimerDone(false);
                }}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          {timerDone ? <ToolAlert type="success" message="Timer completed! Take a quick breather or start your next sprint." /> : null}

          <div className="rounded-2xl border border-border-dark bg-obsidian p-6 sm:p-8 text-center space-y-5">
            <p className="font-mono text-4xl sm:text-6xl font-semibold text-copper-light tabular-nums">
              {formatMsClock(timerRemainMs).slice(0, 8)}
            </p>
            <div className="h-2 w-full rounded-full bg-charcoal overflow-hidden">
              <div className="h-full bg-copper transition-all duration-150" style={{ width: `${timerProgress}%` }} />
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <ToolButton
                disabled={timerRemainMs <= 0}
                onClick={() => {
                  setTimerDone(false);
                  setTimerRunning((r) => !r);
                }}
              >
                {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{timerRunning ? "Pause" : "Start Timer"}</span>
              </ToolButton>
              <ResetButton
                onClick={() => {
                  setTimerRunning(false);
                  setTimerDone(false);
                  const ms = (timerMins * 60 + timerSecs) * 1000;
                  setTimerTotalMs(ms);
                  setTimerRemainMs(ms);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * 6. ISO WEEK NUMBER, LEAP YEAR CHECKER & CALENDAR GENERATOR
 * ========================================================================= */
function isLeapYear(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

function getIsoWeekInfo(d: Date) {
  const target = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dayNr = (target.getUTCDay() + 6) % 7; // Mon=0..Sun=6
  target.setUTCDate(target.getUTCDate() - dayNr + 3); // Nearest Thursday
  const isoYear = target.getUTCFullYear();
  const firstThursday = new Date(Date.UTC(isoYear, 0, 4));
  const diff = target.getTime() - firstThursday.getTime();
  const week = 1 + Math.round(diff / (7 * 86_400_000));
  const startOfYear = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const dayOfYear = Math.floor((d.getTime() - startOfYear.getTime()) / 86_400_000) + 1;
  const totalYearDays = isLeapYear(d.getUTCFullYear()) ? 366 : 365;
  const quarter = Math.floor(d.getUTCMonth() / 3) + 1;
  return { isoYear, week, dayOfYear, remaining: totalYearDays - dayOfYear, quarter };
}

function WeekNumberLeapYearTool() {
  const todayIso = useMemo(() => formatLocalInputDate(new Date()), []);
  const [dateStr, setDateStr] = useState(todayIso);
  const [leapYear, setLeapYear] = useState(() => new Date().getFullYear());
  const [calMonth, setCalMonth] = useState(() => new Date().getMonth());
  const [calYear, setCalYear] = useState(() => new Date().getFullYear());
  const [mondayFirst, setMondayFirst] = useState(true);

  const weekInfo = useMemo(() => {
    const d = parseIsoDateUtc(dateStr);
    return d ? getIsoWeekInfo(d) : null;
  }, [dateStr]);

  const leapDetails = useMemo(() => {
    const y = Math.round(leapYear);
    const leap = isLeapYear(y);
    const nextLeaps: number[] = [];
    for (let k = y + 1; nextLeaps.length < 5; k++) {
      if (isLeapYear(k)) nextLeaps.push(k);
    }
    return {
      y,
      leap,
      div4: y % 4 === 0,
      div100: y % 100 === 0,
      div400: y % 400 === 0,
      nextLeaps,
    };
  }, [leapYear]);

  const calWeeks = useMemo(() => {
    const first = new Date(Date.UTC(calYear, calMonth, 1));
    const daysInMonth = new Date(Date.UTC(calYear, calMonth + 1, 0)).getUTCDate();
    const startDow = mondayFirst ? (first.getUTCDay() + 6) % 7 : first.getUTCDay();
    const cells: (number | null)[] = Array(startDow).fill(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);

    const rows: { weekNum: number; days: (number | null)[] }[] = [];
    for (let i = 0; i < cells.length; i += 7) {
      const slice = cells.slice(i, i + 7);
      const firstValidDay = slice.find((x) => x !== null) || 1;
      const wNum = getIsoWeekInfo(new Date(Date.UTC(calYear, calMonth, firstValidDay))).week;
      rows.push({ weekNum: wNum, days: slice });
    }
    return rows;
  }, [calYear, calMonth, mondayFirst]);

  const dayHeaders = mondayFirst
    ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="space-y-6">
      {/* ISO Week */}
      <div className="space-y-4 rounded-xl border border-border-dark bg-charcoal/50 p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-base font-semibold text-ink-light">ISO-8601 Week Number Lookup</p>
            <p className="text-xs text-ink-light-muted mt-0.5">Week 1 is the first week containing a Thursday.</p>
          </div>
          <div className="w-48">
            <label className={LABEL_CLASS} htmlFor="wk-dt">Select Date</label>
            <input id="wk-dt" type="date" value={dateStr} onChange={(e) => setDateStr(e.target.value)} className={INPUT_CLASS} />
          </div>
        </div>
        {weekInfo ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <ToolStat label="ISO Week" value={`${weekInfo.isoYear}-W${String(weekInfo.week).padStart(2, "0")}`} sub={`Week ${weekInfo.week}`} accent="copper" />
            <ToolStat label="Day of Year" value={weekInfo.dayOfYear} sub={`${weekInfo.remaining} days remaining`} accent="teal" />
            <ToolStat label="Quarter" value={`Q${weekInfo.quarter}`} />
            <ToolStat label="Year Type" value={isLeapYear(Number(dateStr.slice(0, 4))) ? "Leap (366d)" : "Common (365d)"} />
          </div>
        ) : null}
      </div>

      {/* Leap Year Checker */}
      <div className="space-y-4 rounded-xl border border-border-dark bg-charcoal/50 p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-base font-semibold text-ink-light">Leap Year Checker (4 / 100 / 400 Rule)</p>
            <p className="text-xs text-ink-light-muted mt-0.5">
              Next leap years after {leapDetails.y}: {leapDetails.nextLeaps.join(", ")}
            </p>
          </div>
          <div className="w-36">
            <label className={LABEL_CLASS} htmlFor="ly-in">Year</label>
            <input id="ly-in" type="number" min={1} max={9999} value={leapYear} onChange={(e) => setLeapYear(Number(e.target.value))} className={INPUT_CLASS} />
          </div>
        </div>
        <ToolAlert
          type={leapDetails.leap ? "success" : "info"}
          message={`${leapDetails.y} is ${leapDetails.leap ? "a LEAP YEAR (366 days — Feb has 29 days)" : "NOT a leap year (365 days)"}. Divisible by 4: ${leapDetails.div4 ? "Yes" : "No"} · Divisible by 100: ${leapDetails.div100 ? "Yes" : "No"} · Divisible by 400: ${leapDetails.div400 ? "Yes" : "No"}.`}
        />
      </div>

      {/* Interactive Calendar */}
      <div className="space-y-4 rounded-xl border border-border-dark bg-charcoal/50 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-base font-semibold text-ink-light">Monthly Calendar</p>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Calendar month"
              value={calMonth}
              onChange={(e) => setCalMonth(Number(e.target.value))}
              className="px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light"
            >
              {["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].map((m, idx) => (
                <option key={m} value={idx}>{m}</option>
              ))}
            </select>
            <input
              aria-label="Calendar year"
              type="number"
              min={1900}
              max={2200}
              value={calYear}
              onChange={(e) => setCalYear(Number(e.target.value))}
              className="w-24 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light"
            />
            <button
              type="button"
              onClick={() => setMondayFirst((m) => !m)}
              className="px-3 py-2 rounded-xl border border-border-dark bg-obsidian text-xs font-mono text-ink-light-muted hover:text-copper-light cursor-pointer"
            >
              Start: {mondayFirst ? "Mon" : "Sun"}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-center border-collapse text-xs font-mono">
            <thead>
              <tr className="border-b border-border-dark text-ink-light-muted">
                <th className="py-2 px-2 text-copper/80">Wk</th>
                {dayHeaders.map((h) => (
                  <th key={h} className="py-2 px-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-dark/40">
              {calWeeks.map((row, rIdx) => (
                <tr key={rIdx}>
                  <td className="py-2.5 px-2 text-copper/80 bg-obsidian/50">W{String(row.weekNum).padStart(2, "0")}</td>
                  {row.days.map((day, dIdx) => {
                    const cellIso = day
                      ? `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                      : "";
                    const isToday = cellIso === todayIso;
                    return (
                      <td key={dIdx} className="py-2.5 px-2">
                        {day ? (
                          <span
                            className={`inline-flex items-center justify-center w-8 h-8 rounded-lg ${
                              isToday
                                ? "bg-copper text-obsidian font-bold"
                                : "text-ink-light hover:bg-obsidian"
                            }`}
                          >
                            {day}
                          </span>
                        ) : null}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * DISPATCHER
 * ========================================================================= */
export default function DateTimeTools({ slug }: { slug: string }) {
  switch (slug) {
    case "unix-timestamp-converter":
      return <UnixTimestampTool />;
    case "date-difference-calculator":
      return <DateDifferenceTool />;
    case "world-clock-timezone-converter":
      return <WorldClockTimezoneTool />;
    case "countdown-calculator":
      return <CountdownCalculatorTool />;
    case "stopwatch-timer":
      return <StopwatchTimerTool />;
    case "week-number-leap-year":
      return <WeekNumberLeapYearTool />;
    default:
      return <ToolAlert type="error" message={`Unknown date/time tool: ${slug}`} />;
  }
}
