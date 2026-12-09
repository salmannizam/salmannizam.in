"use client";

import { useMemo, useState } from "react";
import { Plus, RefreshCw, Trash2, Upload } from "lucide-react";
import {
  CopyButton,
  DownloadButton,
  INPUT_CLASS,
  LABEL_CLASS,
  MONO_TEXTAREA_CLASS,
  ResetButton,
  ToolAlert,
  ToolButton,
  ToolStat,
  ToolTabs,
} from "@/features/tools/components/ToolWorkspaceUi";
import { parseCsvRfc4180 } from "@/features/tools/components/engines/DeveloperDataTools";

export default function DatabaseTools({ slug }: { slug: string }) {
  switch (slug) {
    case "mongodb-query-builder":
      return <MongoQueryBuilderTool />;
    case "mongodb-objectid-inspector":
      return <MongoObjectIdTool />;
    case "sql-formatter":
      return <SqlFormatterTool />;
    case "sql-query-builder":
      return <SqlQueryBuilderTool />;
    case "csv-viewer":
      return <CsvViewerTool />;
    case "json-schema-generator":
      return <JsonSchemaTool />;
    case "dummy-data-generator":
      return <DummyDataGeneratorTool />;
    default:
      return null;
  }
}

/* -------------------------------------------------------------------------- */
/* 1. MongoDB Query Builder                                                   */
/* -------------------------------------------------------------------------- */
type MongoOp = "$eq" | "$ne" | "$gt" | "$gte" | "$lt" | "$lte" | "$in" | "$nin" | "$regex" | "$exists";
type MongoValType = "string" | "number" | "boolean" | "array" | "date";

interface MongoCondition {
  id: number;
  field: string;
  op: MongoOp;
  valType: MongoValType;
  value: string;
}

function castMongoValue(val: string, type: MongoValType, op: MongoOp): unknown {
  if (op === "$exists") return val.toLowerCase() !== "false";
  if (op === "$in" || op === "$nin" || type === "array") {
    return val
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => (/^-?\d+(\.\d+)?$/.test(s) ? Number(s) : s));
  }
  if (type === "number") return Number(val) || 0;
  if (type === "boolean") return val.toLowerCase() === "true";
  if (type === "date") return { $date: val || new Date().toISOString() };
  return val;
}

function MongoQueryBuilderTool() {
  const [collection, setCollection] = useState("bookings");
  const [combinator, setCombinator] = useState<"$and" | "$or">("$and");
  const [sortField, setSortField] = useState("createdAt");
  const [sortDir, setSortDir] = useState<1 | -1>(-1);
  const [limit, setLimit] = useState(25);
  const [conditions, setConditions] = useState<MongoCondition[]>([
    { id: 1, field: "status", op: "$in", valType: "array", value: "confirmed, settled" },
    { id: 2, field: "amount", op: "$gte", valType: "number", value: "5000" },
    { id: 3, field: "customer.city", op: "$eq", valType: "string", value: "Gurugram" },
  ]);
  const [outTab, setOutTab] = useState<"filter" | "shell" | "mongoose">("filter");

  const filterObj = useMemo(() => {
    const clauses = conditions
      .filter((c) => c.field.trim())
      .map((c) => {
        const casted = castMongoValue(c.value, c.valType, c.op);
        if (c.op === "$eq") return { [c.field.trim()]: casted };
        if (c.op === "$regex") return { [c.field.trim()]: { $regex: String(c.value), $options: "i" } };
        return { [c.field.trim()]: { [c.op]: casted } };
      });
    if (clauses.length === 0) return {};
    if (clauses.length === 1) return clauses[0];
    if (combinator === "$and") {
      // Merge distinct keys cleanly when no key conflicts
      const merged: Record<string, unknown> = {};
      let conflict = false;
      for (const cl of clauses) {
        const k = Object.keys(cl)[0];
        if (k in merged) {
          conflict = true;
          break;
        }
        merged[k] = cl[k];
      }
      return conflict ? { $and: clauses } : merged;
    }
    return { $or: clauses };
  }, [conditions, combinator]);

  const output = useMemo(() => {
    const filterJson = JSON.stringify(filterObj, null, 2);
    if (outTab === "filter") return filterJson;
    const col = collection.trim() || "items";
    const sortPart = sortField.trim() ? `.sort({ ${JSON.stringify(sortField.trim())}: ${sortDir} })` : "";
    const limitPart = limit > 0 ? `.limit(${limit})` : "";
    if (outTab === "shell") {
      return `db.${col}.find(\n${filterJson}\n)${sortPart}${limitPart};`;
    }
    const modelName = col.charAt(0).toUpperCase() + col.slice(1).replace(/s$/, "");
    return `const docs = await ${modelName}.find(\n${filterJson}\n)${sortPart}${limitPart}.lean();`;
  }, [filterObj, outTab, collection, sortField, sortDir, limit]);

  const addCondition = () => {
    setConditions((prev) => [
      ...prev,
      { id: Date.now(), field: "", op: "$eq", valType: "string", value: "" },
    ]);
  };

  const updateCond = (id: number, patch: Partial<MongoCondition>) => {
    setConditions((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div>
          <label className={LABEL_CLASS}>Collection</label>
          <input value={collection} onChange={(e) => setCollection(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
        </div>
        <div>
          <label className={LABEL_CLASS}>Combine Conditions</label>
          <select value={combinator} onChange={(e) => setCombinator(e.target.value as "$and" | "$or")} className={`${INPUT_CLASS} font-mono`}>
            <option value="$and">Match ALL ($and)</option>
            <option value="$or">Match ANY ($or)</option>
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Sort Field</label>
          <input value={sortField} onChange={(e) => setSortField(e.target.value)} className={`${INPUT_CLASS} font-mono`} placeholder="createdAt" />
        </div>
        <div>
          <label className={LABEL_CLASS}>Sort Order</label>
          <select value={sortDir} onChange={(e) => setSortDir(Number(e.target.value) as 1 | -1)} className={`${INPUT_CLASS} font-mono`}>
            <option value={-1}>Descending (-1)</option>
            <option value={1}>Ascending (1)</option>
          </select>
        </div>
        <div>
          <label className={LABEL_CLASS}>Limit</label>
          <input type="number" min={0} value={limit} onChange={(e) => setLimit(Number(e.target.value))} className={`${INPUT_CLASS} font-mono`} />
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <p className={LABEL_CLASS}>Filter Conditions (Supports nested dot notation like customer.city)</p>
          <ToolButton variant="secondary" onClick={addCondition}>
            <Plus className="w-3.5 h-3.5 text-copper" />
            <span>Add Condition</span>
          </ToolButton>
        </div>
        {conditions.map((c) => (
          <div key={c.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center p-3 rounded-xl border border-border-dark bg-charcoal">
            <input
              aria-label="Field name"
              value={c.field}
              onChange={(e) => updateCond(c.id, { field: e.target.value })}
              placeholder="field.path"
              className={`${INPUT_CLASS} md:col-span-3 font-mono`}
            />
            <select
              aria-label="MongoDB operator"
              value={c.op}
              onChange={(e) => updateCond(c.id, { op: e.target.value as MongoOp })}
              className={`${INPUT_CLASS} md:col-span-2 font-mono`}
            >
              <option value="$eq">$eq (=)</option>
              <option value="$ne">$ne (!=)</option>
              <option value="$gt">$gt (&gt;)</option>
              <option value="$gte">$gte (&gt;=)</option>
              <option value="$lt">$lt (&lt;)</option>
              <option value="$lte">$lte (&lt;=)</option>
              <option value="$in">$in (list)</option>
              <option value="$nin">$nin (not in)</option>
              <option value="$regex">$regex (match)</option>
              <option value="$exists">$exists (bool)</option>
            </select>
            <select
              aria-label="Value type"
              value={c.valType}
              onChange={(e) => updateCond(c.id, { valType: e.target.value as MongoValType })}
              className={`${INPUT_CLASS} md:col-span-2 font-mono`}
            >
              <option value="string">String</option>
              <option value="number">Number</option>
              <option value="boolean">Boolean</option>
              <option value="array">Comma Array</option>
              <option value="date">ISO Date</option>
            </select>
            <input
              aria-label="Condition value"
              value={c.value}
              onChange={(e) => updateCond(c.id, { value: e.target.value })}
              placeholder={c.op === "$in" ? "a, b, c" : "value"}
              className={`${INPUT_CLASS} md:col-span-4 font-mono`}
            />
            <button
              type="button"
              onClick={() => setConditions((prev) => prev.filter((x) => x.id !== c.id))}
              aria-label="Remove condition"
              className="md:col-span-1 h-10 rounded-xl border border-border-dark bg-obsidian text-ink-light-muted hover:text-red-400 flex items-center justify-center cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToolTabs
            value={outTab}
            onChange={setOutTab}
            tabs={[
              { id: "filter", label: "Filter JSON" },
              { id: "shell", label: "mongosh Query" },
              { id: "mongoose", label: "Mongoose Code" },
            ]}
          />
          <CopyButton text={output} label="Copy Query" toolSlug="mongodb-query-builder" category="database-tools" />
        </div>
        <textarea rows={10} readOnly value={output} className={MONO_TEXTAREA_CLASS} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. MongoDB ObjectId Inspector & Generator                                  */
/* -------------------------------------------------------------------------- */
function buildObjectIdFromDate(date: Date, zeroRandom: boolean): string {
  const sec = Math.floor(date.getTime() / 1000);
  const timeHex = Math.max(0, sec).toString(16).padStart(8, "0");
  if (zeroRandom) return `${timeHex}0000000000000000`;
  const rand = new Uint8Array(8);
  crypto.getRandomValues(rand);
  return timeHex + Array.from(rand, (b) => b.toString(16).padStart(2, "0")).join("");
}

function MongoObjectIdTool() {
  const [objectId, setObjectId] = useState("6756a8c04f1e2a9b3c0012ab");
  const [targetDate, setTargetDate] = useState(() => new Date().toISOString().slice(0, 16));
  const [zeroPad, setZeroPad] = useState(true);

  const inspected = useMemo(() => {
    const clean = objectId.trim().replace(/^ObjectId\(["']?|["']?\)$/gi, "");
    if (!/^[0-9a-fA-F]{24}$/.test(clean)) {
      return { ok: false as const, error: "A valid MongoDB ObjectId must be exactly 24 hexadecimal characters." };
    }
    const tsSec = parseInt(clean.slice(0, 8), 16);
    const dt = new Date(tsSec * 1000);
    const ist = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(dt);
    return {
      ok: true as const,
      clean: clean.toLowerCase(),
      tsHex: clean.slice(0, 8),
      randomHex: clean.slice(8, 18),
      counterHex: clean.slice(18, 24),
      counterDec: parseInt(clean.slice(18, 24), 16),
      tsSec,
      iso: dt.toISOString(),
      ist: `${ist} IST`,
    };
  }, [objectId]);

  const generated = useMemo(() => {
    const d = new Date(targetDate);
    if (Number.isNaN(d.getTime())) return "";
    return buildObjectIdFromDate(d, zeroPad);
  }, [targetDate, zeroPad]);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[260px]">
            <label htmlFor="oid-in" className={LABEL_CLASS}>Inspect MongoDB ObjectId (24-Hex)</label>
            <input id="oid-in" value={objectId} onChange={(e) => setObjectId(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
          </div>
          <ToolButton variant="secondary" onClick={() => setObjectId(buildObjectIdFromDate(new Date(), false))}>
            <RefreshCw className="w-3.5 h-3.5 text-copper" />
            <span>Generate Fresh ID</span>
          </ToolButton>
        </div>

        {!inspected.ok ? (
          <ToolAlert type="error" message={inspected.error} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <ToolStat label="UTC Timestamp (ISO-8601)" value={inspected.iso} accent="copper" />
            <ToolStat label="India Time (IST)" value={inspected.ist} accent="teal" />
            <ToolStat label="Unix Epoch Seconds" value={inspected.tsSec} sub={`Hex: 0x${inspected.tsHex}`} />
            <ToolStat label="Process + Counter" value={`#${inspected.counterDec}`} sub={`Rand: ${inspected.randomHex} · Ctr: ${inspected.counterHex}`} />
          </div>
        )}
      </div>

      <div className="pt-5 border-t border-border-dark space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
          Synthesize ObjectId from Date (Ideal for `_id` Range Queries)
        </p>
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="oid-date" className={LABEL_CLASS}>Target Date &amp; Time</label>
            <input id="oid-date" type="datetime-local" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
          </div>
          <label className="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={zeroPad} onChange={(e) => setZeroPad(e.target.checked)} className="accent-[#D99B58]" />
            <span>Zero-Pad Trailing Bytes (Minimum Range Boundary)</span>
          </label>
        </div>
        {generated ? (
          <div className="p-4 rounded-xl border border-border-dark bg-obsidian flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <code className="font-mono text-sm text-teal-tech break-all">
              {`{ "_id": { "$gte": ObjectId("${generated}") } }`}
            </code>
            <CopyButton text={generated} label="Copy ObjectId" toolSlug="mongodb-objectid-inspector" category="database-tools" className="shrink-0" />
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. SQL Formatter & Minifier                                                */
/* -------------------------------------------------------------------------- */
const SQL_KEYWORDS = [
  "SELECT", "FROM", "WHERE", "INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN", "CROSS JOIN", "JOIN",
  "ON", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET", "UNION ALL", "UNION", "INSERT INTO", "VALUES",
  "UPDATE", "SET", "DELETE FROM", "CREATE TABLE", "WITH", "AS", "AND", "OR", "CASE", "WHEN", "THEN", "ELSE", "END",
];

function formatSqlQuery(raw: string, upperCase: boolean): string {
  let sql = raw.replace(/\s+/g, " ").trim();
  const majorClauses = ["SELECT", "FROM", "WHERE", "INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL OUTER JOIN", "JOIN", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET", "UNION ALL", "UNION", "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM"];
  for (const kw of SQL_KEYWORDS) {
    const rx = new RegExp(`\\b${kw.replace(/ /g, "\\s+")}\\b`, "gi");
    sql = sql.replace(rx, upperCase ? kw : kw.toLowerCase());
  }
  for (const clause of majorClauses) {
    const target = upperCase ? clause : clause.toLowerCase();
    const rx = new RegExp(`\\s+(${target.replace(/ /g, "\\s+")})\\b`, "g");
    sql = sql.replace(rx, `\n$1`);
  }
  sql = sql
    .replace(/\s+(AND|OR)\b/gi, (m, kw) => `\n  ${upperCase ? kw.toUpperCase() : kw.toLowerCase()}`)
    .replace(/,\s*/g, ",\n  ");
  return sql.trim();
}

const SAMPLE_SQL = `select u.id, u.full_name, u.email, count(o.id) as total_orders, sum(o.amount) as revenue from users u inner join orders o on o.user_id = u.id where u.active = true and o.status = 'paid' group by u.id, u.full_name, u.email order by revenue desc limit 20;`;

function SqlFormatterTool() {
  const [input, setInput] = useState(SAMPLE_SQL);
  const [mode, setMode] = useState<"format" | "minify">("format");
  const [upperCase, setUpperCase] = useState(true);

  const output = useMemo(() => {
    if (!input.trim()) return "";
    if (mode === "minify") return input.replace(/--.*$/gm, "").replace(/\s+/g, " ").trim();
    return formatSqlQuery(input, upperCase);
  }, [input, mode, upperCase]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <ToolTabs
            value={mode}
            onChange={setMode}
            tabs={[
              { id: "format", label: "Format SQL" },
              { id: "minify", label: "Minify SQL" },
            ]}
          />
          {mode === "format" ? (
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
              <input type="checkbox" checked={upperCase} onChange={(e) => setUpperCase(e.target.checked)} className="accent-[#D99B58]" />
              <span>UPPERCASE Keywords</span>
            </label>
          ) : null}
        </div>
        <div className="flex gap-2">
          <ToolButton variant="ghost" onClick={() => setInput(SAMPLE_SQL)}>Sample</ToolButton>
          <ResetButton onClick={() => setInput("")} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sqlf-in" className={LABEL_CLASS}>Input SQL</label>
          <textarea id="sqlf-in" rows={12} spellCheck={false} value={input} onChange={(e) => setInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
        </div>
        <div>
          <label htmlFor="sqlf-out" className={LABEL_CLASS}>Output SQL</label>
          <textarea id="sqlf-out" rows={12} readOnly spellCheck={false} value={output} className={MONO_TEXTAREA_CLASS} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={output} label="Copy SQL" toolSlug="sql-formatter" category="database-tools" />
        <DownloadButton content={output} filename="query.sql" toolSlug="sql-formatter" category="database-tools" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. SQL Query, INSERT & UPDATE Generator                                    */
/* -------------------------------------------------------------------------- */
function quoteSqlIdent(name: string, dialect: "postgres" | "mysql" | "sqlite"): string {
  const clean = name.replace(/[`"]/g, "");
  return dialect === "mysql" ? `\`${clean}\`` : `"${clean}"`;
}

function sqlLiteral(v: unknown): string {
  if (v === null || v === undefined) return "NULL";
  if (typeof v === "number") return Number.isFinite(v) ? String(v) : "NULL";
  if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
  const str = typeof v === "object" ? JSON.stringify(v) : String(v);
  return `'${str.replace(/'/g, "''")}'`;
}

function SqlQueryBuilderTool() {
  const [mode, setMode] = useState<"insert" | "update">("insert");
  const [dialect, setDialect] = useState<"postgres" | "mysql" | "sqlite">("postgres");
  const [table, setTable] = useState("users");
  const [jsonInput, setJsonInput] = useState(
    `[\n  { "id": 1, "name": "Salman Nizam", "role": "architect", "active": true },\n  { "id": 2, "name": "Aarav O'Connor", "role": "engineer", "active": true }\n]`
  );
  const [updateSet, setUpdateSet] = useState("role = 'lead_architect', active = true");
  const [updateWhere, setUpdateWhere] = useState("id = 1");

  const res = useMemo(() => {
    const tbl = quoteSqlIdent(table.trim() || "records", dialect);
    if (mode === "update") {
      return {
        ok: true as const,
        sql: `UPDATE ${tbl}\nSET ${updateSet.trim() || "updated_at = CURRENT_TIMESTAMP"}\nWHERE ${updateWhere.trim() || "id = 1"};`,
      };
    }
    try {
      const parsed = JSON.parse(jsonInput);
      const rows: Record<string, unknown>[] = Array.isArray(parsed) ? parsed : [parsed];
      if (!rows.length || typeof rows[0] !== "object" || !rows[0]) {
        return { ok: false as const, error: "Provide a JSON array of objects.", sql: "" };
      }
      const cols = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
      const colList = cols.map((c) => quoteSqlIdent(c, dialect)).join(", ");
      const valueTuples = rows.map(
        (r) => `  (${cols.map((c) => sqlLiteral(r[c])).join(", ")})`
      );
      return {
        ok: true as const,
        sql: `INSERT INTO ${tbl} (${colList})\nVALUES\n${valueTuples.join(",\n")};`,
      };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : "Invalid JSON", sql: "" };
    }
  }, [mode, dialect, table, jsonInput, updateSet, updateWhere]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <ToolTabs
          value={mode}
          onChange={setMode}
          tabs={[
            { id: "insert", label: "JSON → Bulk INSERT" },
            { id: "update", label: "UPDATE Statement Builder" },
          ]}
        />
        <div className="flex flex-wrap gap-3">
          <div>
            <label className={LABEL_CLASS}>Table Name</label>
            <input value={table} onChange={(e) => setTable(e.target.value)} className={`${INPUT_CLASS} w-40 font-mono`} />
          </div>
          <div>
            <label className={LABEL_CLASS}>SQL Dialect</label>
            <select value={dialect} onChange={(e) => setDialect(e.target.value as "postgres" | "mysql" | "sqlite")} className={`${INPUT_CLASS} w-40 font-mono`}>
              <option value="postgres">PostgreSQL</option>
              <option value="mysql">MySQL / MariaDB</option>
              <option value="sqlite">SQLite</option>
            </select>
          </div>
        </div>
      </div>

      {!res.ok ? <ToolAlert type="error" message={res.error} /> : null}

      {mode === "insert" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sqlb-json" className={LABEL_CLASS}>JSON Array of Rows</label>
            <textarea id="sqlb-json" rows={11} spellCheck={false} value={jsonInput} onChange={(e) => setJsonInput(e.target.value)} className={MONO_TEXTAREA_CLASS} />
          </div>
          <div>
            <label htmlFor="sqlb-out" className={LABEL_CLASS}>Generated SQL INSERT</label>
            <textarea id="sqlb-out" rows={11} readOnly spellCheck={false} value={res.sql} className={MONO_TEXTAREA_CLASS} />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>SET Assignments</label>
              <input value={updateSet} onChange={(e) => setUpdateSet(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
            </div>
            <div>
              <label className={LABEL_CLASS}>WHERE Filter (Required for safety)</label>
              <input value={updateWhere} onChange={(e) => setUpdateWhere(e.target.value)} className={`${INPUT_CLASS} font-mono`} />
            </div>
          </div>
          <textarea rows={6} readOnly value={res.sql} className={MONO_TEXTAREA_CLASS} />
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <CopyButton text={res.sql} label="Copy SQL" toolSlug="sql-query-builder" category="database-tools" />
        <DownloadButton content={res.sql} filename={`${table || "query"}.sql`} label="Download .sql" toolSlug="sql-query-builder" category="database-tools" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. CSV Viewer, Filter & Column Extractor                                   */
/* -------------------------------------------------------------------------- */
const SAMPLE_VIEWER_CSV = `id,name,department,city,salary_inr
1,Salman Nizam,Engineering,Gurugram,2800000
2,Rohan Verma,Backend,Bengaluru,2100000
3,Neha Kapoor,Product,Mumbai,2400000
4,Rohan Verma,Backend,Bengaluru,2100000
5,Kabir Singh,DevOps,Gurugram,2250000`;

function CsvViewerTool() {
  const [raw, setRaw] = useState(SAMPLE_VIEWER_CSV);
  const [search, setSearch] = useState("");
  const [dedupe, setDedupe] = useState(false);
  const [hiddenCols, setHiddenCols] = useState<Set<number>>(new Set());

  const parsed = useMemo(() => {
    const matrix = parseCsvRfc4180(raw, ",");
    if (!matrix.length) return { headers: [] as string[], rows: [] as string[][] };
    const headers = matrix[0];
    let rows = matrix.slice(1);
    if (dedupe) {
      const seen = new Set<string>();
      rows = rows.filter((r) => {
        const key = r.join("\u0000");
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
    const q = search.trim().toLowerCase();
    if (q) {
      rows = rows.filter((r) => r.some((cell) => cell.toLowerCase().includes(q)));
    }
    return { headers, rows };
  }, [raw, search, dedupe]);

  const activeColIndices = useMemo(
    () => parsed.headers.map((_, i) => i).filter((i) => !hiddenCols.has(i)),
    [parsed.headers, hiddenCols]
  );

  const exportedCsv = useMemo(() => {
    if (!activeColIndices.length) return "";
    const esc = (s: string) => (/[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
    const lines = [
      activeColIndices.map((i) => esc(parsed.headers[i] ?? "")).join(","),
      ...parsed.rows.map((r) => activeColIndices.map((i) => esc(r[i] ?? "")).join(",")),
    ];
    return lines.join("\n");
  }, [parsed, activeColIndices]);

  const toggleCol = (idx: number) => {
    setHiddenCols((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 10 * 1024 * 1024) return;
    setHiddenCols(new Set());
    setRaw(await file.text());
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-border-dark bg-charcoal text-xs font-medium text-ink-light hover:border-copper cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-copper" />
            <span>Open Local .csv</span>
            <input type="file" accept=".csv,text/csv" onChange={(e) => void handleFile(e)} className="hidden" />
          </label>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter rows..."
            className={`${INPUT_CLASS} w-48`}
          />
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border-dark bg-charcoal text-xs text-ink-light cursor-pointer">
            <input type="checkbox" checked={dedupe} onChange={(e) => setDedupe(e.target.checked)} className="accent-[#D99B58]" />
            <span>Remove Duplicate Rows</span>
          </label>
        </div>
        <div className="flex gap-2">
          <CopyButton text={exportedCsv} label="Copy Filtered CSV" toolSlug="csv-viewer" category="database-tools" />
          <DownloadButton content={exportedCsv} filename="filtered.csv" mimeType="text/csv" label="Export .csv" toolSlug="csv-viewer" category="database-tools" />
        </div>
      </div>

      <details className="rounded-xl border border-border-dark bg-charcoal p-3.5">
        <summary className="cursor-pointer font-mono text-xs uppercase tracking-wider text-copper-light">
          Edit / Paste Raw CSV Source
        </summary>
        <textarea rows={5} value={raw} onChange={(e) => setRaw(e.target.value)} className={`${MONO_TEXTAREA_CLASS} mt-3`} />
      </details>

      {parsed.headers.length > 0 ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-light-muted">Columns:</span>
            {parsed.headers.map((h, i) => (
              <button
                key={`${h}-${i}`}
                type="button"
                onClick={() => toggleCol(i)}
                className={`px-3 py-1 rounded-full font-mono text-xs border transition-colors cursor-pointer ${
                  !hiddenCols.has(i)
                    ? "bg-copper/15 border-copper/50 text-copper-light"
                    : "bg-charcoal border-border-dark text-ink-light-muted line-through"
                }`}
              >
                {h || `Col ${i + 1}`}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-border-dark bg-obsidian max-h-[420px]">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-charcoal text-copper-light sticky top-0 border-b border-border-dark">
                <tr>
                  {activeColIndices.map((i) => (
                    <th key={i} className="px-3.5 py-2.5 whitespace-nowrap">{parsed.headers[i]}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-dark/60 text-ink-light">
                {parsed.rows.slice(0, 500).map((row, ri) => (
                  <tr key={ri} className="hover:bg-charcoal/50">
                    {activeColIndices.map((ci) => (
                      <td key={ci} className="px-3.5 py-2 whitespace-nowrap">{row[ci] ?? ""}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-mono text-xs text-ink-light-muted">
            Showing {Math.min(500, parsed.rows.length)} of {parsed.rows.length} rows · {activeColIndices.length} selected columns
          </p>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. JSON Schema Generator & Validator                                       */
/* -------------------------------------------------------------------------- */
function inferJsonSchemaNode(value: unknown): Record<string, unknown> {
  if (value === null) return { type: "null" };
  if (Array.isArray(value)) {
    return {
      type: "array",
      items: value.length > 0 ? inferJsonSchemaNode(value[0]) : {},
    };
  }
  if (typeof value === "object") {
    const props: Record<string, unknown> = {};
    const keys = Object.keys(value as Record<string, unknown>);
    for (const k of keys) {
      props[k] = inferJsonSchemaNode((value as Record<string, unknown>)[k]);
    }
    return { type: "object", properties: props, required: keys };
  }
  if (typeof value === "number") return { type: Number.isInteger(value) ? "integer" : "number" };
  if (typeof value === "boolean") return { type: "boolean" };
  if (typeof value === "string") {
    const node: Record<string, unknown> = { type: "string" };
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) node.format = "email";
    else if (/^https?:\/\//.test(value)) node.format = "uri";
    else if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value)) node.format = "date-time";
    return node;
  }
  return {};
}

function validateAgainstSchema(
  data: unknown,
  schema: Record<string, unknown>,
  path = "$"
): string[] {
  const errors: string[] = [];
  const expectedType = schema.type;
  if (typeof expectedType === "string") {
    const actualType =
      data === null
        ? "null"
        : Array.isArray(data)
          ? "array"
          : typeof data === "number" && Number.isInteger(data)
            ? "integer"
            : typeof data;
    const match =
      expectedType === actualType || (expectedType === "number" && actualType === "integer");
    if (!match) {
      errors.push(`${path}: expected type "${expectedType}", got "${actualType}".`);
      return errors;
    }
  }
  if (Array.isArray(schema.enum) && !schema.enum.includes(data)) {
    errors.push(`${path}: value must be one of ${JSON.stringify(schema.enum)}.`);
  }
  if (typeof data === "string") {
    if (typeof schema.minLength === "number" && data.length < schema.minLength) {
      errors.push(`${path}: length ${data.length} is shorter than minLength ${schema.minLength}.`);
    }
    if (typeof schema.maxLength === "number" && data.length > schema.maxLength) {
      errors.push(`${path}: length ${data.length} exceeds maxLength ${schema.maxLength}.`);
    }
  }
  if (typeof data === "number") {
    if (typeof schema.minimum === "number" && data < schema.minimum) {
      errors.push(`${path}: ${data} is below minimum ${schema.minimum}.`);
    }
    if (typeof schema.maximum === "number" && data > schema.maximum) {
      errors.push(`${path}: ${data} exceeds maximum ${schema.maximum}.`);
    }
  }
  if (data && typeof data === "object" && !Array.isArray(data)) {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(schema.required)) {
      for (const req of schema.required) {
        if (typeof req === "string" && !(req in obj)) {
          errors.push(`${path}: missing required property "${req}".`);
        }
      }
    }
    if (schema.properties && typeof schema.properties === "object") {
      for (const [k, sub] of Object.entries(schema.properties as Record<string, Record<string, unknown>>)) {
        if (k in obj) {
          errors.push(...validateAgainstSchema(obj[k], sub, `${path}.${k}`));
        }
      }
    }
  }
  if (Array.isArray(data) && schema.items && typeof schema.items === "object") {
    data.forEach((item, idx) => {
      errors.push(...validateAgainstSchema(item, schema.items as Record<string, unknown>, `${path}[${idx}]`));
    });
  }
  return errors;
}

const SAMPLE_SCHEMA_DATA = `{\n  "id": 101,\n  "email": "salman.nizam@coderlala.com",\n  "role": "architect",\n  "active": true\n}`;

function JsonSchemaTool() {
  const [tab, setTab] = useState<"generate" | "validate">("generate");
  const [sampleJson, setSampleJson] = useState(SAMPLE_SCHEMA_DATA);
  const [schemaText, setSchemaText] = useState("");
  const [payloadText, setPayloadText] = useState(SAMPLE_SCHEMA_DATA);

  const generated = useMemo(() => {
    try {
      const parsed = JSON.parse(sampleJson);
      const schema = {
        $schema: "https://json-schema.org/draft/2020-12/schema",
        title: "GeneratedSchema",
        ...inferJsonSchemaNode(parsed),
      };
      return { ok: true as const, text: JSON.stringify(schema, null, 2) };
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : "Invalid JSON", text: "" };
    }
  }, [sampleJson]);

  const activeSchema = schemaText || generated.text;

  const validation = useMemo(() => {
    if (tab !== "validate") return null;
    try {
      const sObj = JSON.parse(activeSchema) as Record<string, unknown>;
      const dObj = JSON.parse(payloadText);
      const errs = validateAgainstSchema(dObj, sObj);
      return { ok: errs.length === 0, errors: errs };
    } catch (err) {
      return { ok: false, errors: [err instanceof Error ? err.message : "Invalid JSON syntax"] };
    }
  }, [tab, activeSchema, payloadText]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToolTabs
          value={tab}
          onChange={(t) => {
            if (t === "validate" && !schemaText && generated.ok) setSchemaText(generated.text);
            setTab(t);
          }}
          tabs={[
            { id: "generate", label: "Generate JSON Schema" },
            { id: "validate", label: "Validate JSON Against Schema" },
          ]}
        />
      </div>

      {tab === "generate" ? (
        <>
          {!generated.ok ? <ToolAlert type="error" message={generated.error} /> : null}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Sample JSON</label>
              <textarea rows={13} value={sampleJson} onChange={(e) => setSampleJson(e.target.value)} className={MONO_TEXTAREA_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Draft 2020-12 JSON Schema</label>
              <textarea rows={13} readOnly value={generated.text} className={MONO_TEXTAREA_CLASS} />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={generated.text} label="Copy Schema" toolSlug="json-schema-generator" category="database-tools" />
            <ToolButton
              variant="secondary"
              onClick={() => {
                setSchemaText(generated.text);
                setPayloadText(sampleJson);
                setTab("validate");
              }}
            >
              Test in Validator →
            </ToolButton>
          </div>
        </>
      ) : (
        <>
          {validation ? (
            validation.ok ? (
              <ToolAlert type="success" message="JSON payload satisfies all checked schema rules." />
            ) : (
              <ToolAlert type="error" message={validation.errors.join(" | ")} />
            )
          ) : null}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>JSON Schema</label>
              <textarea rows={13} value={activeSchema} onChange={(e) => setSchemaText(e.target.value)} className={MONO_TEXTAREA_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>JSON Payload to Validate</label>
              <textarea rows={13} value={payloadText} onChange={(e) => setPayloadText(e.target.value)} className={MONO_TEXTAREA_CLASS} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Dummy JSON / CSV / SQL Mock Data Generator                              */
/* -------------------------------------------------------------------------- */
const FIRST_NAMES = ["Aarav", "Priya", "Rohan", "Ananya", "Kabir", "Meera", "Vikram", "Zoya", "Arjun", "Diya", "Siddharth", "Neha"];
const LAST_NAMES = ["Sharma", "Verma", "Kapoor", "Mehta", "Nair", "Patel", "Rao", "Malhotra", "Joshi", "Khan", "Bose", "Iyer"];
const CITIES = ["Gurugram", "Bengaluru", "Mumbai", "Hyderabad", "Pune", "New Delhi", "Chennai", "London", "Singapore", "Austin"];
const COMPANIES = ["Northstar Systems", "CloudForge Labs", "Vertex Pay", "MetricPulse", "Kinetix Tech", "Orbit Travel", "ScaleGrid"];
const ROLES = ["engineer", "architect", "designer", "product_manager", "devops", "founder"];

type MockFieldType = "id" | "uuid" | "fullName" | "email" | "company" | "city" | "role" | "price" | "boolean" | "isoDate";

function generateMockRow(index: number, seed: number, fields: { name: string; type: MockFieldType }[]) {
  const h = (n: number) => Math.abs((index + 1) * 2654435761 + seed * 1013904223 + n * 1664525) >>> 0;
  const fn = FIRST_NAMES[h(1) % FIRST_NAMES.length];
  const ln = LAST_NAMES[h(2) % LAST_NAMES.length];
  const obj: Record<string, unknown> = {};

  for (const f of fields) {
    const key = f.name.trim() || f.type;
    switch (f.type) {
      case "id":
        obj[key] = index + 1;
        break;
      case "uuid": {
        const p = (k: number, len: number) => h(k).toString(16).padStart(len, "0").slice(0, len);
        obj[key] = `${p(3, 8)}-${p(4, 4)}-4${p(5, 3)}-a${p(6, 3)}-${p(7, 8)}${p(8, 4)}`;
        break;
      }
      case "fullName":
        obj[key] = `${fn} ${ln}`;
        break;
      case "email":
        obj[key] = `${fn.toLowerCase()}.${ln.toLowerCase()}${index + 1}@example.com`;
        break;
      case "company":
        obj[key] = COMPANIES[h(9) % COMPANIES.length];
        break;
      case "city":
        obj[key] = CITIES[h(10) % CITIES.length];
        break;
      case "role":
        obj[key] = ROLES[h(11) % ROLES.length];
        break;
      case "price":
        obj[key] = Number((((h(12) % 9500) + 499) / 10).toFixed(2));
        break;
      case "boolean":
        obj[key] = h(13) % 3 !== 0;
        break;
      case "isoDate": {
        const d = new Date(Date.now() - (h(14) % 365) * 86400000);
        obj[key] = d.toISOString();
        break;
      }
    }
  }
  return obj;
}

function DummyDataGeneratorTool() {
  const [rows, setRows] = useState(10);
  const [format, setFormat] = useState<"json" | "csv" | "sql">("json");
  const [seed, setSeed] = useState(1);
  const [fields, setFields] = useState<{ id: number; name: string; type: MockFieldType }[]>([
    { id: 1, name: "id", type: "id" },
    { id: 2, name: "fullName", type: "fullName" },
    { id: 3, name: "email", type: "email" },
    { id: 4, name: "city", type: "city" },
    { id: 5, name: "role", type: "role" },
    { id: 6, name: "active", type: "boolean" },
  ]);

  const output = useMemo(() => {
    const safeRows = Math.min(200, Math.max(1, rows));
    const records = Array.from({ length: safeRows }, (_, i) => generateMockRow(i, seed, fields));
    if (format === "json") return JSON.stringify(records, null, 2);
    const cols = fields.map((f) => f.name.trim() || f.type);
    if (format === "csv") {
      return [
        cols.join(","),
        ...records.map((r) => cols.map((c) => JSON.stringify(String(r[c] ?? ""))).join(",")),
      ].join("\n");
    }
    return `INSERT INTO mock_records (${cols.join(", ")})\nVALUES\n${records
      .map((r) => `  (${cols.map((c) => sqlLiteral(r[c])).join(", ")})`)
      .join(",\n")};`;
  }, [rows, format, seed, fields]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap items-end gap-3">
          <ToolTabs
            value={format}
            onChange={setFormat}
            tabs={[
              { id: "json", label: "JSON" },
              { id: "csv", label: "CSV" },
              { id: "sql", label: "SQL INSERT" },
            ]}
          />
          <div>
            <label className={LABEL_CLASS}>Rows (1–200)</label>
            <input type="number" min={1} max={200} value={rows} onChange={(e) => setRows(Number(e.target.value))} className={`${INPUT_CLASS} w-28 font-mono`} />
          </div>
          <ToolButton onClick={() => setSeed((s) => s + 1)}>
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Regenerate</span>
          </ToolButton>
        </div>
        <ToolButton
          variant="secondary"
          onClick={() => setFields((prev) => [...prev, { id: Date.now(), name: "company", type: "company" }])}
        >
          <Plus className="w-3.5 h-3.5 text-copper" />
          <span>Add Field</span>
        </ToolButton>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {fields.map((f) => (
          <div key={f.id} className="flex items-center gap-2 p-2.5 rounded-xl border border-border-dark bg-charcoal">
            <input
              value={f.name}
              onChange={(e) => setFields((prev) => prev.map((x) => (x.id === f.id ? { ...x, name: e.target.value } : x)))}
              className="w-1/2 px-2.5 py-1.5 rounded-lg border border-border-dark bg-obsidian font-mono text-xs text-ink-light"
            />
            <select
              value={f.type}
              onChange={(e) => setFields((prev) => prev.map((x) => (x.id === f.id ? { ...x, type: e.target.value as MockFieldType } : x)))}
              className="w-1/2 px-2 py-1.5 rounded-lg border border-border-dark bg-obsidian font-mono text-xs text-copper-light"
            >
              <option value="id">ID</option>
              <option value="uuid">UUID</option>
              <option value="fullName">Full Name</option>
              <option value="email">Email</option>
              <option value="company">Company</option>
              <option value="city">City</option>
              <option value="role">Role</option>
              <option value="price">Price</option>
              <option value="boolean">Boolean</option>
              <option value="isoDate">ISO Date</option>
            </select>
            <button
              type="button"
              onClick={() => setFields((prev) => prev.filter((x) => x.id !== f.id))}
              aria-label="Remove field"
              className="p-1.5 text-ink-light-muted hover:text-red-400 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      <textarea rows={13} readOnly value={output} className={MONO_TEXTAREA_CLASS} />

      <div className="flex flex-wrap gap-2">
        <CopyButton text={output} label={`Copy ${format.toUpperCase()}`} toolSlug="dummy-data-generator" category="database-tools" />
        <DownloadButton content={output} filename={`mock-data.${format}`} label={`Download .${format}`} toolSlug="dummy-data-generator" category="database-tools" />
      </div>
    </div>
  );
}
