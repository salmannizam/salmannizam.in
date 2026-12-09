"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import {
  CopyButton,
  INPUT_CLASS,
  LABEL_CLASS,
  ToolAlert,
  ToolButton,
  ToolStat,
  ToolTabs,
} from "@/features/tools/components/ToolWorkspaceUi";

function formatSmartNumber(n: number): string {
  if (!Number.isFinite(n)) return "—";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs >= 1e12 || abs < 1e-6) return n.toExponential(6).replace(/\.?0+e/, "e");
  return Number(n.toPrecision(10)).toLocaleString("en-US", { maximumFractionDigits: 8 });
}

/* =========================================================================
 * 1. UNIVERSAL UNIT CONVERTER (Length, Weight, Temp, Speed, Area, Volume)
 * ========================================================================= */
type UnitFamily = "length" | "weight" | "temperature" | "speed" | "area" | "volume";

interface LinearUnit {
  id: string;
  label: string;
  symbol: string;
  toBase: number; // multiply value by toBase -> SI base
}

const LINEAR_FAMILIES: Record<Exclude<UnitFamily, "temperature">, LinearUnit[]> = {
  length: [
    { id: "m", label: "Meter", symbol: "m", toBase: 1 },
    { id: "km", label: "Kilometer", symbol: "km", toBase: 1000 },
    { id: "cm", label: "Centimeter", symbol: "cm", toBase: 0.01 },
    { id: "mm", label: "Millimeter", symbol: "mm", toBase: 0.001 },
    { id: "in", label: "Inch", symbol: "in", toBase: 0.0254 },
    { id: "ft", label: "Foot", symbol: "ft", toBase: 0.3048 },
    { id: "yd", label: "Yard", symbol: "yd", toBase: 0.9144 },
    { id: "mi", label: "Mile", symbol: "mi", toBase: 1609.344 },
    { id: "nmi", label: "Nautical Mile", symbol: "nmi", toBase: 1852 },
  ],
  weight: [
    { id: "kg", label: "Kilogram", symbol: "kg", toBase: 1 },
    { id: "g", label: "Gram", symbol: "g", toBase: 0.001 },
    { id: "mg", label: "Milligram", symbol: "mg", toBase: 1e-6 },
    { id: "t", label: "Metric Tonne", symbol: "t", toBase: 1000 },
    { id: "lb", label: "Pound", symbol: "lb", toBase: 0.45359237 },
    { id: "oz", label: "Ounce", symbol: "oz", toBase: 0.028349523125 },
    { id: "st", label: "Stone (UK)", symbol: "st", toBase: 6.35029318 },
  ],
  speed: [
    { id: "kmh", label: "Kilometers / hour", symbol: "km/h", toBase: 1 / 3.6 },
    { id: "mph", label: "Miles / hour", symbol: "mph", toBase: 0.44704 },
    { id: "ms", label: "Meters / second", symbol: "m/s", toBase: 1 },
    { id: "kn", label: "Knots", symbol: "kn", toBase: 1852 / 3600 },
    { id: "fts", label: "Feet / second", symbol: "ft/s", toBase: 0.3048 },
  ],
  area: [
    { id: "sqm", label: "Square Meter", symbol: "m²", toBase: 1 },
    { id: "sqkm", label: "Square Kilometer", symbol: "km²", toBase: 1e6 },
    { id: "sqft", label: "Square Foot", symbol: "ft²", toBase: 0.09290304 },
    { id: "sqyd", label: "Square Yard", symbol: "yd²", toBase: 0.83612736 },
    { id: "acre", label: "Acre", symbol: "ac", toBase: 4046.8564224 },
    { id: "ha", label: "Hectare", symbol: "ha", toBase: 10000 },
    { id: "sqmi", label: "Square Mile", symbol: "mi²", toBase: 2589988.110336 },
  ],
  volume: [
    { id: "l", label: "Liter", symbol: "L", toBase: 1 },
    { id: "ml", label: "Milliliter", symbol: "mL", toBase: 0.001 },
    { id: "m3", label: "Cubic Meter", symbol: "m³", toBase: 1000 },
    { id: "usgal", label: "US Gallon", symbol: "gal (US)", toBase: 3.785411784 },
    { id: "ukgal", label: "UK Imperial Gallon", symbol: "gal (UK)", toBase: 4.54609 },
    { id: "cup", label: "US Cup", symbol: "cup", toBase: 0.2365882365 },
    { id: "floz", label: "US Fluid Ounce", symbol: "fl oz", toBase: 0.0295735295625 },
  ],
};

const TEMP_UNITS = [
  { id: "c", label: "Celsius", symbol: "°C" },
  { id: "f", label: "Fahrenheit", symbol: "°F" },
  { id: "k", label: "Kelvin", symbol: "K" },
  { id: "r", label: "Rankine", symbol: "°R" },
];

function convertTemp(val: number, from: string, to: string): number {
  let c = val;
  if (from === "f") c = ((val - 32) * 5) / 9;
  else if (from === "k") c = val - 273.15;
  else if (from === "r") c = ((val - 491.67) * 5) / 9;

  if (to === "c") return c;
  if (to === "f") return (c * 9) / 5 + 32;
  if (to === "k") return c + 273.15;
  return ((c + 273.15) * 9) / 5;
}

function UnitConverterTool() {
  const [family, setFamily] = useState<UnitFamily>("length");
  const [valStr, setValStr] = useState("100");
  const [fromId, setFromId] = useState("cm");
  const [toId, setToId] = useState("in");

  const switchFamily = (next: UnitFamily) => {
    setFamily(next);
    if (next === "temperature") {
      setFromId("c");
      setToId("f");
      setValStr("25");
    } else {
      const list = LINEAR_FAMILIES[next];
      setFromId(list[0].id);
      setToId(list[1]?.id || list[0].id);
      setValStr("1");
    }
  };

  const units = family === "temperature" ? TEMP_UNITS : LINEAR_FAMILIES[family];
  const val = Number(valStr);

  const computed = useMemo(() => {
    if (!Number.isFinite(val)) return { result: NaN, all: [] as { id: string; label: string; symbol: string; value: number }[] };
    if (family === "temperature") {
      return {
        result: convertTemp(val, fromId, toId),
        all: TEMP_UNITS.map((u) => ({ ...u, value: convertTemp(val, fromId, u.id) })),
      };
    }
    const list = LINEAR_FAMILIES[family];
    const fromU = list.find((u) => u.id === fromId) || list[0];
    const toU = list.find((u) => u.id === toId) || list[0];
    const baseVal = val * fromU.toBase;
    return {
      result: baseVal / toU.toBase,
      all: list.map((u) => ({ id: u.id, label: u.label, symbol: u.symbol, value: baseVal / u.toBase })),
    };
  }, [family, val, fromId, toId]);

  const toUnitObj = units.find((u) => u.id === toId) || units[0];

  return (
    <div className="space-y-5">
      <ToolTabs
        tabs={[
          { id: "length", label: "Length" },
          { id: "weight", label: "Weight" },
          { id: "temperature", label: "Temperature" },
          { id: "speed", label: "Speed" },
          { id: "area", label: "Area" },
          { id: "volume", label: "Volume" },
        ]}
        value={family}
        onChange={switchFamily}
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        <div className="md:col-span-4">
          <label className={LABEL_CLASS} htmlFor="uc-val">Value</label>
          <input id="uc-val" type="number" step="any" value={valStr} onChange={(e) => setValStr(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div className="md:col-span-3">
          <label className={LABEL_CLASS} htmlFor="uc-from">From</label>
          <select id="uc-from" value={fromId} onChange={(e) => setFromId(e.target.value)} className={INPUT_CLASS}>
            {units.map((u) => (
              <option key={u.id} value={u.id}>{u.label} ({u.symbol})</option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2 flex justify-center">
          <ToolButton
            variant="secondary"
            onClick={() => {
              const t = fromId;
              setFromId(toId);
              setToId(t);
            }}
            className="w-full"
            title="Swap units"
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span>Swap</span>
          </ToolButton>
        </div>
        <div className="md:col-span-3">
          <label className={LABEL_CLASS} htmlFor="uc-to">To</label>
          <select id="uc-to" value={toId} onChange={(e) => setToId(e.target.value)} className={INPUT_CLASS}>
            {units.map((u) => (
              <option key={u.id} value={u.id}>{u.label} ({u.symbol})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="rounded-2xl border border-copper/35 bg-obsidian p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-copper">Converted Result</p>
          <p className="font-display text-3xl sm:text-4xl font-semibold text-ink-light mt-1">
            {formatSmartNumber(computed.result)}{" "}
            <span className="text-lg font-mono text-copper-light">{toUnitObj?.symbol}</span>
          </p>
        </div>
        <CopyButton
          text={`${formatSmartNumber(computed.result)} ${toUnitObj?.symbol || ""}`.trim()}
          label="Copy Result"
          toolSlug="unit-converter"
          category="converters"
        />
      </div>

      <div className="space-y-2">
        <p className={LABEL_CLASS}>All Equivalent Units ({family})</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {computed.all.map((row) => (
            <div key={row.id} className="rounded-xl border border-border-dark bg-charcoal px-3.5 py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs text-ink-light-muted">{row.label}</p>
                <p className="font-mono text-sm text-ink-light truncate">
                  {formatSmartNumber(row.value)} <span className="text-copper-light">{row.symbol}</span>
                </p>
              </div>
              <CopyButton text={String(row.value)} label="" toolSlug="unit-converter" category="converters" className="px-2 py-1.5 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * 2. DATA STORAGE CONVERTER (Decimal SI vs Binary IEC vs Bits)
 * ========================================================================= */
const STORAGE_UNITS = [
  { id: "b", label: "Bits (b)", group: "bits", bytes: 1 / 8 },
  { id: "Kb", label: "Kilobits (Kb)", group: "bits", bytes: 1000 / 8 },
  { id: "Mb", label: "Megabits (Mb)", group: "bits", bytes: 1e6 / 8 },
  { id: "Gb", label: "Gigabits (Gb)", group: "bits", bytes: 1e9 / 8 },
  { id: "B", label: "Bytes (B)", group: "si", bytes: 1 },
  { id: "KB", label: "Kilobytes (KB · 10³)", group: "si", bytes: 1e3 },
  { id: "MB", label: "Megabytes (MB · 10⁶)", group: "si", bytes: 1e6 },
  { id: "GB", label: "Gigabytes (GB · 10⁹)", group: "si", bytes: 1e9 },
  { id: "TB", label: "Terabytes (TB · 10¹²)", group: "si", bytes: 1e12 },
  { id: "PB", label: "Petabytes (PB · 10¹⁵)", group: "si", bytes: 1e15 },
  { id: "KiB", label: "Kibibytes (KiB · 2¹⁰)", group: "iec", bytes: 1024 },
  { id: "MiB", label: "Mebibytes (MiB · 2²⁰)", group: "iec", bytes: 1024 ** 2 },
  { id: "GiB", label: "Gibibytes (GiB · 2³⁰)", group: "iec", bytes: 1024 ** 3 },
  { id: "TiB", label: "Tebibytes (TiB · 2⁴⁰)", group: "iec", bytes: 1024 ** 4 },
  { id: "PiB", label: "Pebibytes (PiB · 2⁵⁰)", group: "iec", bytes: 1024 ** 5 },
] as const;

function DataStorageConverterTool() {
  const [valStr, setValStr] = useState("1");
  const [unitId, setUnitId] = useState<string>("TB");

  const baseBytes = useMemo(() => {
    const v = Number(valStr);
    const u = STORAGE_UNITS.find((x) => x.id === unitId) || STORAGE_UNITS[8];
    return Number.isFinite(v) ? v * u.bytes : NaN;
  }, [valStr, unitId]);

  const renderGroup = (title: string, sub: string, group: "si" | "iec" | "bits") => (
    <div className="rounded-xl border border-border-dark bg-charcoal p-4 space-y-3">
      <div>
        <p className="font-display text-sm font-semibold text-ink-light">{title}</p>
        <p className="text-[11px] text-ink-light-muted">{sub}</p>
      </div>
      <div className="divide-y divide-border-dark/60">
        {STORAGE_UNITS.filter((u) => u.group === group).map((u) => {
          const v = baseBytes / u.bytes;
          return (
            <div key={u.id} className="py-2 flex items-center justify-between gap-2 text-xs">
              <span className="text-ink-light-muted">{u.label}</span>
              <span className="font-mono text-ink-light font-medium">{formatSmartNumber(v)} {u.id}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_CLASS} htmlFor="ds-val">Quantity</label>
          <input id="ds-val" type="number" step="any" value={valStr} onChange={(e) => setValStr(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="ds-unit">Source Unit</label>
          <select id="ds-unit" value={unitId} onChange={(e) => setUnitId(e.target.value)} className={INPUT_CLASS}>
            {STORAGE_UNITS.map((u) => (
              <option key={u.id} value={u.id}>{u.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {renderGroup("Decimal SI (Base-1000)", "Used by SSDs, HDDs & cloud bills", "si")}
        {renderGroup("Binary IEC (Base-1024)", "Used by RAM, Linux & Windows", "iec")}
        {renderGroup("Bits & Throughput", "8 bits = 1 Byte (network Mbps)", "bits")}
      </div>
    </div>
  );
}

/* =========================================================================
 * 3. NUMBER SYSTEM CONVERTER (BigInt Arbitrary Precision)
 * ========================================================================= */
function parseBigIntRadix(raw: string, radix: number): bigint {
  let clean = raw.trim().replace(/[\s_,]/g, "");
  if (!clean) throw new Error("Enter an integer to convert.");
  let neg = false;
  if (clean.startsWith("-")) {
    neg = true;
    clean = clean.slice(1);
  } else if (clean.startsWith("+")) {
    clean = clean.slice(1);
  }
  if (radix === 16 && /^0x/i.test(clean)) clean = clean.slice(2);
  if (radix === 2 && /^0b/i.test(clean)) clean = clean.slice(2);
  if (radix === 8 && /^0o/i.test(clean)) clean = clean.slice(2);

  if (!clean) throw new Error("Missing digits after prefix.");

  const alphabet = "0123456789abcdefghijklmnopqrstuvwxyz";
  const rBig = BigInt(radix);
  let acc = BigInt(0);
  for (const ch of clean.toLowerCase()) {
    const digit = alphabet.indexOf(ch);
    if (digit < 0 || digit >= radix) {
      throw new Error(`Invalid character "${ch}" for Base-${radix}.`);
    }
    acc = acc * rBig + BigInt(digit);
  }
  return neg ? -acc : acc;
}

function groupNibbles(bin: string): string {
  const neg = bin.startsWith("-");
  const body = neg ? bin.slice(1) : bin;
  const padLen = Math.ceil(body.length / 4) * 4;
  const padded = body.padStart(padLen, "0");
  const grouped = padded.replace(/(.{4})/g, "$1 ").trim();
  return neg ? `-${grouped}` : grouped;
}

function NumberSystemConverterTool() {
  const [input, setInput] = useState("255");
  const [fromBase, setFromBase] = useState(10);
  const [customBase, setCustomBase] = useState(36);

  const parsed = useMemo(() => {
    try {
      const value = parseBigIntRadix(input, fromBase);
      const absBin = (value < BigInt(0) ? -value : value).toString(2);
      return {
        ok: true as const,
        binary: value.toString(2),
        binaryGrouped: groupNibbles(value.toString(2)),
        octal: value.toString(8),
        decimal: value.toString(10),
        hex: value.toString(16).toUpperCase(),
        custom: value.toString(Math.max(2, Math.min(36, customBase))).toUpperCase(),
        bits: absBin === "0" ? 1 : absBin.length,
      };
    } catch (e) {
      return { ok: false as const, error: e instanceof Error ? e.message : "Invalid integer." };
    }
  }, [input, fromBase, customBase]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
        <div className="sm:col-span-6">
          <label className={LABEL_CLASS} htmlFor="ns-in">Integer Input (BigInt Precision)</label>
          <input id="ns-in" value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. FF, 101101, 18446744073709551615" className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div className="sm:col-span-3">
          <label className={LABEL_CLASS} htmlFor="ns-from">Input Base</label>
          <select id="ns-from" value={fromBase} onChange={(e) => setFromBase(Number(e.target.value))} className={INPUT_CLASS}>
            <option value={2}>Binary (Base 2)</option>
            <option value={8}>Octal (Base 8)</option>
            <option value={10}>Decimal (Base 10)</option>
            <option value={16}>Hexadecimal (Base 16)</option>
            <option value={36}>Base 36</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <label className={LABEL_CLASS} htmlFor="ns-cust">Custom Radix (2–36)</label>
          <input id="ns-cust" type="number" min={2} max={36} value={customBase} onChange={(e) => setCustomBase(Math.max(2, Math.min(36, Number(e.target.value) || 2)))} className={INPUT_CLASS} />
        </div>
      </div>

      {!parsed.ok ? (
        <ToolAlert type="error" message={parsed.error} />
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <ToolStat label="Bit Width" value={`${parsed.bits}-bit`} accent="copper" />
            <ToolStat label="Hex Prefix" value={`0x${parsed.hex.slice(0, 12)}${parsed.hex.length > 12 ? "…" : ""}`} accent="teal" />
            <ToolStat label="Octal Prefix" value={`0o${parsed.octal.slice(0, 12)}`} />
            <ToolStat label={`Base-${customBase}`} value={parsed.custom.slice(0, 14)} />
          </div>

          {[
            { label: "Decimal (Base 10)", val: parsed.decimal },
            { label: "Hexadecimal (Base 16)", val: parsed.hex },
            { label: "Binary (Base 2 — 4-bit nibbles)", val: parsed.binaryGrouped, copyVal: parsed.binary },
            { label: "Octal (Base 8)", val: parsed.octal },
            { label: `Custom Radix (Base ${customBase})`, val: parsed.custom },
          ].map((row) => (
            <div key={row.label} className="rounded-xl border border-border-dark bg-charcoal p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-light-muted">{row.label}</p>
                <p className="font-mono text-sm text-ink-light break-all mt-1">{row.val}</p>
              </div>
              <CopyButton text={row.copyVal ?? row.val} label="Copy" toolSlug="number-system-converter" category="converters" className="shrink-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * 4. PRESSURE, ENERGY & FUEL EFFICIENCY CONVERTER
 * ========================================================================= */
const PRESSURE_UNITS: LinearUnit[] = [
  { id: "pa", label: "Pascal", symbol: "Pa", toBase: 1 },
  { id: "kpa", label: "Kilopascal", symbol: "kPa", toBase: 1000 },
  { id: "bar", label: "Bar", symbol: "bar", toBase: 100000 },
  { id: "psi", label: "Pounds / sq inch", symbol: "PSI", toBase: 6894.757293168 },
  { id: "atm", label: "Standard Atmosphere", symbol: "atm", toBase: 101325 },
  { id: "mmhg", label: "Millimeters of Mercury", symbol: "mmHg", toBase: 133.322387415 },
];

const ENERGY_UNITS: LinearUnit[] = [
  { id: "j", label: "Joule", symbol: "J", toBase: 1 },
  { id: "kj", label: "Kilojoule", symbol: "kJ", toBase: 1000 },
  { id: "cal", label: "Calorie (thermochemical)", symbol: "cal", toBase: 4.184 },
  { id: "kcal", label: "Kilocalorie (Food Cal)", symbol: "kcal", toBase: 4184 },
  { id: "wh", label: "Watt-hour", symbol: "Wh", toBase: 3600 },
  { id: "kwh", label: "Kilowatt-hour", symbol: "kWh", toBase: 3_600_000 },
  { id: "btu", label: "British Thermal Unit", symbol: "BTU", toBase: 1055.05585262 },
];

const FUEL_UNITS = [
  { id: "kml", label: "Kilometers per Liter (India / Asia)", symbol: "km/L" },
  { id: "l100", label: "Liters per 100 km (Europe)", symbol: "L/100km" },
  { id: "mpgus", label: "Miles per Gallon (US)", symbol: "MPG (US)" },
  { id: "mpguk", label: "Miles per Gallon (UK Imperial)", symbol: "MPG (UK)" },
];

function fuelToKmPerL(val: number, unit: string): number {
  if (val <= 0) return NaN;
  if (unit === "kml") return val;
  if (unit === "l100") return 100 / val;
  if (unit === "mpgus") return val * (1.609344 / 3.785411784);
  return val * (1.609344 / 4.54609);
}

function kmPerLToFuel(kml: number, unit: string): number {
  if (!Number.isFinite(kml) || kml <= 0) return NaN;
  if (unit === "kml") return kml;
  if (unit === "l100") return 100 / kml;
  if (unit === "mpgus") return kml / (1.609344 / 3.785411784);
  return kml / (1.609344 / 4.54609);
}

function PressureEnergyFuelTool() {
  const [tab, setTab] = useState<"pressure" | "energy" | "fuel">("pressure");
  const [valStr, setValStr] = useState("35");
  const [unitId, setUnitId] = useState("psi");

  const switchTab = (next: "pressure" | "energy" | "fuel") => {
    setTab(next);
    if (next === "pressure") {
      setValStr("35");
      setUnitId("psi");
    } else if (next === "energy") {
      setValStr("1");
      setUnitId("kwh");
    } else {
      setValStr("18");
      setUnitId("kml");
    }
  };

  const val = Number(valStr);
  const rows = useMemo(() => {
    if (!Number.isFinite(val)) return [];
    if (tab === "fuel") {
      const kml = fuelToKmPerL(val, unitId);
      return FUEL_UNITS.map((u) => ({ ...u, value: kmPerLToFuel(kml, u.id) }));
    }
    const list = tab === "pressure" ? PRESSURE_UNITS : ENERGY_UNITS;
    const src = list.find((u) => u.id === unitId) || list[0];
    const base = val * src.toBase;
    return list.map((u) => ({ id: u.id, label: u.label, symbol: u.symbol, value: base / u.toBase }));
  }, [tab, val, unitId]);

  const currentUnits = tab === "pressure" ? PRESSURE_UNITS : tab === "energy" ? ENERGY_UNITS : FUEL_UNITS;

  return (
    <div className="space-y-5">
      <ToolTabs
        tabs={[
          { id: "pressure", label: "Pressure (PSI / bar / Pa)" },
          { id: "energy", label: "Energy (kWh / J / kcal)" },
          { id: "fuel", label: "Fuel Efficiency (km/L / MPG)" },
        ]}
        value={tab}
        onChange={switchTab}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_CLASS} htmlFor="pef-val">Value</label>
          <input id="pef-val" type="number" step="any" value={valStr} onChange={(e) => setValStr(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS} htmlFor="pef-u">Source Unit</label>
          <select id="pef-u" value={unitId} onChange={(e) => setUnitId(e.target.value)} className={INPUT_CLASS}>
            {currentUnits.map((u) => (
              <option key={u.id} value={u.id}>{u.label} ({u.symbol})</option>
            ))}
          </select>
        </div>
      </div>

      {tab === "fuel" && val <= 0 ? (
        <ToolAlert type="error" message="Enter a positive fuel efficiency value greater than zero." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {rows.map((r) => (
            <div key={r.id} className="rounded-xl border border-border-dark bg-charcoal p-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs text-ink-light-muted">{r.label}</p>
                <p className="font-mono text-lg font-semibold text-ink-light mt-1">
                  {formatSmartNumber(r.value)} <span className="text-xs text-copper-light">{r.symbol}</span>
                </p>
              </div>
              <CopyButton text={`${formatSmartNumber(r.value)} ${r.symbol}`} label="" toolSlug="pressure-energy-fuel-converter" category="converters" className="px-2 py-1.5" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
 * DISPATCHER
 * ========================================================================= */
export default function ConverterTools({ slug }: { slug: string }) {
  switch (slug) {
    case "unit-converter":
      return <UnitConverterTool />;
    case "data-storage-converter":
      return <DataStorageConverterTool />;
    case "number-system-converter":
      return <NumberSystemConverterTool />;
    case "pressure-energy-fuel-converter":
      return <PressureEnergyFuelTool />;
    default:
      return <ToolAlert type="error" message={`Unknown converter tool: ${slug}`} />;
  }
}
