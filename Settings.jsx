// AI Exam Coach — Settings screen (i18n-aware)
function Settings({ t, lang, onLangChange }) {
  const { Button } = window.AIExamCoachDesignSystem_99e467;
  const [fullName, setFullName] = React.useState("Alex Johnson");
  const [tz, setTz] = React.useState(() => (window.detectTimezone ? window.detectTimezone() : { id: "+00", label: "GMT+0", place: "London" }));
  const [reminderEnabled, setReminderEnabled] = React.useState(true);
  const [reminderHour, setReminderHour] = React.useState(9);
  const [saved, setSaved] = React.useState(false);

  const ZONES = window.TIMEZONES || [];

  function save() { setSaved(true); setTimeout(() => setSaved(false), 2800); }

  function Section({ title, children }) {
    return (
      <div>
        <p style={{ margin: "0 0 12px", fontSize: "var(--text-xs)", fontWeight: "var(--weight-semibold)", textTransform: "uppercase", letterSpacing: "var(--tracking-wide)", color: "var(--text-faint)", fontFamily: "var(--font-sans)" }}>{title}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>{children}</div>
      </div>
    );
  }
  function Field({ label, children }) {
    return (
      <div>
        <label style={{ display: "block", fontSize: "var(--text-sm)", fontWeight: "var(--weight-medium)", color: "var(--text-body)", marginBottom: "var(--space-1)", fontFamily: "var(--font-sans)" }}>{label}</label>
        {children}
      </div>
    );
  }
  const inputStyle = { width: "100%", boxSizing: "border-box", padding: "12px 16px", fontSize: "var(--text-base)", fontFamily: "var(--font-sans)", color: "var(--text-strong)", background: "var(--surface-card)", border: "1px solid var(--border-default)", borderRadius: "var(--radius-xl)", outline: "none" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)", fontFamily: "var(--font-sans)" }}>
      <h1 style={{ margin: 0, fontSize: "var(--text-2xl)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)" }}>{t.settings_title}</h1>
      <div style={{ maxWidth: "var(--container-form)", borderRadius: "var(--radius-xl)", border: "1px solid var(--border-default)", background: "var(--surface-card)", boxShadow: "var(--shadow-sm)", padding: "var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>

        <Section title="Account">
          <Field label="Full name">
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" style={inputStyle} />
          </Field>
          <Field label="Email">
            <div style={{ ...inputStyle, background: "var(--surface-muted)", color: "var(--text-muted)" }}>alex@example.com</div>
          </Field>
        </Section>

        <Section title={t.settings_timezone}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>
            <span aria-hidden="true">🌍</span>
            <span>{lang === "uk" ? "Визначено автоматично" : lang === "ru" ? "Определено автоматически" : lang === "fr" ? "Détecté automatiquement" : lang === "de" ? "Automatisch erkannt" : "Auto-detected"} — <strong style={{ color: "var(--text-strong)" }}>{tz.label} · {tz.place}</strong></span>
          </div>
          <Field label={t.settings_timezone}>
            <select value={tz.id} onChange={(e) => setTz(ZONES.find((z) => z.id === e.target.value))} style={{ ...inputStyle, appearance: "none" }}>
              {ZONES.map((z) => <option key={z.id} value={z.id}>{z.label} — {z.place}</option>)}
            </select>
          </Field>
        </Section>

        <Section title="Daily reminders">
          <label style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", cursor: "pointer" }}>
            <input type="checkbox" checked={reminderEnabled} onChange={(e) => setReminderEnabled(e.target.checked)}
              style={{ width: 16, height: 16, accentColor: "var(--indigo-600)", cursor: "pointer" }} />
            <span style={{ fontSize: "var(--text-sm)", color: "var(--text-body)" }}>
              {lang === "uk" ? "Надсилати щоденний нагадувальний лист" : lang === "fr" ? "Envoyer un rappel quotidien par email" : lang === "de" ? "Tägliche Erinnerungs-E-Mail senden" : "Send me a daily study reminder email"}
            </span>
          </label>
          {reminderEnabled && (
            <div>
              <label style={{ display: "block", fontSize: "var(--text-sm)", fontWeight: "var(--weight-medium)", color: "var(--text-body)", marginBottom: "var(--space-1)" }}>
                {lang === "uk" ? "Час нагадування" : lang === "fr" ? "Heure de rappel" : lang === "de" ? "Erinnerungszeit" : "Reminder time"} — {String(reminderHour).padStart(2,"0")}:00
              </label>
              <input type="range" min={6} max={22} value={reminderHour} onChange={(e) => setReminderHour(Number(e.target.value))} style={{ width: "100%", accentColor: "var(--indigo-600)" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)", color: "var(--text-faint)", marginTop: "2px" }}>
                <span>6:00</span><span>22:00</span>
              </div>
            </div>
          )}
        </Section>

        <Section title={t.settings_language}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
            {Object.values(window.LANGS).map((l) => (
              <button key={l.code} onClick={() => onLangChange(l.code)}
                style={{ padding: "8px 16px", borderRadius: "var(--radius-lg)", fontSize: "var(--text-sm)", cursor: "pointer", fontFamily: "var(--font-sans)", display: "flex", alignItems: "center", gap: "6px",
                  border: lang === l.code ? "1px solid var(--indigo-500)" : "1px solid var(--border-default)",
                  background: lang === l.code ? "var(--indigo-50)" : "var(--surface-card)",
                  color: lang === l.code ? "var(--indigo-700)" : "var(--text-muted)",
                  fontWeight: lang === l.code ? "var(--weight-medium)" : "var(--weight-normal)" }}>
                <span>{l.flag}</span><span>{l.label}</span>
              </button>
            ))}
          </div>
        </Section>

        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
          <Button variant="accent" size="md" onClick={save}>{t.settings_save}</Button>
        </div>
      </div>

      {/* Toast notification */}
      <div style={{
        position: "fixed", bottom: 28, right: 28, zIndex: 9999,
        background: "var(--slate-900)", color: "#fff",
        borderRadius: "var(--radius-xl)", padding: "12px 20px",
        fontSize: "var(--text-sm)", fontFamily: "var(--font-sans)",
        display: "flex", alignItems: "center", gap: 10,
        boxShadow: "0 8px 30px rgba(0,0,0,0.18)",
        transform: saved ? "translateY(0)" : "translateY(80px)",
        opacity: saved ? 1 : 0,
        transition: "transform 0.25s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s ease",
        pointerEvents: "none",
      }}>
        <span style={{ width: 20, height: 20, borderRadius: "50%", background: "var(--emerald-500)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0 }}>✓</span>
        Settings saved
      </div>

    </div>
  );
}
window.Settings = Settings;
