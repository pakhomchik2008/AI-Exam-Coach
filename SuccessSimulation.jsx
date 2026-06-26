// AI Exam Coach — Success Simulation modal: scenario A vs B (Phase B)
function SuccessSimulation({ onClose, t }) {
  const { Button, Badge } = window.AIExamCoachDesignSystem_99e467;
  const L = (en, uk, ru, fr, de) => ({ en, uk, ru, fr, de }[(t && t.code) || "en"] || en);
  const sims = window.SIMULATIONS;
  const [chosen, setChosen] = React.useState(null);

  React.useEffect(() => {
    const fn = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  const probColor = (p) => p >= 65 ? "var(--emerald-600)" : p >= 45 ? "var(--amber-600)" : "var(--red-500)";
  const probBg   = (p) => p >= 65 ? "var(--emerald-50)"  : p >= 45 ? "var(--amber-50)"  : "#FFF1F2";

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 60, background: "rgba(15,23,42,0.45)", display: "flex", alignItems: "flex-end", justifyContent: "center", fontFamily: "var(--font-sans)" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 600, background: "var(--surface-page)", borderTopLeftRadius: "var(--radius-2xl)", borderTopRightRadius: "var(--radius-2xl)", borderTop: "4px solid var(--indigo-500)", boxShadow: "var(--shadow-lg)", overflow: "hidden", maxHeight: "90vh", display: "flex", flexDirection: "column" }}>

        {/* Header */}
        <div style={{ padding: "var(--space-5) var(--space-5) var(--space-4)", background: "var(--surface-card)", borderBottom: "1px solid var(--border-subtle)", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h2 style={{ margin: "0 0 4px", fontSize: "var(--text-xl)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)" }}>
              🔮 {L("Success Simulation","Симуляція успіху","Симуляция успеха","Simulation de réussite","Erfolgssimulation")}
            </h2>
            <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{L("See how your results change with more study time","Дивись як змінюються результати зі збільшенням часу","Посмотри как меняются результаты с ростом времени","Découvrez comment vos résultats changent avec plus de travail","Sieh wie sich deine Ergebnisse mit mehr Lernzeit verändern")}</p>
          </div>
          <button onClick={onClose} style={{ border: "none", background: "var(--surface-muted)", width: 36, height: 36, borderRadius: "var(--radius-full)", cursor: "pointer", fontSize: 18, color: "var(--text-muted)" }}>✕</button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "var(--space-5)", display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>

          {/* Coach intro */}
          <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "flex-start", padding: "var(--space-3) var(--space-4)", borderRadius: "var(--radius-xl)", background: "var(--indigo-50)" }}>
            <span style={{ fontSize: 18 }}>🤖</span>
            <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--text-body)", lineHeight: 1.5 }}>
              {L(
                "Compare two study scenarios. Pick the one that fits your life — then I'll build the plan around it.",
                "Порівняй два сценарії навчання. Вибери той, що підходить тобі — і я побудую план навколо нього.",
                "Сравни два сценария учёбы. Выбери подходящий — и я построю план вокруг него.",
                "Compare deux scénarios d'étude. Choisis celui qui te convient — je construirai le plan autour.",
                "Vergleiche zwei Lernszenarien. Wähle das, das zu dir passt — ich baue den Plan drumherum."
              )}
            </p>
          </div>

          {/* Scenario columns */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
            {sims.map((sim, si) => {
              const isChosen = chosen === si;
              return (
                <div
                  key={si}
                  onClick={() => setChosen(si)}
                  style={{
                    borderRadius: "var(--radius-xl)", padding: "var(--space-4)",
                    border: isChosen ? "2px solid var(--indigo-600)" : "1.5px solid var(--border-default)",
                    background: isChosen ? "var(--indigo-50)" : "var(--surface-card)",
                    cursor: "pointer", transition: "border-color 0.15s, background 0.15s",
                    boxShadow: isChosen ? "var(--shadow-sm)" : "none",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "var(--space-3)" }}>
                    <span style={{ fontSize: "var(--text-lg)", fontWeight: "var(--weight-bold)", color: isChosen ? "var(--indigo-700)" : "var(--text-strong)" }}>
                      {L("Scenario","Сценарій","Сценарий","Scénario","Szenario")} {sim.label}
                    </span>
                    {isChosen && <span style={{ fontSize: "var(--text-xs)", color: "var(--indigo-600)", fontWeight: "var(--weight-semibold)" }}>✓ {L("Selected","Вибрано","Выбрано","Sélectionné","Ausgewählt")}</span>}
                  </div>
                  <p style={{ margin: "0 0 var(--space-3)", fontSize: "var(--text-2xl)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)", fontFamily: "var(--font-mono)" }}>{sim.hours}<span style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", fontFamily: "var(--font-sans)", fontWeight: "var(--weight-normal)", marginLeft: 4 }}>{L("hrs / week","год / тиж","ч / нед","h / semaine","Std / Woche")}</span></p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
                    {sim.results.map((r, ri) => (
                      <div key={ri} style={{ borderRadius: "var(--radius-lg)", padding: "var(--space-2) var(--space-3)", background: probBg(r.prob) }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: 2 }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: r.color, flexShrink: 0 }} />
                          <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", flex: 1 }}>{r.subject}</span>
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-lg)", fontWeight: "var(--weight-bold)", color: "var(--text-strong)" }}>{r.grade}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                          <div style={{ flex: 1, height: 4, borderRadius: 999, background: "rgba(0,0,0,0.08)", overflow: "hidden" }}>
                            <div style={{ width: `${r.prob}%`, height: "100%", background: probColor(r.prob), borderRadius: 999, transition: "width 0.6s ease" }} />
                          </div>
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", fontWeight: "var(--weight-bold)", color: probColor(r.prob), minWidth: 36, textAlign: "right" }}>{r.prob}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Comparison note */}
          <div style={{ borderRadius: "var(--radius-xl)", border: "1px solid var(--border-subtle)", background: "var(--surface-card)", padding: "var(--space-4)" }}>
            <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--text-faint)" }}>{L("The difference","Різниця","Разница","La différence","Der Unterschied")}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
              {sims[0].results.map((r0, i) => {
                const r1 = sims[1].results[i];
                const diff = r1.prob - r0.prob;
                return (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", fontSize: "var(--text-sm)" }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: r0.color, flexShrink: 0 }} />
                    <span style={{ flex: 1, color: "var(--text-body)" }}>{r0.subject}</span>
                    <span style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>{r0.grade} → <strong style={{ color: "var(--text-strong)" }}>{r1.grade}</strong></span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--emerald-600)", fontWeight: "var(--weight-semibold)" }}>+{diff}%</span>
                  </div>
                );
              })}
            </div>
            <p style={{ margin: "var(--space-3) 0 0", fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>
              {L("4 extra hours/week changes Chemistry from B → A and gives Biology an A*-level shot.","4 додаткові години/тиж змінюють хімію з B → A і дають шанс на A* з біології.","4 дополнительных часа/нед меняют химию с B → A и дают шанс на A* по биологии.","4 heures de plus par semaine font passer la chimie de B → A et offrent une chance d'A* en biologie.","4 Stunden mehr pro Woche ändern Chemie von B → A und geben Biologie eine A*-Chance.")}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: "var(--space-4) var(--space-5)", borderTop: "1px solid var(--border-subtle)", background: "var(--surface-card)", display: "flex", gap: "var(--space-3)" }}>
          <Button variant="secondary" size="lg" onClick={onClose}>{L("Cancel","Скасувати","Отмена","Annuler","Abbrechen")}</Button>
          <Button variant="primary" size="lg" fullWidth disabled={chosen === null} onClick={onClose}>
            {chosen !== null
              ? L(`Apply Scenario ${sims[chosen].label} (${sims[chosen].hours}h/week)`,`Застосувати сценарій ${sims[chosen].label} (${sims[chosen].hours}г/тиж)`,`Применить сценарий ${sims[chosen].label} (${sims[chosen].hours}ч/нед)`,`Appliquer Scénario ${sims[chosen].label} (${sims[chosen].hours}h/sem)`,`Szenario ${sims[chosen].label} anwenden (${sims[chosen].hours}Std/Woche)`)
              : L("Select a scenario","Виберіть сценарій","Выберите сценарий","Choisissez un scénario","Szenario wählen")}
          </Button>
        </div>
      </div>
    </div>
  );
}
window.SuccessSimulation = SuccessSimulation;
