// AI Exam Coach — AI Coach Chat tab v2 (all feedback fixes applied)
function AIChat({ t, initialQuery, onConsumeQuery }) {
  const L = (en, uk) => ({ en, uk }[(t && t.code) || "en"] || en);
  const courses = window.COURSES;
  const weakCourse = courses.reduce((a, b) => b.gradeProbability < a.gradeProbability ? b : a, courses[0]);
  const focusTopic = window.TODAY_SESSIONS[0];
  const STORAGE_KEY = "aicoach_messages_v2";

  const [messages, setMessages] = React.useState(() => {
    try { const s = localStorage.getItem(STORAGE_KEY); return s ? JSON.parse(s) : []; } catch { return []; }
  });
  const [input, setInput] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [headerCollapsed, setHeaderCollapsed] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]").length > 0; } catch { return false; }
  });
  const [answeredQuiz, setAnsweredQuiz] = React.useState({});
  const bodyRef = React.useRef(null);
  const handled = React.useRef(false);

  React.useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages)); } catch {}
    if (messages.length > 0) setHeaderCollapsed(true);
  }, [messages]);

  React.useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, typing]);

  React.useEffect(() => {
    if (initialQuery && !handled.current) {
      handled.current = true;
      if (onConsumeQuery) onConsumeQuery();
      setTimeout(() => send(initialQuery), 60);
    }
  }, [initialQuery]);

  const clearConversation = () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setMessages([]); setHeaderCollapsed(false); setAnsweredQuiz({}); handled.current = false;
  };

  const detectMCQ = (text) => {
    const opts = [];
    text.split('\n').forEach(line => {
      const m = line.match(/^([A-D])\)\s+(.+)$/);
      if (m) opts.push({ letter: m[1], label: m[2].trim() });
    });
    return opts.length >= 2 ? opts : null;
  };

  const getContextualChips = (lastAiText) => {
    const s = (lastAiText || "").toLowerCase();
    if (/type [a-d]/i.test(lastAiText || "") || s.includes("↓")) {
      return ["Explain this topic", "Show the answer", "Skip question"];
    }
    if (s.includes("plan") || s.includes("week")) {
      return ["Quiz me on Biology", "What should I do first?", "What are my weakest topics?"];
    }
    if (s.includes("biology") || s.includes("chemistry") || s.includes("weak") || s.includes("photosynthesis")) {
      return ["Quiz me on this", "Explain differently", "What should I study next?"];
    }
    return ["Quiz me on Biology", "Make a study plan", "What are my weakest topics?"];
  };

  const getResponse = (q) => {
    const s = q.toLowerCase();
    if (s.includes("tonight") || s.includes("study now") || s.includes("start a study") || s.includes("reaction rates") || s.includes("study session")) {
      return `Start with **${focusTopic.topic}** — ${focusTopic.est} min.\n\nRetention is only **${focusTopic.retention}%**, last reviewed **${focusTopic.lastReviewed}** ago — longest gap on your list.\n\nAfter that: **Reaction Rates & Equilibria** (Chemistry). Exam in 28 days, confidence dropping.\n\nThese two sessions push readiness from 61% → 64%.`;
    }
    if (s.includes("still") || s.includes("get an a")) {
      return `**${weakCourse.subject}** is your biggest challenge — **${weakCourse.gradeProbability}%** chance of reaching **${weakCourse.targetGrade}** from **${weakCourse.predictedGrade}**.\n\nMain blockers:\n• **${weakCourse.weakTopics[0]}** — 4 wrong in a row\n• **${weakCourse.weakTopics[1]}** — confidence dropping\n\nIncrease to **${weakCourse.recommendedSessions + 2} sessions/week** and tackle those two first → model puts you at **~58% in 3 weeks**. That's a real shot.`;
    }
    if (s.includes("plan") || s.includes("next week")) {
      return `Here's your optimal plan for next week:\n\n**Biology — 2 sessions**\n• DNA replication (45 min)\n• Genetics & inheritance (45 min)\n\n**Chemistry — 6 sessions** ⚠️ Priority\n• Organic chemistry × 3 (60 min)\n• Electrochemistry × 2 (45 min)\n• Past paper × 1 (60 min)\n\n**History — 2 sessions**\n• Cold War consolidation (45 min)\n• Essay practice (45 min)\n\nTotal: ~13 hours. Chemistry gets extra weight — highest-risk subject.`;
    }
    if (s.includes("weak") || s.includes("spots")) {
      return `Your three weakest areas right now:\n\n1. **Organic Chemistry** (Chemistry)\n→ 4 incorrect in a row · last reviewed 12 days ago ⚠️\n\n2. **Cellular Respiration** (Biology)\n→ 41% retention · confidence decreasing\n\n3. **Genetics & Inheritance** (Biology)\n→ Not reviewed in 6 days · exam in 23 days\n\nOrganic Chemistry is most urgent — one focused session could break the streak.`;
    }
    if (s.includes("explain") || s.includes("photosynthesis")) {
      return `Photosynthesis converts light energy into glucose. Two stages:\n\n**1. Light-dependent reactions** (thylakoid membrane)\n• Chlorophyll absorbs light → splits H₂O → releases O₂\n• Produces ATP and NADPH\n\n**2. Calvin cycle** (stroma)\n• ATP + NADPH + CO₂ → G3P → glucose\n\n**Key equation:**\n6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂\n\nHigh-frequency AQA topic. Want me to quiz you on it?`;
    }
    if (s.includes("quiz") || s.includes("test me")) {
      return `Biology quiz! 🧬\n\n**Q1.** What is the role of NADPH in the Calvin cycle?\n\nA) Provides energy to split water\nB) Transfers hydrogen to reduce GP to G3P\nC) Acts as electron donor in photosystem I\nD) Synthesises glucose directly from CO₂\n\nType A, B, C or D ↓`;
    }
    if (s === "b" || s.startsWith("b —") || s.startsWith("b—")) {
      return `Correct! ✓ **B** — NADPH transfers hydrogen to reduce glycerate-3-phosphate (GP) to glyceraldehyde-3-phosphate (G3P).\n\n**Q2.** Where do the light-dependent reactions take place?\n\nA) Stroma of the chloroplast\nB) Outer chloroplast membrane\nC) Thylakoid membrane\nD) Mitochondria matrix\n\nType A, B, C or D ↓`;
    }
    if (s === "c" || s.startsWith("c —") || s.startsWith("c—")) {
      return `Not quite — C is incorrect. Correct answer is **B** — NADPH transfers hydrogen to reduce GP to G3P.\n\n**Q2.** Where do the light-dependent reactions take place?\n\nA) Stroma of the chloroplast\nB) Outer chloroplast membrane\nC) Thylakoid membrane\nD) Mitochondria matrix\n\nType A, B, C or D ↓`;
    }
    if (s === "c" && messages.some(m => m.text && m.text.includes("Q2."))) {
      return `Correct! ✓ **C** — The light-dependent reactions take place on the thylakoid membrane.\n\nGreat work! You've got the basics of photosynthesis down. Want to continue with the Calvin cycle, or move to a different topic?`;
    }
    return `Based on your current profile:\n\n• **Biology** — 62% chance of A (exam in 23 days)\n• **Chemistry** — 31% chance of A (highest risk ⚠️)\n• **History** — 78% chance of A* (on track)\n\nMost impactful next step: **${focusTopic.topic}** — ${focusTopic.retention}% retention after ${focusTopic.lastReviewed}. Want a targeted session plan?`;
  };

  const send = (rawText, displayText) => {
    const msg = (rawText || "").trim();
    if (!msg || typing) return;
    setInput("");
    const shown = displayText !== undefined ? displayText : rawText;
    setMessages(m => [...m, { role: "user", text: shown }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, { role: "ai", text: getResponse(msg) }]);
    }, 900 + Math.random() * 500);
  };

  const fmtMsg = (text) => {
    const renderInline = (str) =>
      str.split(/\*\*(.*?)\*\*/g).map((p, j) => j % 2 === 1 ? React.createElement('strong', { key: j }, p) : p);
    return text.split('\n').map((line, i) => {
      const trimmed = line.trim();
      if (trimmed === "") return React.createElement('div', { key: i, style: { height: 4 } });
      const bullet = trimmed.match(/^[•\-]\s+(.+)$/);
      const numbered = trimmed.match(/^(\d+)\.\s+(.+)$/);
      if (bullet) return React.createElement('div', { key: i, style: { display: "flex", gap: 6, marginLeft: 2 } },
        React.createElement('span', { style: { color: "#6366f1", flexShrink: 0 } }, "•"),
        React.createElement('span', null, renderInline(bullet[1])));
      if (numbered) return React.createElement('div', { key: i, style: { display: "flex", gap: 6, marginLeft: 2 } },
        React.createElement('span', { style: { color: "#6366f1", flexShrink: 0, minWidth: 18 } }, numbered[1] + "."),
        React.createElement('span', null, renderInline(numbered[2])));
      return React.createElement('div', { key: i }, renderInline(line));
    });
  };

  const lastAiMsg = [...messages].reverse().find(m => m.role === "ai");
  const chips = (lastAiMsg && !typing) ? getContextualChips(lastAiMsg.text) : null;

  const CoachIcon = ({ size = 32 }) =>
    React.createElement('div', {
      style: { width: size, height: size, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1 0%,#7c3aed 100%)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }
    },
      React.createElement('svg', { width: size * 0.54, height: size * 0.54, viewBox: "0 0 20 20", fill: "none" },
        React.createElement('path', { d: "M10 2C7.24 2 5 4.24 5 7c0 1.9 1.05 3.55 2.6 4.4L7.3 12h5.4l-.3-.6C14.05 10.55 15 8.9 15 7c0-2.76-2.24-5-5-5z", fill: "white", opacity: "0.95" }),
        React.createElement('rect', { x: "7.5", y: "13", width: "5", height: "1.5", rx: "0.75", fill: "white", opacity: "0.75" }),
        React.createElement('rect', { x: "8.5", y: "15", width: "3", height: "1.2", rx: "0.6", fill: "white", opacity: "0.55" })
      )
    );

  return (
    React.createElement('div', { style: { display: "flex", flexDirection: "column", height: "calc(100vh - 140px)", minHeight: 480, fontFamily: "var(--font-sans)" } },

      // Header — collapses to 44px slim bar
      React.createElement('div', {
        style: {
          padding: headerCollapsed ? "8px 20px" : "16px 20px",
          borderBottom: "1px solid var(--border-subtle)",
          background: "var(--surface-card)",
          borderRadius: "var(--radius-2xl) var(--radius-2xl) 0 0",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          minHeight: headerCollapsed ? 44 : 68,
          transition: "min-height 0.2s ease, padding 0.2s ease",
        }
      },
        React.createElement('div', { style: { display: "flex", alignItems: "center", gap: 12 } },
          React.createElement(CoachIcon, { size: headerCollapsed ? 28 : 40 }),
          headerCollapsed
            ? React.createElement('div', { style: { display: "flex", alignItems: "center", gap: 8 } },
                React.createElement('span', { style: { fontWeight: 600, fontSize: 14, color: "var(--text-strong)" } }, "AI Coach"),
                React.createElement('span', { style: { fontSize: 11, color: "#059669" } }, "● Online"))
            : React.createElement('div', null,
                React.createElement('p', { style: { margin: 0, fontWeight: 700, color: "var(--text-strong)", fontSize: 15 } }, "AI Coach"),
                React.createElement('p', { style: { margin: 0, fontSize: 11, color: "#059669" } }, "● Online · knows your exams"))
        ),
        messages.length > 0
          ? React.createElement('button', {
              onClick: clearConversation,
              style: { border: "1px solid var(--border-default)", background: "transparent", color: "var(--text-muted)", borderRadius: 8, padding: "4px 10px", fontSize: 11, cursor: "pointer", fontFamily: "var(--font-sans)" }
            }, "Clear chat")
          : null
      ),

      // Messages area
      React.createElement('div', {
        ref: bodyRef,
        style: { flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 16, background: "var(--surface-page)" }
      },
        // Welcome bubble
        React.createElement('div', { style: { display: "flex", gap: 12, alignItems: "flex-start" } },
          React.createElement(CoachIcon, { size: 32 }),
          React.createElement('div', {
            style: { background: "var(--surface-card)", border: "1px solid var(--border-subtle)", borderRadius: "16px", borderTopLeftRadius: 4, padding: "10px 14px", maxWidth: "80%", fontSize: 13, color: "var(--text-body)", lineHeight: 1.6 }
          }, "Hi 👋 I'm your AI coach. I have access to your exams, grades, confidence scores, and study history. Ask me anything.")
        ),

        // Onboarding tiles (only when no messages)
        messages.length === 0 && React.createElement('div', { style: { paddingLeft: 44, display: "flex", flexDirection: "column", gap: 8 } },
          ...[
            { icon: "📚", label: "Make a study plan", q: "Create a plan for next week" },
            { icon: "🧪", label: "Quiz me topic by topic", q: "Quiz me on Biology" },
            { icon: "📊", label: "Analyse my weak spots", q: "What are my weakest topics?" },
          ].map((tile, idx) =>
            React.createElement('button', {
              key: idx, onClick: () => send(tile.q),
              style: { display: "flex", alignItems: "center", gap: 12, width: "100%", maxWidth: 420, textAlign: "left", background: "var(--surface-card)", border: "1px solid var(--border-subtle)", borderRadius: 16, padding: "12px 16px", cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--text-body)", fontWeight: 500 }
            },
              React.createElement('span', { style: { fontSize: 20 } }, tile.icon),
              tile.label
            )
          ),
          React.createElement('div', { style: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 } },
            ...["What should I study tonight?", "Can I still get an A?", "Explain photosynthesis"].map((c, ci) =>
              React.createElement('button', {
                key: ci, onClick: () => send(c),
                style: { border: "1px solid #c7d2fe", background: "#eef2ff", color: "#4338ca", borderRadius: 999, padding: "6px 14px", fontSize: 11, fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-sans)" }
              }, c)
            )
          )
        ),

        // Message bubbles
        ...messages.map((m, i) => {
          const isUser = m.role === "user";
          const mcqOpts = !isUser ? detectMCQ(m.text) : null;
          const isAnswered = answeredQuiz[i] !== undefined;
          return React.createElement('div', { key: i, style: { display: "flex", flexDirection: "column", gap: 8, alignItems: isUser ? "flex-end" : "flex-start" } },
            React.createElement('div', { style: { display: "flex", gap: 12, alignItems: "flex-start", flexDirection: isUser ? "row-reverse" : "row" } },
              !isUser && React.createElement(CoachIcon, { size: 32 }),
              React.createElement('div', {
                style: {
                  background: isUser ? "#4f46e5" : "var(--surface-card)",
                  color: isUser ? "#fff" : "var(--text-body)",
                  border: isUser ? "none" : "1px solid var(--border-subtle)",
                  borderRadius: 16,
                  borderTopLeftRadius: !isUser ? 4 : 16,
                  borderTopRightRadius: isUser ? 4 : 16,
                  padding: "10px 14px", maxWidth: "80%", fontSize: 13, lineHeight: 1.65
                }
              }, fmtMsg(m.text))
            ),
            // MCQ answer buttons
            mcqOpts && !isAnswered && React.createElement('div', { style: { paddingLeft: 44, display: "flex", flexDirection: "column", gap: 8, maxWidth: 480, width: "100%" } },
              ...mcqOpts.map(opt =>
                React.createElement('button', {
                  key: opt.letter,
                  onClick: () => {
                    setAnsweredQuiz(prev => ({ ...prev, [i]: opt.letter }));
                    send(opt.letter.toLowerCase(), opt.letter + " — " + opt.label);
                  },
                  style: { display: "flex", alignItems: "center", gap: 12, background: "var(--surface-card)", border: "1px solid var(--border-default)", borderRadius: 10, padding: "10px 14px", cursor: "pointer", fontFamily: "var(--font-sans)", fontSize: 13, color: "var(--text-body)", textAlign: "left" }
                },
                  React.createElement('span', { style: { width: 26, height: 26, borderRadius: "50%", background: "#e0e7ff", color: "#4338ca", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0 } }, opt.letter),
                  opt.label
                )
              )
            ),
            mcqOpts && isAnswered && React.createElement('div', { style: { paddingLeft: 44 } },
              React.createElement('span', { style: { fontSize: 11, color: "var(--text-faint)" } }, "Answered: ",
                React.createElement('strong', { style: { color: "#4f46e5" } }, answeredQuiz[i]))
            )
          );
        }),

        // Typing indicator
        typing && React.createElement('div', { style: { display: "flex", gap: 12, alignItems: "flex-start" } },
          React.createElement(CoachIcon, { size: 32 }),
          React.createElement('div', {
            style: { background: "var(--surface-card)", border: "1px solid var(--border-subtle)", borderRadius: 16, borderTopLeftRadius: 4, padding: "14px 18px", display: "flex", gap: 5, alignItems: "center" }
          },
            ...[0,1,2].map(d =>
              React.createElement('span', {
                key: d,
                style: { width: 7, height: 7, borderRadius: "50%", background: "#6366f1", animation: "aiTyping 1.2s ease-in-out infinite", animationDelay: d * 0.2 + "s" }
              })
            )
          )
        ),

        // Contextual chips after AI response
        chips && React.createElement('div', { style: { paddingLeft: 44, display: "flex", flexWrap: "wrap", gap: 8 } },
          ...chips.map((c, ci) =>
            React.createElement('button', {
              key: ci, onClick: () => send(c),
              style: { border: "1px solid #c7d2fe", background: "#eef2ff", color: "#4338ca", borderRadius: 999, padding: "6px 14px", fontSize: 11, fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-sans)" }
            }, c)
          )
        )
      ),

      // Input bar
      React.createElement('div', {
        style: { padding: "12px 16px", borderTop: "1px solid var(--border-subtle)", background: "var(--surface-card)", display: "flex", gap: 8, alignItems: "flex-end" }
      },
        React.createElement('textarea', {
          value: input,
          onChange: e => setInput(e.target.value),
          onKeyDown: e => {
            if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
          },
          placeholder: "Ask your coach anything… (Enter to send, Shift+Enter for new line)",
          rows: 1,
          style: { flex: 1, border: "1px solid var(--border-default)", borderRadius: 12, padding: "10px 14px", fontSize: 13, fontFamily: "var(--font-sans)", color: "var(--text-body)", background: "var(--surface-page)", resize: "none", outline: "none", lineHeight: 1.5, maxHeight: 100, overflowY: "auto" }
        }),
        React.createElement('button', {
          onClick: () => send(input),
          disabled: !input.trim() || typing,
          style: { background: input.trim() && !typing ? "#4f46e5" : "#c7d2fe", color: "white", border: "none", borderRadius: 12, padding: "10px 18px", fontSize: 13, fontWeight: 600, cursor: input.trim() && !typing ? "pointer" : "default", fontFamily: "var(--font-sans)", transition: "background 0.15s", whiteSpace: "nowrap" }
        }, "Send →")
      )
    )
  );
}

Object.assign(window, { AIChat });
