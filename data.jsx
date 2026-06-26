// AI Exam Coach — shared mock data for the UI kit
const COURSES = [
  {
    id: "bio", name: "A-Level Biology", subject: "Biology", examBoard: "AQA", examTypeId: "alevel",
    color: "var(--subject-indigo)", daysAway: 23, readinessPct: 62, confidencePct: 60,
    targetGrade: "A", predictedGrade: "B", gradeProbability: 62, riskLevel: "medium",
    paceStatus: "slightly_behind", todayCount: 2, recommendedSessions: 3, topicCount: 18,
    weakTopics: ["Cellular respiration", "Genetics & inheritance", "Protein synthesis"],
    forecastOnTrack: "A", forecastMissed: "B",
    remainingWork: { sessions: 8, papers: 3, hours: 22 },
  },
  {
    id: "chem", name: "A-Level Chemistry", subject: "Chemistry", examBoard: "AQA", examTypeId: "alevel",
    color: "var(--subject-rose)", daysAway: 28, readinessPct: 38, confidencePct: 35,
    targetGrade: "A", predictedGrade: "C", gradeProbability: 31, riskLevel: "high",
    paceStatus: "very_behind", todayCount: 1, recommendedSessions: 5, topicCount: 12,
    weakTopics: ["Organic chemistry", "Reaction rates & equilibria", "Electrochemistry", "Thermodynamics"],
    forecastOnTrack: "B", forecastMissed: "C",
    remainingWork: { sessions: 14, papers: 5, hours: 36 },
  },
  {
    id: "hist", name: "A-Level History", subject: "History", examBoard: "AQA", examTypeId: "alevel",
    color: "var(--subject-teal)", daysAway: 41, readinessPct: 84, confidencePct: 80,
    targetGrade: "A*", predictedGrade: "A", gradeProbability: 78, riskLevel: "low",
    paceStatus: "on_track", todayCount: 0, recommendedSessions: 2, topicCount: 9,
    weakTopics: ["Cold War origins"],
    forecastOnTrack: "A*", forecastMissed: "A",
    remainingWork: { sessions: 4, papers: 2, hours: 10 },
  },
];

const TODAY_SESSIONS = [
  { id: "s1", subject: "A-Level Biology", color: "var(--subject-indigo)", topic: "Cellular respiration", difficulty: 3, review: 2, est: 45,
    retention: 41, confidenceTrend: "decreasing", examRelevance: "high", lastReviewed: "8 days ago", expectedOutcome: "Biology readiness 62% → 64%" },
  { id: "s2", subject: "A-Level Chemistry", color: "var(--subject-rose)", topic: "Reaction rates & equilibria", difficulty: 2, review: 1, est: 45,
    retention: 55, confidenceTrend: "stable", examRelevance: "high", lastReviewed: "4 days ago", expectedOutcome: "Chemistry readiness 38% → 41%" },
  { id: "s3", subject: "A-Level Biology", color: "var(--subject-indigo)", topic: "DNA replication", difficulty: 1, review: 4, est: 30,
    retention: 72, confidenceTrend: "increasing", examRelevance: "medium", lastReviewed: "3 days ago", expectedOutcome: "Reinforce Biology retention" },
];

const WEEK = [
  { label: "Mon", date: 9, scheduled: 3, completed: 3, sessions: [
    { subject: "Biology", topic: "Photosynthesis", color: "var(--subject-indigo)", done: true, duration: 45 },
    { subject: "Chemistry", topic: "Atomic structure", color: "var(--subject-rose)", done: true, duration: 45 },
    { subject: "History", topic: "WW1 causes", color: "var(--subject-teal)", done: true, duration: 30 },
  ]},
  { label: "Tue", date: 10, scheduled: 2, completed: 2, sessions: [
    { subject: "Biology", topic: "Cell division", color: "var(--subject-indigo)", done: true, duration: 45 },
    { subject: "Chemistry", topic: "Bonding & structure", color: "var(--subject-rose)", done: true, duration: 45 },
  ]},
  { label: "Wed", date: 11, scheduled: 3, completed: 1, today: true, sessions: [
    { subject: "Biology", topic: "Cellular respiration", color: "var(--subject-indigo)", done: true, duration: 45 },
    { subject: "Chemistry", topic: "Reaction rates & equilibria", color: "var(--subject-rose)", done: false, duration: 45 },
    { subject: "Biology", topic: "DNA replication", color: "var(--subject-indigo)", done: false, duration: 30 },
  ]},
  { label: "Thu", date: 12, scheduled: 2, completed: 0, sessions: [
    { subject: "Chemistry", topic: "Organic chemistry", color: "var(--subject-rose)", done: false, duration: 60 },
    { subject: "History", topic: "Cold War origins", color: "var(--subject-teal)", done: false, duration: 45 },
  ]},
  { label: "Fri", date: 13, scheduled: 2, completed: 0, sessions: [
    { subject: "Biology", topic: "Genetics & inheritance", color: "var(--subject-indigo)", done: false, duration: 45 },
    { subject: "Chemistry", topic: "Electrochemistry", color: "var(--subject-rose)", done: false, duration: 45 },
  ]},
  { label: "Sat", date: 14, scheduled: 0, completed: 0, sessions: [] },
  { label: "Sun", date: 15, scheduled: 2, completed: 0, sessions: [
    { subject: "Biology", topic: "Protein synthesis", color: "var(--subject-indigo)", done: false, duration: 45 },
    { subject: "History", topic: "Korean War", color: "var(--subject-teal)", done: false, duration: 30 },
  ]},
];

const MASTERY = [
  { topic: "Cellular respiration", subject: "Biology", last: "2 days ago", ease: 1.9, next: "Tomorrow", tone: "hard" },
  { topic: "DNA replication", subject: "Biology", last: "Yesterday", ease: 2.6, next: "In 7 days", tone: "easy" },
  { topic: "Reaction rates", subject: "Chemistry", last: "3 days ago", ease: 2.1, next: "Today", tone: "medium" },
  { topic: "Cold War origins", subject: "History", last: "Today", ease: 2.9, next: "In 14 days", tone: "easy" },
];

const WEAKNESS_ALERTS = [
  {
    id: "w1", subject: "Chemistry", topic: "Organic Chemistry", color: "var(--subject-rose)",
    reasons: ["4 incorrect answers in a row", "Last reviewed 12 days ago", "Exam in 18 days"],
    priority: "high", reviewWithin: "48 hours",
    sessionRef: { id: "w-s1", subject: "A-Level Chemistry", color: "var(--subject-rose)", topic: "Organic chemistry", difficulty: 3, review: 1, est: 60 },
  },
];

const WEEKLY_REVIEW = {
  weekLabel: "June 16–22",
  completed: 14, missed: 3, totalHours: 10.5,
  confidenceChange: +8,
  probChanges: [
    { subject: "Biology",   color: "var(--subject-indigo)", from: 54, to: 62 },
    { subject: "Chemistry", color: "var(--subject-rose)",   from: 24, to: 31 },
    { subject: "History",   color: "var(--subject-teal)",   from: 76, to: 78 },
  ],
  adaptedPlan: {
    original:      [{ subject: "Biology", sessions: 3 }, { subject: "Chemistry", sessions: 4 }, { subject: "History", sessions: 2 }],
    recalculated:  [{ subject: "Biology", sessions: 2 }, { subject: "Chemistry", sessions: 6 }, { subject: "History", sessions: 2 }],
    reason: "Chemistry risk increased significantly — needs 2 extra sessions.",
  },
  recommendation: "Prioritise Organic Chemistry and Electrochemistry. Aim for 6 Chemistry sessions next week.",
};

const SIMULATIONS = [
  { label: "A", hours: 8, results: [
    { subject: "Biology",   color: "var(--subject-indigo)", grade: "A",  prob: 62 },
    { subject: "Chemistry", color: "var(--subject-rose)",   grade: "B",  prob: 48 },
    { subject: "History",   color: "var(--subject-teal)",   grade: "A",  prob: 84 },
  ]},
  { label: "B", hours: 12, results: [
    { subject: "Biology",   color: "var(--subject-indigo)", grade: "A*", prob: 81 },
    { subject: "Chemistry", color: "var(--subject-rose)",   grade: "A",  prob: 67 },
    { subject: "History",   color: "var(--subject-teal)",   grade: "A",  prob: 91 },
  ]},
];

Object.assign(window, { COURSES, TODAY_SESSIONS, WEEK, MASTERY, WEAKNESS_ALERTS, WEEKLY_REVIEW, SIMULATIONS });
