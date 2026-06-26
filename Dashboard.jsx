// AI Exam Coach — Dashboard: AI-advisor view (readiness, predicted/target, impact task)
function Dashboard({ onStart, onOpenCourse, onGoToChat, t }) {
  const { StreakBanner, SessionCard, CourseCard, WeekStrip, GaugeRing, Button, ProgressBar } = window.AIExamCoachDesignSystem_99e467;
  const L = (en, uk, ru, fr, de) => ({ en, uk, ru, fr, de }[t.code] || en);
  const today = new Date().toLocaleDateString(t.code === "uk" ? "uk-UA" : t.code === "ru" ? "ru-RU" : t.code === "fr" ? "fr-FR" : t.code === "de" ? "de-DE" : "en-GB", { weekday: "long", day: "numeric", month: "long" });

  const [courses, setCourses] = React.useState(() => window.COURSES.map((c) => ({ ...c })));
  const [detail, setDetail] = React.useState(null);
  const [dayDetail, setDayDetail] = React.useState(null);
  const [showWeekly, setShowWeekly] = React.useState(false);
  const [showSim, setShowSim] = React.useState(false);
  const weakness = (window.WEAKNESS_ALERTS || [])[0] || null;
  const openCourse = (course, focus) => setDetail({ course, focus });
  const saveCourse = (updated) => setCourses((cs) => cs.map((c) => c.id === updated.id ? { ...c, ...updated } : c));

  const overall = Math.round(courses.reduce((a, c) => a + c.readinessPct, 0) / courses.length);
  const onTrack = courses.filter((c) => c.gradeProbability >= 55).length;
  // highest-impact = lowest probability course (biggest grade lever)
  const focus = courses.reduce((a, b) => (b.gradeProbability < a.gradeProbability ? b : a), courses[0]);
  const focusSession = window.TODAY_SESSIONS.find((s) => s.subject === focus.name) || window.TODAY_SESSIONS[0];

  const H2 = ({ children, size }) => (
    <h2 style={{ margin: 0, fontSize: size || "var(--text-lg)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)", fontFamily: "var(--font-sans)" }}>{children}</h2>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-8)" }}>

      {/* ── Advisor hero ──────────────────────────────────────── */}
      <section style={{ borderRadius: "var(--radius-2xl)", background: "linear-gradient(135deg, var(--indigo-50), #FAF5FF)", border: "1px solid var(--border-subtle)", padding: "var(--space-6)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: "var(--space-3)", marginBottom: "var(--space-5)" }}>
          <div aria-hidden="true" style={{ flexShrink: 0, width: 40, height: 40, borderRadius: "var(--radius-full)", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, boxShadow: "var(--shadow-sm)" }}>🤖</div>
          <div>
            <p style={{ margin: "0 0 2px", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--indigo-600)" }}>{L("Your AI advisor", "Ваш AI-радник", "Ваш AI-советник", "Votre conseiller IA", "Dein KI-Berater")}</p>
            <p style={{ margin: 0, fontSize: "var(--text-lg)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)", lineHeight: 1.4, textWrap: "pretty" }}>
              {L(
                `You're on track for ${onTrack} of ${courses.length} targets. Chemistry is the one to fight for.`,
                `Ви на шляху до ${onTrack} з ${courses.length} цілей. За хімію варто поборотися.`,
                `Вы на пути к ${onTrack} из ${courses.length} целей. За химию стоит побороться.`,
                `Vous êtes en bonne voie pour ${onTrack} objectifs sur ${courses.length}. La chimie reste à conquérir.`,
                `Du bist auf Kurs für ${onTrack} von ${courses.length} Zielen. Chemie ist die Herausforderung.`
              )}
            </p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "var(--space-5)", alignItems: "center" }}>
          {/* readiness gauge */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-1)" }}>
            <GaugeRing value={overall} size={104} />
            <span style={{ fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--text-muted)" }}>{L("Exam readiness", "Готовність", "Готовность", "Préparation", "Bereitschaft")}</span>
          </div>

          {/* highest-impact task */}
          <div style={{ borderRadius: "var(--radius-xl)", background: "#fff", border: "1px solid var(--border-subtle)", padding: "var(--space-4)", boxShadow: "var(--shadow-sm)" }}>
            <p style={{ margin: "0 0 var(--space-1)", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--text-faint)" }}>🎯 {L("Highest-impact task", "Найважливіше завдання", "Самая важная задача", "Tâche prioritaire", "Wichtigste Aufgabe")}</p>
            <p style={{ margin: "0 0 var(--space-3)", fontSize: "var(--text-base)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)" }}>{focusSession.topic} · <span style={{ color: "var(--text-muted)", fontWeight: "var(--weight-normal)" }}>{focus.subject}</span></p>
            <Button variant="accent" size="md" onClick={() => onGoToChat && onGoToChat(`Start a study session on ${focusSession.topic}`)}>{L("Start now", "Почати зараз", "Начать сейчас", "Commencer", "Jetzt starten")} →</Button>
          </div>
        </div>

        {/* predicted → target per subject */}
        <div style={{ marginTop: "var(--space-5)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          {courses.map((c) => {
            const pc = c.gradeProbability >= 60 ? "var(--emerald-600)" : c.gradeProbability >= 40 ? "var(--amber-600)" : "var(--red-500)";
            return (
              <div key={c.id} onClick={() => openCourse(c, "probability")} style={{ display: "grid", gridTemplateColumns: "1fr auto 120px 48px", alignItems: "center", gap: "var(--space-3)", cursor: "pointer" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--space-2)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-medium)", color: "var(--text-body)" }}>
                  <span style={{ width: 8, height: 8, borderRadius: "var(--radius-full)", background: c.color, flexShrink: 0 }} />{c.subject}
                </span>
                <span style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", fontFamily: "var(--font-mono)", whiteSpace: "nowrap" }}>
                  {c.predictedGrade} <span aria-hidden="true" style={{ color: "var(--text-faint)" }}>→</span> <span style={{ color: "var(--indigo-700)", fontWeight: "var(--weight-bold)" }}>{c.targetGrade}</span>
                </span>
                <ProgressBar value={c.gradeProbability} autoColor />
                <span style={{ textAlign: "right", fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", fontWeight: "var(--weight-bold)", color: pc }}>{c.gradeProbability}%</span>
              </div>
            );
          })}
        </div>
      </section>

      <StreakBanner days={12} message={t.streak_keep} />

      {/* ── Burnout / consistency alert ────────────────────── */}
      <window.BurnoutAlert t={t} />

      {/* ── Weakness alert ──────────────────────────────────── */}
      {weakness && (
        <div style={{ borderRadius: "var(--radius-xl)", border: "1.5px solid var(--red-200)", background: "#FFF1F2", padding: "var(--space-4)", display: "flex", gap: "var(--space-3)", alignItems: "flex-start" }}>
          <span style={{ fontSize: 20, flexShrink: 0 }}>⚠️</span>
          <div style={{ flex: 1 }}>
            <p style={{ margin: "0 0 2px", fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", color: "var(--red-700)" }}>
              {L("High-risk topic","Тема високого ризику","Тема высокого риска","Sujet à haut risque","Hochrisiko-Thema")}: <strong>{weakness.topic}</strong>
            </p>
            <p style={{ margin: "0 0 var(--space-2)", fontSize: "var(--text-xs)", color: "var(--red-600)" }}>
              {weakness.reasons.join(" · ")} · {L("Review within","Повторіть протягом","Повторите в течение","À réviser dans","Wiederholen innerhalb")} {weakness.reviewWithin}
            </p>
            <Button variant="secondary" size="sm" onClick={() => onStart(weakness.sessionRef)}>
              {L("Start review now","Почати повторення","Начать повторение","Commencer la révision","Jetzt wiederholen")} →
            </Button>
          </div>
        </div>
      )}

      {/* ── Forecast ──────────────────────────────────────── */}
      <section>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "var(--space-3)", flexWrap: "wrap", gap: "var(--space-2)" }}>
          <H2>{L("Exam forecast","Прогноз іспитів","Прогноз экзаменов","Prévision des examens","Prüfungsprognose")}</H2>
          <button onClick={() => setShowSim(true)} style={{ border: "1px solid var(--indigo-200)", background: "var(--indigo-50)", color: "var(--indigo-700)", borderRadius: "var(--radius-full)", padding: "6px 14px", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", cursor: "pointer", fontFamily: "var(--font-sans)" }}>
            🔮 {L("Simulate scenarios","Симулювати сценарії","Симулировать сценарии","Simuler des scénarios","Szenarien simulieren")}
          </button>
        </div>
        <div style={{ borderRadius: "var(--radius-xl)", border: "1px solid var(--border-subtle)", background: "var(--surface-card)", overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid var(--border-subtle)" }}>
            <div style={{ padding: "var(--space-3) var(--space-4)", background: "var(--emerald-50)" }}>
              <p style={{ margin: 0, fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", color: "var(--emerald-700)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)" }}>✓ {L("If current pace continues","Якщо темп збережеться","Если темп сохранится","Si le rythme continue","Bei aktuellem Tempo")}</p>
            </div>
            <div style={{ padding: "var(--space-3) var(--space-4)", background: "#FFF8F0", borderLeft: "1px solid var(--border-subtle)" }}>
              <p style={{ margin: 0, fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", color: "var(--amber-700)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)" }}>✗ {L("If sessions are missed","Якщо сесії пропустити","Если сессии пропустить","Si des séances sont manquées","Bei verpassten Einheiten")}</p>
            </div>
          </div>
          {courses.map((c, i) => (
            <div key={c.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: i < courses.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
              <div style={{ padding: "var(--space-3) var(--space-4)", display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: c.color, flexShrink: 0 }} />
                <span style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", flex: 1 }}>{c.subject}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-base)", fontWeight: "var(--weight-bold)", color: "var(--emerald-700)" }}>{c.forecastOnTrack}</span>
              </div>
              <div style={{ padding: "var(--space-3) var(--space-4)", display: "flex", alignItems: "center", justifyContent: "flex-end", borderLeft: "1px solid var(--border-subtle)" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-base)", fontWeight: "var(--weight-bold)", color: "var(--amber-600)" }}>{c.forecastMissed}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Today's sessions with reasoning ──────────────── */}
      <section>
        <H2 size="var(--text-2xl)">{t.dash_today} — {today}</H2>
        <div style={{ marginTop: "var(--space-4)", display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          {window.TODAY_SESSIONS.map((s) => (
            <div key={s.id}>
              <SessionCard subject={s.subject} subjectColor={s.color}
                topicName={s.topic} difficulty={s.difficulty} reviewNumber={s.review} estMinutes={s.est}
                onStart={() => onStart(s)} />
              {s.retention && (
                <div style={{ marginTop: 4, padding: "var(--space-2) var(--space-4)", borderRadius: "0 0 var(--radius-lg) var(--radius-lg)", background: "var(--surface-muted)", display: "flex", flexWrap: "wrap", gap: "var(--space-3)", fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>
                  <span>🧠 {L("Retention","Ретенція","Ретенция","Rétention","Retention")}: <strong style={{ color: s.retention < 60 ? "var(--red-500)" : "var(--text-muted)" }}>{s.retention}%</strong></span>
                  <span>🕐 {L("Last reviewed","Останній перегляд","Последний повтор","Dernière révision","Letzte Wiederholung")}: {s.lastReviewed}</span>
                  {s.expectedOutcome && <span>📈 {s.expectedOutcome}</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section>
        <H2>{t.dash_upcoming_exams}</H2>
        <div style={{ marginTop: "var(--space-3)", display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
          {courses.map((c) => (
            <CourseCard key={c.id} {...c} onClick={() => openCourse(c)} onStatClick={(stat) => openCourse(c, stat)} />
          ))}
        </div>
      </section>

      {/* ── Weekly review button ─────────────────────────── */}
      <section>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "var(--space-3)", flexWrap: "wrap", gap: "var(--space-2)" }}>
          <H2>{t.dash_this_week}</H2>
          <button onClick={() => setShowWeekly(true)} style={{ border: "1px solid var(--border-default)", background: "var(--surface-card)", color: "var(--text-muted)", borderRadius: "var(--radius-full)", padding: "6px 14px", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", cursor: "pointer", fontFamily: "var(--font-sans)" }}>
            📊 {L("Weekly review","Тижневий огляд","Недельный обзор","Bilan de la semaine","Wochenbericht")}
          </button>
        </div>
        <div style={{ marginTop: "var(--space-1)" }}>
          <WeekStrip
            days={window.WEEK.map((d, i) => ({ ...d, label: [t.mon,t.tue,t.wed,t.thu,t.fri,t.sat,t.sun][i] }))}
            onDayClick={(d, i) => setDayDetail({ day: d, dayIndex: i })}
          />
        </div>
      </section>

      {showWeekly && <window.WeeklyReview t={t} onClose={() => setShowWeekly(false)} />}
      {showSim && <window.SuccessSimulation t={t} onClose={() => setShowSim(false)} />}

      {dayDetail && (
        <window.DayDetail
          day={dayDetail.day}
          dayIndex={dayDetail.dayIndex}
          t={t}
          onClose={() => setDayDetail(null)}
          onStart={(s) => { setDayDetail(null); onStart(s); }}
        />
      )}

      {detail && (
        <window.CourseDetail
          course={detail.course}
          focus={detail.focus}
          t={t}
          onClose={() => setDetail(null)}
          onStart={(s) => { setDetail(null); onStart(s); }}
          onSave={saveCourse}
        />
      )}
    </div>
  );
}
window.Dashboard = Dashboard;
