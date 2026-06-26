// AI Exam Coach — Weekly Review modal (Phase B)
function WeeklyReview({ onClose, t }) {
  const { Button, Badge } = window.AIExamCoachDesignSystem_99e467;
  const L = (en, uk, ru, fr, de) => ({ en, uk, ru, fr, de }[(t && t.code) || "en"] || en);
  const r = window.WEEKLY_REVIEW;

  React.useEffect(() => {
    const fn = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  const eyebrow = { margin: "0 0 var(--space-3)", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--text-faint)" };
  const card = { borderRadius: "var(--radius-xl)", border: "1px solid var(--border-subtle)", background: "var(--surface-card)", padding: "var(--space-4)" };

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 60, background: "rgba(15,23,42,0.45)", display: "flex", alignItems: "flex-end", justifyContent: "center", fontFamily: "var(--font-sans)" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 560, background: "var(--surface-page)", borderTopLeftRadius: "var(--radius-2xl)", borderTopRightRadius: "var(--radius-2xl)", borderTop: "4px solid var(--indigo-500)", boxShadow: "var(--shadow-lg)", overflow: "hidden", maxHeight: "90vh", display: "flex", flexDirection: "column" }}>

        {/* Header */}
        <div style={{ padding: "var(--space-5) var(--space-5) var(--space-4)", background: "var(--surface-card)", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h2 style={{ margin: "0 0 4px", fontSize: "var(--text-xl)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)" }}>
              📊 {L("Weekly Review","Тижневий огляд","Недельный обзор","Bilan de la semaine","Wöchentliche Auswertung")}
            </h2>
            <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{r.weekLabel}</p>
          </div>
          <button onClick={onClose} style={{ border: "none", background: "var(--surface-muted)", width: 36, height: 36, borderRadius: "var(--radius-full)", cursor: "pointer", fontSize: 18, color: "var(--text-muted)" }}>✕</button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "var(--space-5)", display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>

          {/* Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-3)" }}>
            {[
              { label: L("Completed","Виконано","Выполнено","Complétées","Abgeschlossen"), value: r.completed, tone: "easy", suffix: "" },
              { label: L("Missed","Пропущено","Пропущено","Manquées","Verpasst"), value: r.missed, tone: "hard", suffix: "" },
              { label: L("Confidence","Впевненість","Уверенность","Confiance","Sicherheit"), value: `+${r.confidenceChange}%`, tone: "easy", suffix: "" },
            ].map((s, i) => (
              <div key={i} style={{ ...card, textAlign: "center" }}>
                <p style={{ margin: "0 0 4px", fontSize: "var(--text-2xl)", fontWeight: "var(--weight-bold)", color: s.tone === "easy" ? "var(--emerald-600)" : "var(--red-500)" }}>{s.value}{s.suffix}</p>
                <p style={{ margin: 0, fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* Probability changes */}
          <div style={card}>
            <p style={eyebrow}>{L("Grade probability changes","Зміни ймовірності оцінок","Изменения вероятности оценок","Évolution des probabilités","Wahrscheinlichkeitsänderungen")}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {r.probChanges.map((c, i) => {
                const diff = c.to - c.from;
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: c.color, flexShrink: 0 }} />
                    <span style={{ flex: 1, fontSize: "var(--text-sm)", fontWeight: "var(--weight-medium)", color: "var(--text-body)" }}>{c.subject}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{c.from}%</span>
                    <span style={{ color: "var(--text-faint)" }}>→</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-bold)", color: "var(--indigo-600)" }}>{c.to}%</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: diff > 0 ? "var(--emerald-600)" : "var(--red-500)", fontWeight: "var(--weight-semibold)", minWidth: 40, textAlign: "right" }}>{diff > 0 ? "+" : ""}{diff}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Adapted plan */}
          <div style={card}>
            <p style={eyebrow}>🔄 {L("Adapted plan for next week","Оновлений план на тиждень","Обновлённый план на неделю","Plan ajusté pour la semaine","Angepasster Plan für nächste Woche")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)", marginBottom: "var(--space-3)" }}>
              <div>
                <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-xs)", color: "var(--text-faint)", fontWeight: "var(--weight-semibold)" }}>{L("Original","Початковий","Исходный","Original","Original")}</p>
                {r.adaptedPlan.original.map((row, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-sm)", color: "var(--text-muted)", marginBottom: 4 }}>
                    <span>{row.subject}</span><span style={{ fontFamily: "var(--font-mono)" }}>{row.sessions}×</span>
                  </div>
                ))}
              </div>
              <div>
                <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-xs)", color: "var(--indigo-600)", fontWeight: "var(--weight-semibold)" }}>{L("Recalculated","Перерахований","Пересчитанный","Recalculé","Neu berechnet")}</p>
                {r.adaptedPlan.recalculated.map((row, i) => {
                  const orig = r.adaptedPlan.original[i];
                  const changed = orig && row.sessions !== orig.sessions;
                  return (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-sm)", fontWeight: changed ? "var(--weight-semibold)" : "var(--weight-normal)", color: changed ? "var(--indigo-700)" : "var(--text-muted)", marginBottom: 4 }}>
                      <span>{row.subject}{changed ? " ⚠️" : ""}</span><span style={{ fontFamily: "var(--font-mono)" }}>{row.sessions}×</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <p style={{ margin: 0, fontSize: "var(--text-xs)", color: "var(--amber-700)", background: "var(--amber-50)", border: "1px solid var(--amber-100)", borderRadius: "var(--radius-lg)", padding: "var(--space-2) var(--space-3)" }}>{r.adaptedPlan.reason}</p>
          </div>

          {/* AI recommendation */}
          <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "flex-start", padding: "var(--space-3) var(--space-4)", borderRadius: "var(--radius-xl)", background: "var(--indigo-50)" }}>
            <span style={{ fontSize: 18 }}>🤖</span>
            <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--text-body)", lineHeight: 1.5 }}>{r.recommendation}</p>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: "var(--space-4) var(--space-5)", borderTop: "1px solid var(--border-subtle)", background: "var(--surface-card)" }}>
          <Button variant="primary" size="lg" fullWidth onClick={onClose}>{L("Accept plan","Прийняти план","Принять план","Accepter le plan","Plan annehmen")}</Button>
        </div>
      </div>
    </div>
  );
}
window.WeeklyReview = WeeklyReview;
