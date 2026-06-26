// AI Exam Coach — Onboarding: mobile-first, 5-step "personal advisor" flow
function Onboarding({ onFinish, lang, onLangChange }) {
  const { Button } = window.AIExamCoachDesignSystem_99e467;
  const c = window.ONB[lang] || window.ONB.en;
  const langs = Object.values(window.LANGS);

  const [step, setStep] = React.useState(1);
  const [examId, setExamId] = React.useState("alevel");
  const exam = window.examType(examId);

  // subjects seeded from defaults; grades follow the chosen exam system
  const seed = () => window.DEFAULT_SUBJECTS.map((s) => ({ ...s, current: exam.grade.current, target: exam.grade.target }));
  const [subjects, setSubjects] = React.useState(seed);
  const [weeklyHours, setWeeklyHours] = React.useState(12);
  const [materials, setMaterials] = React.useState(() => new Set(["notes", "papers"]));
  const [prefs, setPrefs] = React.useState(() => new Set(["chat", "recall", "spaced"]));
  const [files, setFiles] = React.useState([]);
  const [tz, setTz] = React.useState(() => window.detectTimezone());
  const [tzOpen, setTzOpen] = React.useState(false);
  const [analysisDone, setAnalysisDone] = React.useState(false);
  const [plan, setPlan] = React.useState(() => window.PLAN_REVIEW.map((p) => ({ ...p })));

  // when the exam system changes, re-default every subject's grades to it
  const pickExam = (id) => {
    const e = window.examType(id);
    setExamId(id);
    setSubjects((subs) => subs.map((s) => ({ ...s, current: e.grade.current, target: e.grade.target })));
  };

  const COLORS = ["indigo", "rose", "teal", "violet", "orange", "cyan", "pink", "emerald"];
  const addSubject = () => setSubjects((subs) => [...subs, {
    id: "s" + Date.now(), name: "", color: `var(--subject-${COLORS[subs.length % COLORS.length]})`,
    current: exam.grade.current, target: exam.grade.target,
  }]);
  const removeSubject = (id) => setSubjects((subs) => subs.filter((s) => s.id !== id));
  const setSubject = (id, patch) => setSubjects((subs) => subs.map((s) => s.id === id ? { ...s, ...patch } : s));
  const toggle = (setFn) => (id) => setFn((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const accent = "var(--indigo-600)";
  const canNext = step !== 2 || subjects.length > 0;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(to bottom, var(--indigo-50), #FAF5FF)", display: "flex", justifyContent: "center", fontFamily: "var(--font-sans)" }}>
      <style>{`@keyframes onb-spin{to{transform:rotate(360deg)}}@keyframes onb-rise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`}</style>

      {/* Phone-width column */}
      <div style={{ width: "100%", maxWidth: 460, display: "flex", flexDirection: "column", minHeight: "100vh" }}>

        {/* Header — wordmark + language + progress dots */}
        <div style={{ padding: "var(--space-5) var(--space-5) var(--space-3)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "var(--space-4)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: "var(--weight-bold)", color: "var(--text-strong)", fontSize: "var(--text-base)" }}>
              <span aria-hidden="true">🤖</span><span>AI Exam Coach</span>
            </div>
            <div style={{ display: "flex", gap: 2 }}>
              {langs.map((l) => (
                <button key={l.code} onClick={() => onLangChange(l.code)} title={l.label}
                  style={{ border: lang === l.code ? "2px solid var(--indigo-500)" : "2px solid transparent", borderRadius: "var(--radius-full)", background: "transparent", cursor: "pointer", fontSize: "var(--text-lg)", padding: "2px", lineHeight: 1 }}>
                  {l.flag}
                </button>
              ))}
            </div>
          </div>
          {/* segmented progress */}
          <div style={{ display: "flex", gap: 6 }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} style={{ flex: 1, height: 5, borderRadius: "var(--radius-full)", background: n <= step ? "var(--indigo-500)" : "var(--slate-200)", transition: "background var(--dur-normal) ease" }} />
            ))}
          </div>
          <p style={{ margin: "var(--space-2) 0 0", fontSize: "var(--text-xs)", color: "var(--text-faint)", fontWeight: "var(--weight-medium)" }}>{c.step_of(step)}</p>
        </div>

        {/* Scrollable step body */}
        <div style={{ flex: 1, padding: "var(--space-3) var(--space-5) var(--space-5)", display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>

          {step === 1 && (
            <window.CoachBubble advisor={c.advisor}>{c.greeting}</window.CoachBubble>
          )}
          {step > 1 && (
            <div>
              <h2 style={{ margin: 0, fontSize: "var(--text-xl)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)" }}>{c["s" + step + "_title"]}</h2>
              <p style={{ margin: "4px 0 0", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{c["s" + step + "_sub"]}</p>
            </div>
          )}

          {/* ── Step 1 — exam selection ───────────────────────────── */}
          {step === 1 && (<>
            <div>
              <h2 style={{ margin: "0 0 4px", fontSize: "var(--text-xl)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)" }}>{c.s1_title}</h2>
              <p style={{ margin: "0 0 var(--space-4)", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{c.s1_sub}</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-2)" }}>
                {window.EXAM_TYPES.map((e) => {
                  const sel = examId === e.id;
                  return (
                    <button key={e.id} type="button" onClick={() => pickExam(e.id)}
                      style={{ display: "flex", flexDirection: "column", gap: 2, minHeight: 76, padding: "var(--space-3)", borderRadius: "var(--radius-xl)", cursor: "pointer", textAlign: "left", fontFamily: "var(--font-sans)",
                        border: sel ? "2px solid var(--indigo-500)" : "1.5px solid var(--border-default)",
                        background: sel ? "var(--indigo-50)" : "var(--surface-card)",
                        boxShadow: sel ? "var(--shadow-sm)" : "none", transition: "all var(--dur-fast) ease" }}>
                      <span aria-hidden="true" style={{ fontSize: 20 }}>{e.emoji}</span>
                      <span style={{ fontSize: "var(--text-base)", fontWeight: "var(--weight-bold)", color: sel ? "var(--indigo-700)" : "var(--text-strong)" }}>{e.label}</span>
                      <span style={{ fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>{e.blurb}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>)}

          {/* ── Step 2 — current vs target per subject ────────────── */}
          {step === 2 && (<>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {subjects.map((s) => (
                <div key={s.id} style={{ borderRadius: "var(--radius-2xl)", background: "var(--surface-card)", border: "1px solid var(--border-subtle)", borderLeft: `5px solid ${s.color}`, boxShadow: "var(--shadow-sm)", padding: "var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                    <input value={s.name} onChange={(e) => setSubject(s.id, { name: e.target.value })} placeholder={c.s2_name_ph}
                      style={{ flex: 1, border: "none", outline: "none", background: "transparent", fontSize: "var(--text-base)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)", fontFamily: "var(--font-sans)" }} />
                    {subjects.length > 1 && (
                      <button type="button" onClick={() => removeSubject(s.id)} aria-label="Remove" style={{ border: "none", background: "transparent", cursor: "pointer", color: "var(--text-faint)", fontSize: 16, padding: 4 }}>✕</button>
                    )}
                  </div>
                  <div>
                    <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--text-faint)" }}>{c.s2_current}</p>
                    <window.GradePicker grade={exam.grade} value={s.current} onChange={(v) => setSubject(s.id, { current: v })} accent="var(--text-muted)" />
                  </div>
                  <div>
                    <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--indigo-600)" }}>{c.s2_target}</p>
                    <window.GradePicker grade={exam.grade} value={s.target} onChange={(v) => setSubject(s.id, { target: v })} accent="var(--indigo-600)" />
                  </div>
                </div>
              ))}
              <button type="button" onClick={addSubject}
                style={{ minHeight: 48, borderRadius: "var(--radius-xl)", border: "1.5px dashed var(--border-default)", background: "transparent", color: "var(--indigo-600)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-sm)", cursor: "pointer", fontFamily: "var(--font-sans)" }}>
                {c.s2_add}
              </button>
            </div>
          </>)}

          {/* ── Step 3 — weekly hours + timezone auto-detect ──────── */}
          {step === 3 && (<>
            <window.CoachBubble advisor={c.advisor}>{c.s3_rec(weeklyHours)}</window.CoachBubble>
            <div>
              <div style={{ textAlign: "center", marginBottom: "var(--space-3)" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-6xl)", fontWeight: "var(--weight-bold)", color: accent, lineHeight: 1 }}>{weeklyHours}</span>
                <p style={{ margin: "var(--space-1) 0 0", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{c.s3_hours}</p>
              </div>
              <input type="range" min={2} max={40} step={1} value={weeklyHours} onChange={(e) => setWeeklyHours(Number(e.target.value))} style={{ width: "100%", accentColor: accent, height: 28 }} />
              <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-3)" }}>
                {[5, 10, 15, 20].map((h) => (
                  <button key={h} type="button" onClick={() => setWeeklyHours(h)}
                    style={{ flex: 1, minHeight: 44, borderRadius: "var(--radius-lg)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", cursor: "pointer", fontFamily: "var(--font-sans)",
                      border: weeklyHours === h ? "2px solid var(--indigo-500)" : "1.5px solid var(--border-default)",
                      background: weeklyHours === h ? "var(--indigo-50)" : "var(--surface-card)",
                      color: weeklyHours === h ? "var(--indigo-700)" : "var(--text-muted)" }}>{h}h</button>
                ))}
              </div>
            </div>

            {/* timezone auto-detect line */}
            <div style={{ borderRadius: "var(--radius-xl)", background: "var(--surface-card)", border: "1px solid var(--border-subtle)", padding: "var(--space-3) var(--space-4)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                <span aria-hidden="true">🌍</span>
                <span style={{ flex: 1, fontSize: "var(--text-sm)", color: "var(--text-body)" }}>{c.tz_detected(`${tz.label} · ${tz.place}`)}</span>
                <button type="button" onClick={() => setTzOpen((o) => !o)} style={{ border: "none", background: "transparent", color: "var(--indigo-600)", fontWeight: "var(--weight-semibold)", fontSize: "var(--text-sm)", cursor: "pointer", fontFamily: "var(--font-sans)" }}>{c.tz_change}</button>
              </div>
              {tzOpen && (
                <select value={tz.id} onChange={(e) => { setTz(window.TIMEZONES.find((z) => z.id === e.target.value)); setTzOpen(false); }}
                  style={{ marginTop: "var(--space-3)", width: "100%", boxSizing: "border-box", padding: "10px 12px", fontSize: "var(--text-sm)", fontFamily: "var(--font-sans)", color: "var(--text-strong)", background: "var(--surface-card)", border: "1px solid var(--border-default)", borderRadius: "var(--radius-lg)", appearance: "none" }}>
                  {window.TIMEZONES.map((z) => <option key={z.id} value={z.id}>{z.label} — {z.place}</option>)}
                </select>
              )}
            </div>
          </>)}

          {/* ── Step 4 — materials, preferences, uploads ──────────── */}
          {step === 4 && (<>
            <window.UploadZone files={files} copy={c}
              onAdd={(fs) => setFiles((prev) => [...prev, ...fs])}
              onRemove={(i) => setFiles((prev) => prev.filter((_, j) => j !== i))} />
            <div>
              <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--text-faint)" }}>{c.s4_materials}</p>
              <window.ChipGrid items={window.MATERIALS} selected={materials} onToggle={toggle(setMaterials)} lang={lang} />
            </div>
            <div>
              <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--text-faint)" }}>{c.s4_prefs}</p>
              <window.ChipGrid items={window.PREFERENCES} selected={prefs} onToggle={toggle(setPrefs)} lang={lang} />
            </div>
          </>)}

          {/* ── Step 5 — AI analysis → plan review ────────────────── */}
          {step === 5 && (<>
            {!analysisDone
              ? <window.AnalysisAnimation lang={lang} copy={c} onComplete={() => setAnalysisDone(true)} />
              : (<>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
                  {plan.map((row, i) => (
                    <window.PlanRow key={row.id} row={row} copy={c}
                      onSessions={(v) => setPlan((p) => p.map((r, j) => j === i ? { ...r, sessions: v } : r))} />
                  ))}
                </div>
              </>)}
          </>)}
        </div>

        {/* Sticky bottom nav */}
        <div style={{ position: "sticky", bottom: 0, padding: "var(--space-4) var(--space-5)", background: "linear-gradient(to top, #FAF5FF 70%, transparent)", display: "flex", gap: "var(--space-3)" }}>
          {step > 1 && <Button variant="secondary" size="lg" onClick={() => setStep((s) => s - 1)}>{c.back}</Button>}
          {step < 5
            ? <Button variant="accent" size="lg" fullWidth disabled={!canNext} onClick={() => setStep((s) => s + 1)}>{c.next}</Button>
            : (analysisDone
                ? <Button variant="primary" size="lg" fullWidth onClick={onFinish}>{c.accept}</Button>
                : <Button variant="accent" size="lg" fullWidth disabled>{c.analysing}</Button>)}
        </div>
      </div>
    </div>
  );
}
window.Onboarding = Onboarding;
