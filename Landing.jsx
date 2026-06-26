// AI Exam Coach — Landing screen
function Landing({ onGetStarted }) {
  const { Button } = window.AIExamCoachDesignSystem_99e467;
  const features = [
    { icon: "🎯", title: "SM-2 Algorithm", body: "Science-backed spaced repetition adapts to how well you know each topic." },
    { icon: "📅", title: "Smart Scheduling", body: "Auto-generated daily plans that fit your available hours and preferences." },
    { icon: "📊", title: "Track Progress", body: "Visualise your study streak, confidence per subject, and topic mastery." },
  ];
  return (
    <div style={{ maxWidth: "42rem", margin: "0 auto", padding: "var(--space-12) var(--space-6)" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: "var(--text-5xl)", marginBottom: "var(--space-4)" }} aria-hidden="true">📚</div>
        <h1 style={{ margin: 0, fontSize: "var(--text-4xl)", fontWeight: "var(--weight-bold)", letterSpacing: "var(--tracking-tight)", color: "var(--text-strong)" }}>Study smarter, not longer</h1>
        <p style={{ margin: "var(--space-3) auto 0", maxWidth: "32rem", fontSize: "var(--text-lg)", color: "var(--text-muted)" }}>
          Your AI coach builds a day-by-day study plan that adapts as you go. Add a course, set your exam date, and start revising.
        </p>
        <div style={{ marginTop: "var(--space-8)", display: "flex", justifyContent: "center", gap: "var(--space-3)" }}>
          <Button variant="primary" size="lg" onClick={onGetStarted}>Get started</Button>
          <Button variant="secondary" size="lg" onClick={onGetStarted}>Log in</Button>
        </div>
      </div>

      <div style={{ marginTop: "var(--space-16)", display: "grid", gap: "var(--space-6)", gridTemplateColumns: "repeat(3, 1fr)" }}>
        {features.map((f) => (
          <div key={f.title} style={{ borderRadius: "var(--radius-2xl)", border: "1px solid var(--border-default)", background: "var(--surface-card)", boxShadow: "var(--shadow-sm)", padding: "var(--space-5)", textAlign: "center" }}>
            <div style={{ fontSize: "var(--text-3xl)", marginBottom: "var(--space-2)" }} aria-hidden="true">{f.icon}</div>
            <h3 style={{ margin: 0, fontWeight: "var(--weight-semibold)", color: "var(--text-strong)" }}>{f.title}</h3>
            <p style={{ margin: "var(--space-1) 0 0", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{f.body}</p>
          </div>
        ))}
      </div>
      <p style={{ marginTop: "var(--space-12)", textAlign: "center", fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>Free · Open Source · No ads</p>
    </div>
  );
}
window.Landing = Landing;
