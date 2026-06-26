// AI Exam Coach — Exams screen (i18n-aware)
function Exams({ onAddExam, t }) {
  const { Button } = window.AIExamCoachDesignSystem_99e467;
  const UPCOMING = [
    { id: "bio", name: "A-Level Biology", color: "#6366F1", examDate: "2026-07-04", examBoard: "AQA", topicCount: 18, completionPct: 44 },
    { id: "chem", name: "AP Chemistry", color: "#F43F5E", examDate: "2026-06-20", examBoard: "AP", topicCount: 12, completionPct: 29 },
    { id: "hist", name: "History 101", color: "#14B8A6", examDate: "2026-08-01", examBoard: "IB", topicCount: 22, completionPct: 68 },
  ];
  const PAST = [
    { id: "maths", name: "A-Level Maths", color: "#8B5CF6", examDate: "2026-05-15", examBoard: "Edexcel", topicCount: 30, completionPct: 100 },
    { id: "eng", name: "English Lit", color: "#F97316", examDate: "2026-05-22", examBoard: "AQA", topicCount: 8, completionPct: 100 },
  ];
  function daysAway(s) { return Math.ceil((new Date(s) - new Date()) / 86400000); }
  function sessionsNeeded(completionPct, daysLeft) {
    if (daysLeft <= 0) return 0;
    const remaining = 100 - completionPct;
    const totalSessions = Math.ceil(remaining / 6); // ~6% per session
    const weeksLeft = Math.max(1, daysLeft / 7);
    return Math.ceil(totalSessions / weeksLeft);
  }
  function requiredPct(completionPct, daysLeft, totalDays) {
    if (totalDays <= 0) return 100;
    const elapsed = totalDays - daysLeft;
    return Math.round((elapsed / totalDays) * 100);
  }
  function fmtDate(s) { return new Date(s).toLocaleDateString(t.code === "uk" ? "uk-UA" : t.code === "fr" ? "fr-FR" : t.code === "de" ? "de-DE" : "en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); }

  function ExamCard({ exam }) {
    const days = daysAway(exam.examDate);
    const past = days < 0;
    const soon = days >= 0 && days <= 7;
    const totalDays = Math.ceil((new Date(exam.examDate) - new Date('2026-05-01')) / 86400000);
    const needed = !past ? sessionsNeeded(exam.completionPct, days) : 0;
    const required = !past ? requiredPct(exam.completionPct, days, totalDays) : 100;
    const behind = !past && exam.completionPct < required;
    const [hover, setHover] = React.useState(false);
    return (
      <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        style={{ borderRadius: "var(--radius-xl)", border: "1px solid var(--border-default)", borderLeft: `6px solid ${exam.color}`, background: "var(--surface-card)", boxShadow: hover ? "var(--shadow-md)" : "var(--shadow-sm)", padding: "var(--space-4)", cursor: "pointer", opacity: past ? 0.6 : 1, transition: "box-shadow var(--dur-fast) ease", fontFamily: "var(--font-sans)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "var(--space-2)" }}>
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3 style={{ margin: 0, fontWeight: "var(--weight-semibold)", color: "var(--text-strong)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{exam.name}</h3>
            <p style={{ margin: "2px 0 0", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{fmtDate(exam.examDate)}</p>
            <p style={{ margin: "2px 0 0", fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>{exam.examBoard}</p>
          </div>
          <span style={{ flexShrink: 0, borderRadius: "var(--radius-full)", padding: "2px 8px", fontSize: "var(--text-xs)", fontWeight: "var(--weight-medium)", background: past ? "var(--slate-100)" : soon ? "var(--amber-100)" : "var(--emerald-100)", color: past ? "var(--slate-500)" : soon ? "var(--amber-700)" : "var(--emerald-700)" }}>
            {past ? t.exams_past_label : `${days}${t.exams_days_away}`}
          </span>
        </div>
        {!past && (
          <div style={{ margin: "var(--space-2) 0", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: "var(--text-xs)", color: behind ? "var(--red-500)" : "var(--emerald-600)", fontWeight: "var(--weight-medium)" }}>
              {behind ? `⚠️ Behind — needs ${needed} sessions/week` : `✓ On track — ${needed} sessions/week`}
            </span>
          </div>
        )}
        <p style={{ margin: "var(--space-2) 0", fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{exam.topicCount} {t.exams_topics}</p>
        <div style={{ height: 8, background: "var(--surface-sunken)", borderRadius: "var(--radius-full)", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${exam.completionPct}%`, background: "var(--action-primary)", borderRadius: "var(--radius-full)", transition: "width var(--dur-slow) var(--ease-out)" }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)", fontFamily: "var(--font-sans)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h1 style={{ margin: 0, fontSize: "var(--text-2xl)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)" }}>{t.exams_title}</h1>
        <Button variant="primary" size="md" onClick={onAddExam}>{t.exams_add}</Button>
      </div>
      <section>
        <p style={{ margin: "0 0 12px", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--text-muted)" }}>{t.exams_upcoming}</p>
        <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
          {UPCOMING.map((e) => <ExamCard key={e.id} exam={e} />)}
        </div>
      </section>
      <section>
        <p style={{ margin: "0 0 12px", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--text-muted)" }}>{t.exams_past}</p>
        <div style={{ display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
          {PAST.map((e) => <ExamCard key={e.id} exam={e} />)}
        </div>
      </section>
    </div>
  );
}
window.Exams = Exams;
