"use client";
import type { Slide } from "@/types/slides";

const TEMPLATES: Slide["template"][] = [
  "cover", "agenda", "section-divider", "section-content",
  "content-three-up", "pillars", "big-stat", "stats-yoy", "quote", "closing-cta",
];

const TEMPLATE_LABELS: Record<Slide["template"], string> = {
  "cover": "Cover",
  "agenda": "Agenda",
  "section-divider": "Section Divider",
  "section-content": "Section + Content",
  "content-three-up": "Three-Up",
  "pillars": "Pillars (4-up)",
  "big-stat": "Big Stat",
  "stats-yoy": "Stats / KPIs",
  "quote": "Quote",
  "closing-cta": "Closing / Thank You",
};

interface Props {
  slide: Slide;
  onChange: (updates: Partial<Slide> & { template?: Slide["template"] }) => void;
}

function Field({ label, value, onChange, multiline = false, placeholder = "" }: {
  label: string; value?: string; onChange: (v: string) => void;
  multiline?: boolean; placeholder?: string;
}) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "#78787E", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 5 }}>{label}</label>
      {multiline ? (
        <textarea
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          style={{ width: "100%", border: "1.5px solid #E9E9E9", borderRadius: 8, padding: "8px 10px", fontSize: 13, fontFamily: "var(--font-payo)", resize: "vertical", outline: "none", color: "#1E1E28", lineHeight: 1.5 }}
        />
      ) : (
        <input
          type="text"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{ width: "100%", border: "1.5px solid #E9E9E9", borderRadius: 8, padding: "8px 10px", fontSize: 13, fontFamily: "var(--font-payo)", outline: "none", color: "#1E1E28" }}
        />
      )}
    </div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "18px 0 14px" }}>
      <div style={{ height: 1, flex: 1, background: "#E9E9E9" }} />
      <span style={{ fontSize: 11, fontWeight: 600, color: "#A5A5A9", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</span>
      <div style={{ height: 1, flex: 1, background: "#E9E9E9" }} />
    </div>
  );
}

export default function EditPanel({ slide, onChange }: Props) {
  const s = slide as unknown as Record<string, unknown>;

  function field(key: string) {
    return (v: string) => onChange({ [key]: v } as Partial<Slide>);
  }

  return (
    <div style={{ width: 300, background: "#fff", borderLeft: "1px solid #E9E9E9", display: "flex", flexDirection: "column", flexShrink: 0, overflow: "hidden" }}>
      {/* Header */}
      <div style={{ padding: "16px 18px 14px", borderBottom: "1px solid #E9E9E9" }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#78787E", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Slide {slide.pageNumber}</div>

        {/* Template selector */}
        <select
          value={slide.template}
          onChange={(e) => onChange({ template: e.target.value as Slide["template"] })}
          style={{
            width: "100%", border: "1.5px solid #E9E9E9", borderRadius: 8,
            padding: "8px 10px", fontSize: 13, fontFamily: "var(--font-payo)",
            color: "#1E1E28", background: "#F8F8FA", outline: "none", cursor: "pointer",
          }}
        >
          {TEMPLATES.map(t => <option key={t} value={t}>{TEMPLATE_LABELS[t]}</option>)}
        </select>
      </div>

      {/* Fields */}
      <div style={{ flex: 1, overflowY: "auto", padding: "14px 18px 24px" }}>
        {/* Common: footer */}
        {(() => {
          switch (slide.template) {
            case "cover": return (
              <>
                <Field label="Title" value={s.title as string} onChange={field("title")} placeholder="Main headline" />
                <Field label="Subtitle / Eyebrow" value={s.subtitle as string} onChange={field("subtitle")} placeholder="e.g. Q2 2026 Town Hall" />
                <Field label="Date" value={s.date as string} onChange={field("date")} placeholder="e.g. May 2026" />
                <Field label="Confidential tag" value={s.confidential as string} onChange={field("confidential")} placeholder="Confidential" />
              </>
            );

            case "agenda": return (
              <>
                <Field label="Title" value={s.title as string} onChange={field("title")} placeholder="Today's agenda" />
                <Field label="Presenter" value={s.presenter as string} onChange={field("presenter")} placeholder="Name" />
                <Divider label="Items" />
                {((s.items as {number:string;title:string;time?:string}[]) ?? []).map((item, i) => (
                  <div key={i} style={{ background: "#F8F8FA", borderRadius: 8, padding: "10px 12px", marginBottom: 8 }}>
                    <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                      <input value={item.number} onChange={(e) => {
                        const items = [...((s.items as typeof item[]) ?? [])];
                        items[i] = { ...item, number: e.target.value };
                        onChange({ items } as Partial<Slide>);
                      }} style={{ width: 40, border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 6px", fontSize: 12, fontFamily: "var(--font-payo)" }} />
                      <input value={item.title} onChange={(e) => {
                        const items = [...((s.items as typeof item[]) ?? [])];
                        items[i] = { ...item, title: e.target.value };
                        onChange({ items } as Partial<Slide>);
                      }} placeholder="Item title" style={{ flex: 1, border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 8px", fontSize: 12, fontFamily: "var(--font-payo)" }} />
                    </div>
                    <input value={item.time ?? ""} onChange={(e) => {
                      const items = [...((s.items as typeof item[]) ?? [])];
                      items[i] = { ...item, time: e.target.value };
                      onChange({ items } as Partial<Slide>);
                    }} placeholder="Time (optional)" style={{ width: "100%", border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 8px", fontSize: 11, fontFamily: "var(--font-payo)" }} />
                  </div>
                ))}
                <button onClick={() => {
                  const items = [...((s.items as {number:string;title:string}[]) ?? [])];
                  items.push({ number: String(items.length + 1).padStart(2, "0"), title: "New item" });
                  onChange({ items } as Partial<Slide>);
                }} style={{ all: "unset", cursor: "pointer", fontSize: 12, color: "#0033FF", fontWeight: 600, display: "block", marginTop: 4 }}>
                  + Add item
                </button>
              </>
            );

            case "section-divider": return (
              <>
                <Field label="Eyebrow" value={s.eyebrow as string} onChange={field("eyebrow")} placeholder="Section label" />
                <Field label="Section number" value={s.sectionNum as string} onChange={field("sectionNum")} placeholder="01" />
                <Field label="Headline line 1" value={s.line1 as string} onChange={field("line1")} placeholder="First line of heading" />
                <Field label="Headline line 2" value={s.line2 as string} onChange={field("line2")} placeholder="Second line (optional)" />
              </>
            );

            case "section-content": return (
              <>
                <Field label="Eyebrow" value={s.eyebrow as string} onChange={field("eyebrow")} placeholder="Section label" />
                <Field label="Title" value={s.title as string} onChange={field("title")} placeholder="Slide headline" />
                <Field label="Subtitle" value={s.subtitle as string} onChange={field("subtitle")} placeholder="Supporting statement" />
                <Field label="Body" value={s.body as string} onChange={field("body")} multiline placeholder="Main content..." />
                <Divider label="Stat callout (optional)" />
                <Field label="Label" value={s.statLabel as string} onChange={field("statLabel")} placeholder="e.g. Total addressable market" />
                <Field label="Figure" value={s.statFig as string} onChange={field("statFig")} placeholder="e.g. $280B" />
                <Field label="Description" value={s.statDesc as string} onChange={field("statDesc")} placeholder="Context for the stat" />
              </>
            );

            case "content-three-up": return (
              <>
                <Field label="Eyebrow" value={s.eyebrow as string} onChange={field("eyebrow")} placeholder="Label" />
                <Field label="Title" value={s.title as string} onChange={field("title")} />
                <Field label="Subtitle" value={s.subtitle as string} onChange={field("subtitle")} />
                <Divider label="Three items" />
                {((s.items as {num:string;title:string;body:string}[]) ?? []).map((item, i) => (
                  <div key={i} style={{ background: "#F8F8FA", borderRadius: 8, padding: "10px 12px", marginBottom: 8 }}>
                    <input value={item.num} onChange={(e) => {
                      const items = [...((s.items as typeof item[]) ?? [])];
                      items[i] = { ...item, num: e.target.value };
                      onChange({ items } as Partial<Slide>);
                    }} style={{ width: 40, border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 6px", fontSize: 12, marginBottom: 6, fontFamily: "var(--font-payo)" }} />
                    <input value={item.title} onChange={(e) => {
                      const items = [...((s.items as typeof item[]) ?? [])];
                      items[i] = { ...item, title: e.target.value };
                      onChange({ items } as Partial<Slide>);
                    }} placeholder="Item title" style={{ width: "100%", border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 8px", fontSize: 12, marginBottom: 6, fontFamily: "var(--font-payo)" }} />
                    <textarea value={item.body} onChange={(e) => {
                      const items = [...((s.items as typeof item[]) ?? [])];
                      items[i] = { ...item, body: e.target.value };
                      onChange({ items } as Partial<Slide>);
                    }} rows={2} placeholder="Description" style={{ width: "100%", border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 8px", fontSize: 12, resize: "vertical", fontFamily: "var(--font-payo)" }} />
                  </div>
                ))}
              </>
            );

            case "pillars": return (
              <>
                <Field label="Eyebrow" value={s.eyebrow as string} onChange={field("eyebrow")} />
                <Field label="Title" value={s.title as string} onChange={field("title")} />
                <Divider label="Four pillars" />
                {((s.pillars as {title:string;body:string}[]) ?? []).map((p, i) => (
                  <div key={i} style={{ background: "#F8F8FA", borderRadius: 8, padding: "10px 12px", marginBottom: 8 }}>
                    <input value={p.title} onChange={(e) => {
                      const pillars = [...((s.pillars as typeof p[]) ?? [])];
                      pillars[i] = { ...p, title: e.target.value };
                      onChange({ pillars } as Partial<Slide>);
                    }} placeholder="Pillar title" style={{ width: "100%", border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 8px", fontSize: 12, marginBottom: 6, fontFamily: "var(--font-payo)" }} />
                    <textarea value={p.body} onChange={(e) => {
                      const pillars = [...((s.pillars as typeof p[]) ?? [])];
                      pillars[i] = { ...p, body: e.target.value };
                      onChange({ pillars } as Partial<Slide>);
                    }} rows={2} placeholder="Description" style={{ width: "100%", border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 8px", fontSize: 12, resize: "vertical", fontFamily: "var(--font-payo)" }} />
                  </div>
                ))}
              </>
            );

            case "big-stat": return (
              <>
                <Field label="Eyebrow" value={s.eyebrow as string} onChange={field("eyebrow")} placeholder="By the numbers" />
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ flex: 1 }}>
                    <Field label="Prefix ($, €…)" value={s.figurePrefix as string} onChange={field("figurePrefix")} placeholder="$" />
                  </div>
                  <div style={{ flex: 2 }}>
                    <Field label="Figure" value={s.figure as string} onChange={field("figure")} placeholder="6.1" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <Field label="Suffix (B, %…)" value={s.figureSuffix as string} onChange={field("figureSuffix")} placeholder="B" />
                  </div>
                </div>
                <Field label="Title" value={s.title as string} onChange={field("title")} placeholder="What this number means" />
                <Field label="Body" value={s.body as string} onChange={field("body")} multiline placeholder="Context..." />
                <Field label="Chip label" value={s.chip as string} onChange={field("chip")} placeholder="e.g. ↑ +25% YoY" />
              </>
            );

            case "stats-yoy": return (
              <>
                <Field label="Eyebrow" value={s.eyebrow as string} onChange={field("eyebrow")} />
                <Field label="Title" value={s.title as string} onChange={field("title")} />
                <Divider label="Stats" />
                {((s.stats as {figure:string;label:string;yoy?:string;trend?:"up"|"down"}[]) ?? []).map((st, i) => (
                  <div key={i} style={{ background: "#F8F8FA", borderRadius: 8, padding: "10px 12px", marginBottom: 8 }}>
                    <input value={st.figure} onChange={(e) => {
                      const stats = [...((s.stats as typeof st[]) ?? [])];
                      stats[i] = { ...st, figure: e.target.value };
                      onChange({ stats } as Partial<Slide>);
                    }} placeholder="Figure" style={{ width: "100%", border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 8px", fontSize: 13, fontWeight: 700, marginBottom: 6, fontFamily: "var(--font-payo)" }} />
                    <input value={st.label} onChange={(e) => {
                      const stats = [...((s.stats as typeof st[]) ?? [])];
                      stats[i] = { ...st, label: e.target.value };
                      onChange({ stats } as Partial<Slide>);
                    }} placeholder="Label" style={{ width: "100%", border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 8px", fontSize: 12, marginBottom: 6, fontFamily: "var(--font-payo)" }} />
                    <div style={{ display: "flex", gap: 6 }}>
                      <input value={st.yoy ?? ""} onChange={(e) => {
                        const stats = [...((s.stats as typeof st[]) ?? [])];
                        stats[i] = { ...st, yoy: e.target.value };
                        onChange({ stats } as Partial<Slide>);
                      }} placeholder="YoY (e.g. +12%)" style={{ flex: 1, border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px 8px", fontSize: 11, fontFamily: "var(--font-payo)" }} />
                      <select value={st.trend ?? "up"} onChange={(e) => {
                        const stats = [...((s.stats as typeof st[]) ?? [])];
                        stats[i] = { ...st, trend: e.target.value as "up"|"down" };
                        onChange({ stats } as Partial<Slide>);
                      }} style={{ border: "1px solid #E9E9E9", borderRadius: 6, padding: "4px", fontSize: 11, fontFamily: "var(--font-payo)" }}>
                        <option value="up">↑ Up</option>
                        <option value="down">↓ Down</option>
                      </select>
                    </div>
                  </div>
                ))}
              </>
            );

            case "quote": return (
              <>
                <Field label="Quote" value={s.quote as string} onChange={field("quote")} multiline placeholder="The quote text..." />
                <Field label="Attribution" value={s.attribution as string} onChange={field("attribution")} placeholder="Person's name" />
                <Field label="Company / Title" value={s.company as string} onChange={field("company")} placeholder="Company or job title" />
              </>
            );

            case "closing-cta": return (
              <>
                <Field label="Eyebrow" value={s.eyebrow as string} onChange={field("eyebrow")} placeholder="Thank you" />
                <Field label="Title" value={s.title as string} onChange={field("title")} placeholder="Headline" />
                <Field label="Title emphasis (pink)" value={s.titleEm as string} onChange={field("titleEm")} placeholder="Highlighted word" />
                <Field label="Subtitle" value={s.subtitle as string} onChange={field("subtitle")} placeholder="Questions? Reach out anytime." />
                <Field label="Link" value={s.link as string} onChange={field("link")} placeholder="payoneer.com" />
              </>
            );

            default: return null;
          }
        })()}

        <Divider label="Footer" />
        <Field label="Footer text" value={slide.footer} onChange={field("footer")} placeholder="Confidential" />
      </div>
    </div>
  );
}
