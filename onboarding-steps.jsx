// AI Exam Coach — Onboarding bits: coach bubble, grade picker, upload, plan review
// All exported to window for Onboarding.jsx to compose. Inline styles, mobile-first.

// ── Coach speech bubble — sells the "talking to an advisor" feel ───────────────
function CoachBubble({ children, advisor }) {
  return (
    <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "flex-start" }}>
      <div aria-hidden="true" style={{ flexShrink: 0, width: 40, height: 40, borderRadius: "var(--radius-full)", background: "var(--indigo-100)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🤖</div>
      <div style={{ flex: 1 }}>
        <p style={{ margin: "0 0 4px", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--indigo-600)" }}>{advisor}</p>
        <div style={{ background: "var(--surface-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-2xl)", borderTopLeftRadius: "var(--radius-xs)", padding: "var(--space-3) var(--space-4)", fontSize: "var(--text-sm)", color: "var(--text-body)", lineHeight: 1.5, boxShadow: "var(--shadow-sm)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ── Dynamic grade picker — adapts UI to the exam's grading system ───────────────
function GradePicker({ grade, value, onChange, accent }) {
  if (grade.kind === "score") {
    const pct = ((value - grade.min) / (grade.max - grade.min)) * 100;
    return (
      <div>
        <div style={{ display: "flex", alignItems: "baseline", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-3xl)", fontWeight: "var(--weight-bold)", color: accent, lineHeight: 1 }}>{value}{grade.suffix || ""}</span>
          <span style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>{grade.min}–{grade.max}{grade.suffix || ""}</span>
        </div>
        <input type="range" min={grade.min} max={grade.max} step={grade.step} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ width: "100%", accentColor: accent, height: 28 }} />
        <div style={{ height: 6, borderRadius: "var(--radius-full)", background: "var(--slate-100)", overflow: "hidden", marginTop: 2 }}>
          <div style={{ height: "100%", width: `${pct}%`, background: accent, borderRadius: "var(--radius-full)" }} />
        </div>
      </div>
    );
  }
  // scale — segmented pill buttons
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
      {grade.options.map((g) => {
        const sel = String(value) === String(g);
        return (
          <button key={g} type="button" onClick={() => onChange(g)}
            style={{ minWidth: 48, minHeight: 44, padding: "0 var(--space-3)", borderRadius: "var(--radius-lg)", fontSize: "var(--text-base)", fontWeight: "var(--weight-semibold)", cursor: "pointer", fontFamily: "var(--font-sans)",
              border: sel ? `2px solid ${accent}` : "1.5px solid var(--border-default)",
              background: sel ? "var(--indigo-50)" : "var(--surface-card)",
              color: sel ? "var(--indigo-700)" : "var(--text-muted)",
              transition: "all var(--dur-fast) ease" }}>
            {g}
          </button>
        );
      })}
    </div>
  );
}

// ── Multi-select chip grid (materials / preferences) ───────────────────────────
function ChipGrid({ items, selected, onToggle, lang }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-2)" }}>
      {items.map((it) => {
        const sel = selected.has(it.id);
        return (
          <button key={it.id} type="button" onClick={() => onToggle(it.id)}
            style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", minHeight: 48, padding: "0 var(--space-3)", borderRadius: "var(--radius-xl)", cursor: "pointer", textAlign: "left", fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-medium)",
              border: sel ? "2px solid var(--indigo-500)" : "1.5px solid var(--border-default)",
              background: sel ? "var(--indigo-50)" : "var(--surface-card)",
              color: sel ? "var(--indigo-700)" : "var(--text-body)" }}>
            <span aria-hidden="true" style={{ fontSize: 18 }}>{it.emoji}</span>
            <span style={{ flex: 1 }}>{it[lang] || it.en}</span>
            <span aria-hidden="true" style={{ width: 18, height: 18, borderRadius: "var(--radius-full)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#fff",
              border: sel ? "none" : "1.5px solid var(--border-default)", background: sel ? "var(--indigo-500)" : "transparent" }}>{sel ? "✓" : ""}</span>
          </button>
        );
      })}
    </div>
  );
}

// ── File upload zone — real <input type=file>, shows picked files ──────────────
function UploadZone({ files, onAdd, onRemove, copy }) {
  const inputRef = React.useRef(null);
  const [drag, setDrag] = React.useState(false);
  const pick = (list) => { if (list && list.length) onAdd(Array.from(list).map((f) => ({ name: f.name, size: f.size }))); };
  return (
    <div>
      <button type="button"
        onClick={() => inputRef.current && inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files); }}
        style={{ width: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-2)", padding: "var(--space-6)", borderRadius: "var(--radius-2xl)", cursor: "pointer", fontFamily: "var(--font-sans)",
          border: `2px dashed ${drag ? "var(--indigo-500)" : "var(--border-default)"}`,
          background: drag ? "var(--indigo-50)" : "var(--surface-muted)" }}>
        <span aria-hidden="true" style={{ fontSize: 28, lineHeight: 1 }}>📤</span>
        <span style={{ fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)", lineHeight: 1.3, textAlign: "center" }}>{copy.s4_upload}</span>
        <span style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)", lineHeight: 1.3, textAlign: "center" }}>{copy.s4_upload_sub}</span>
      </button>
      <input ref={inputRef} type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.ppt,.pptx,.doc,.docx,.txt"
        onChange={(e) => { pick(e.target.files); e.target.value = ""; }} style={{ display: "none" }} />
      {files.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", marginTop: "var(--space-3)" }}>
          {files.map((f, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", padding: "var(--space-2) var(--space-3)", borderRadius: "var(--radius-lg)", background: "var(--surface-card)", border: "1px solid var(--border-subtle)" }}>
              <span aria-hidden="true">📎</span>
              <span style={{ flex: 1, fontSize: "var(--text-sm)", color: "var(--text-body)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</span>
              {f.size != null && <span style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)", fontFamily: "var(--font-mono)" }}>{(f.size / 1024).toFixed(0)} KB</span>}
              <button type="button" onClick={() => onRemove(i)} aria-label="Remove" style={{ border: "none", background: "transparent", cursor: "pointer", color: "var(--text-faint)", fontSize: 16, lineHeight: 1, padding: 2 }}>✕</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── AI analysis animation → reveals found-topics checklist ─────────────────────
function AnalysisAnimation({ lang, copy, onComplete }) {
  const lines = window.ANALYSIS_LINES[lang] || window.ANALYSIS_LINES.en;
  const [shown, setShown] = React.useState(0);
  const [phase, setPhase] = React.useState("analysing"); // analysing → building → done
  React.useEffect(() => {
    if (shown < lines.length) {
      const id = setTimeout(() => setShown((n) => n + 1), 650);
      return () => clearTimeout(id);
    }
    const a = setTimeout(() => setPhase("building"), 500);
    const b = setTimeout(() => { setPhase("done"); onComplete(); }, 1900);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [shown]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", padding: "var(--space-4) 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
        <div aria-hidden="true" style={{ width: 22, height: 22, borderRadius: "var(--radius-full)", border: "3px solid var(--indigo-100)", borderTopColor: "var(--indigo-500)", animation: phase === "done" ? "none" : "onb-spin 0.8s linear infinite" }} />
        <span style={{ fontSize: "var(--text-base)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)" }}>
          {phase === "building" ? copy.building : copy.analysing}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
        {lines.slice(0, shown).map((l, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", fontSize: "var(--text-sm)", color: "var(--text-body)", animation: "onb-rise var(--dur-normal) var(--ease-out)" }}>
            <span aria-hidden="true" style={{ color: "var(--emerald-500)", fontWeight: "var(--weight-bold)" }}>✓</span>
            <span>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Plan review card per subject — editable sessions/week ──────────────────────
function PlanRow({ row, copy, onSessions }) {
  const probColor = row.probability >= 60 ? "var(--emerald-600)" : row.probability >= 40 ? "var(--amber-600)" : "var(--red-500)";
  return (
    <div style={{ borderRadius: "var(--radius-2xl)", background: "var(--surface-card)", border: "1px solid var(--border-subtle)", borderTop: `4px solid ${row.color}`, boxShadow: "var(--shadow-sm)", padding: "var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <p style={{ margin: 0, fontSize: "var(--text-base)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)" }}>{row.name}</p>
          <p style={{ margin: "2px 0 0", fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>{copy.exam}: {row.examDate}</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ margin: 0, fontFamily: "var(--font-mono)", fontSize: "var(--text-2xl)", fontWeight: "var(--weight-bold)", color: probColor, lineHeight: 1 }}>{row.probability}%</p>
          <p style={{ margin: "2px 0 0", fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>{copy.prob}</p>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", fontSize: "var(--text-sm)" }}>
        <span style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>{copy.s2_current}</span>
        <strong style={{ color: "var(--text-strong)" }}>{row.current}</strong>
        <span aria-hidden="true" style={{ color: "var(--text-faint)" }}>→</span>
        <span style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>{copy.s2_target}</span>
        <strong style={{ color: "var(--indigo-700)" }}>{row.target}</strong>
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", color: "var(--text-muted)", marginBottom: 6 }}>
          <span>{copy.sessions}</span><span style={{ fontFamily: "var(--font-mono)", color: "var(--text-strong)", fontWeight: "var(--weight-semibold)" }}>{row.sessions}×</span>
        </div>
        <input type="range" min={1} max={7} value={row.sessions} onChange={(e) => onSessions(Number(e.target.value))} style={{ width: "100%", accentColor: row.color, height: 24 }} />
      </div>
    </div>
  );
}
function copy_label(copy) { return copy.s2_current; }

Object.assign(window, { CoachBubble, GradePicker, ChipGrid, UploadZone, AnalysisAnimation, PlanRow });
