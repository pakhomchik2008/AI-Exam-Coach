// AI Exam Coach — Phase C shared study data & defaults
const PHASE_C_CARDS_KEY    = 'aicoach_cards_v1';
const PHASE_C_MISTAKES_KEY = 'aicoach_mistakes_v1';

const DEFAULT_CARDS = [
  { id:'fc1', front:'Where does glycolysis occur?', back:'In the cytoplasm (cytosol) — not the mitochondria. Glucose → 2× pyruvate + 2 ATP net + 2 NADH.', subject:'Biology', topic:'Cellular Respiration', ease:2.1, dueNow:true },
  { id:'fc2', front:'What is the net ATP yield of glycolysis?', back:'2 ATP net (4 produced, 2 consumed). Also yields 2 NADH and 2 pyruvate molecules.', subject:'Biology', topic:'Cellular Respiration', ease:2.4, dueNow:true },
  { id:'fc3', front:'What is the role of NADPH in the Calvin cycle?', back:'NADPH transfers hydrogen to reduce glycerate-3-phosphate (GP) to glyceraldehyde-3-phosphate (G3P) — the key reduction step.', subject:'Biology', topic:'Photosynthesis', ease:2.6, dueNow:false },
  { id:'fc4', front:'What does a catalyst do to activation energy?', back:'A catalyst lowers the activation energy needed for a reaction, increasing rate without being consumed.', subject:'Chemistry', topic:'Reaction Rates', ease:1.8, dueNow:true },
  { id:'fc5', front:"State Le Chatelier's principle.", back:"If a system at equilibrium is disturbed, it shifts to oppose the change and restore equilibrium.", subject:'Chemistry', topic:'Equilibria', ease:2.9, dueNow:false },
  { id:'fc6', front:'What are the products of one Krebs cycle turn?', back:'3 NADH, 1 FADH₂, 1 ATP (or GTP), 2 CO₂. Cycle turns twice per glucose.', subject:'Biology', topic:'Cellular Respiration', ease:1.9, dueNow:true },
];

const DEFAULT_QUIZ = [
  { id:'q1', question:'Where does glycolysis occur in the cell?', options:['Mitochondrial matrix','Thylakoid membrane','Cytoplasm','Nucleus'], correct:2, topic:'Cellular Respiration', difficulty:1 },
  { id:'q2', question:'What is the correct sequence of aerobic respiration stages?', options:['Krebs → Glycolysis → Oxidative phosphorylation','Glycolysis → Krebs cycle → Oxidative phosphorylation','Oxidative phosphorylation → Glycolysis → Krebs','Glycolysis → Oxidative phosphorylation → Krebs'], correct:1, topic:'Cellular Respiration', difficulty:2 },
  { id:'q3', question:'Which molecule is the final electron acceptor in oxidative phosphorylation?', options:['NAD⁺','FADH₂','Oxygen','ADP'], correct:2, topic:'Cellular Respiration', difficulty:2 },
  { id:'q4', question:'What is the role of NADPH in the Calvin cycle?', options:['Splits water in photolysis','Transfers H to reduce GP to G3P','Absorbs light energy','Produces ATP directly'], correct:1, topic:'Photosynthesis', difficulty:2 },
  { id:'q5', question:'A catalyst increases reaction rate by:', options:['Adding energy to reactants','Lowering activation energy','Increasing concentration','Raising temperature'], correct:1, topic:'Reaction Rates', difficulty:1 },
  { id:'q6', question:"Le Chatelier's principle states an equilibrium system:", options:['Speeds up when heated','Opposes any change applied to it','Always shifts towards products','Maximises entropy'], correct:1, topic:'Equilibria', difficulty:2 },
];

const DEFAULT_MISTAKES = [
  { id:'e1', question:'Where does glycolysis occur?', studentAnswer:'In the mitochondria', correctAnswer:'In the cytoplasm', subject:'Biology', topic:'Cellular Respiration', date:'3 days ago', count:2 },
  { id:'e2', question:'Net ATP yield of glycolysis?', studentAnswer:'4 ATP', correctAnswer:'2 ATP net (4 produced, 2 used)', subject:'Biology', topic:'Cellular Respiration', date:'2 days ago', count:1 },
  { id:'e3', question:'Name the functional group in an alcohol.', studentAnswer:'Carbonyl group', correctAnswer:'Hydroxyl group (–OH)', subject:'Chemistry', topic:'Organic Chemistry', date:'5 days ago', count:3 },
  { id:'e4', question:'What type of bond joins amino acids?', studentAnswer:'Hydrogen bond', correctAnswer:'Peptide bond (condensation reaction)', subject:'Biology', topic:'Protein Synthesis', date:'1 day ago', count:2 },
  { id:'e5', question:'Define activation energy.', studentAnswer:'The energy released in a reaction', correctAnswer:'The minimum energy needed for a reaction to occur', subject:'Chemistry', topic:'Reaction Rates', date:'4 days ago', count:1 },
];

const ALL_ACHIEVEMENTS = [
  { id:'a1', title:'First Study Session', desc:'Complete your first active recall session', icon:'🃏', unlocked:true, date:'2 days ago' },
  { id:'a2', title:'Perfect Quiz', desc:'Score 100% on any quiz', icon:'💯', unlocked:false, progress:85 },
  { id:'a3', title:'Weakness Conquered', desc:'Study your weakest topic 3 times', icon:'🎯', unlocked:false, progress:67 },
  { id:'a4', title:'100 Cards Reviewed', desc:'Review 100 flashcards total', icon:'📚', unlocked:true, date:'Today' },
  { id:'a5', title:'Mock Exam Complete', desc:'Complete your first mock exam', icon:'📝', unlocked:false, progress:0 },
  { id:'a6', title:'7-Day Consistency', desc:'Study every day for 7 days', icon:'🔥', unlocked:false, progress:71 },
  { id:'a7', title:'Grade +10%', desc:'Increase target grade probability by 10%', icon:'📈', unlocked:true, date:'5 days ago' },
  { id:'a8', title:'Mistake Mastered', desc:'Correctly answer a previously missed question', icon:'✓', unlocked:true, date:'Yesterday' },
];

Object.assign(window, { PHASE_C_CARDS_KEY, PHASE_C_MISTAKES_KEY, DEFAULT_CARDS, DEFAULT_QUIZ, DEFAULT_MISTAKES, ALL_ACHIEVEMENTS });
