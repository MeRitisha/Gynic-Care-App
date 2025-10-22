export type TopicKey =
  | 'periods'
  | 'contraception'
  | 'pregnancy'
  | 'fertility'
  | 'pcos'
  | 'endometriosis'
  | 'uti'
  | 'yeast'
  | 'bv'
  | 'sti'
  | 'pap_smear'
  | 'hpv'
  | 'menopause'
  | 'pelvic_pain'
  | 'bleeding'
  | 'breast_health';

export interface KBEntry {
  topic: TopicKey;
  intents: string[];
  summary: string;
  faqs: Array<{ q: string; a: string }>;
  references?: string[];
}

export const KNOWLEDGE_BASE: Record<TopicKey, KBEntry> = {
  periods: {
    topic: 'periods',
    intents: ['cycle', 'late', 'missed', 'PMS', 'cramps', 'dysmenorrhea'],
    summary:
      'Menstrual cycles typically range 21–35 days. Variations can be normal. Severe pain, heavy bleeding, or cycles <21 or >90 days warrant evaluation.',
    faqs: [
      {
        q: 'My period is late, what should I do?',
        a: 'If sexually active, take a pregnancy test after the first missed period (first morning urine). Stress, illness, travel, weight changes and intense exercise can also delay periods. Seek care if >90 days without a period or if you have severe pain or heavy bleeding.',
      },
      {
        q: 'How to relieve menstrual cramps?',
        a: 'Heat, NSAIDs like ibuprofen (if safe for you), light movement, hydration and rest help. If pain is severe or impacts daily life, discuss options like hormonal contraception or evaluation for endometriosis.',
      },
    ],
    references: ['ACOG patient education on menstruation'],
  },
  contraception: {
    topic: 'contraception',
    intents: ['pill', 'IUD', 'implant', 'shot', 'emergency contraception', 'plan B'],
    summary:
      'Effective methods include IUDs, implants, pills, patch, ring, shot, condoms. Method choice depends on preferences, health, and contraindications.',
    faqs: [
      {
        q: 'How effective is Plan B?',
        a: 'Levonorgestrel emergency contraception works best within 72 hours, up to 120 hours with decreasing efficacy. Consider ulipristal (Ella) within 120 hours and copper IUD within 5 days as most effective.',
      },
      {
        q: 'Which birth control is best for me?',
        a: 'No one-size-fits-all. Consider effectiveness, side effects, bleeding profile, ease of use, and medical history (e.g., migraines with aura, smoking, blood clot risk). A clinician can help personalize.',
      },
    ],
    references: ['CDC contraception effectiveness chart'],
  },
  pregnancy: {
    topic: 'pregnancy',
    intents: ['first trimester', 'nausea', 'bleeding', 'movement', 'prenatal vitamins'],
    summary:
      'Early pregnancy symptoms vary. Start prenatal vitamins with folic acid. Seek urgent care for heavy bleeding, severe pain, fainting, or severe vomiting.',
    faqs: [
      { q: 'Is spotting normal?', a: 'Light spotting can be common. Heavy bleeding, clots, or pain require urgent evaluation.' },
      { q: 'What to take for nausea?', a: 'Small frequent meals, ginger, vitamin B6. Discuss doxylamine/B6 combo with your clinician if persistent.' },
    ],
  },
  fertility: {
    topic: 'fertility',
    intents: ['trying to conceive', 'ovulation', 'timing', 'infertility'],
    summary:
      'Fertility peaks in the 20s–early 30s. Timed intercourse around ovulation improves chances. Seek evaluation after 12 months (<35) or 6 months (≥35).',
    faqs: [
      { q: 'How to track ovulation?', a: 'OPKs, basal body temperature, and cervical mucus tracking can help. Ovulation typically occurs ~14 days before the next period.' },
    ],
  },
  pcos: {
    topic: 'pcos',
    intents: ['irregular periods', 'acne', 'hair growth', 'weight'],
    summary:
      'PCOS involves ovulatory dysfunction and androgen excess. Management focuses on cycle regulation, metabolic health, and symptom relief.',
    faqs: [
      { q: 'Can PCOS affect fertility?', a: 'Yes, due to irregular ovulation. Ovulation induction and lifestyle measures can help. See a specialist if trying to conceive without success.' },
    ],
  },
  endometriosis: {
    topic: 'endometriosis',
    intents: ['pelvic pain', 'painful periods', 'dyspareunia'],
    summary:
      'Endometriosis causes inflammatory pain often cyclical. First-line management includes NSAIDs and hormonal suppression; definitive diagnosis may require laparoscopy.',
    faqs: [],
  },
  uti: {
    topic: 'uti',
    intents: ['burning urination', 'frequency', 'urgency'],
    summary:
      'UTIs present with dysuria, frequency, urgency. Hydration helps. Seek care for fever, flank pain, or if pregnant.',
    faqs: [
      { q: 'Can I treat a UTI at home?', a: 'Hydrate and consider phenazopyridine for symptom relief (short-term). Antibiotics may be needed; seek care if symptoms persist or you have fever/flank pain.' },
    ],
  },
  yeast: {
    topic: 'yeast',
    intents: ['itching', 'thick discharge'],
    summary:
      'Yeast infections cause itching and thick white discharge. Over-the-counter azoles help; see a clinician if recurrent or uncertain diagnosis.',
    faqs: [],
  },
  bv: {
    topic: 'bv',
    intents: ['odor', 'thin discharge'],
    summary:
      'BV causes thin gray discharge with fishy odor. Diagnosis is clinical; antibiotics treat. Recurrent cases are common.',
    faqs: [],
  },
  sti: {
    topic: 'sti',
    intents: ['chlamydia', 'gonorrhea', 'syphilis', 'hiv', 'herpes', 'warts'],
    summary:
      'STIs can be asymptomatic. Regular screening recommended based on risk. Condoms reduce transmission; vaccines help prevent HPV and hepatitis B.',
    faqs: [],
  },
  pap_smear: {
    topic: 'pap_smear',
    intents: ['screening', 'abnormal pap', 'ASCUS'],
    summary:
      'Cervical screening intervals depend on age and test type. Abnormal results need specific follow-up; HPV status guides management.',
    faqs: [],
  },
  hpv: {
    topic: 'hpv',
    intents: ['warts', 'vaccine', 'positive hpv'],
    summary:
      'HPV is common. Many infections clear spontaneously. Vaccination up to age 26 (and 27–45 via shared decision-making).',
    faqs: [],
  },
  menopause: {
    topic: 'menopause',
    intents: ['hot flashes', 'HRT', 'irregular periods'],
    summary:
      'Menopause is 12 months without a period. Vasomotor symptoms can be treated with HRT if benefits outweigh risks; nonhormonal options exist.',
    faqs: [],
  },
  pelvic_pain: {
    topic: 'pelvic_pain',
    intents: ['acute pain', 'ectopic concern', 'ovarian cyst'],
    summary:
      'Pelvic pain has many causes. Red flags: severe unilateral pain, fever, fainting, positive pregnancy test—seek urgent evaluation.',
    faqs: [],
  },
  bleeding: {
    topic: 'bleeding',
    intents: ['heavy bleeding', 'postcoital bleeding', 'intermenstrual'],
    summary:
      'Abnormal bleeding patterns vary. Track cycles, consider pregnancy test, and seek care for soaking ≥1 pad/tampon per hour, dizziness, or anemia symptoms.',
    faqs: [],
  },
  breast_health: {
    topic: 'breast_health',
    intents: ['lump', 'pain', 'discharge', 'screening', 'mammogram'],
    summary:
      'Most breast lumps are benign but any new persistent mass should be evaluated. Routine screening mammography starting at age recommendations per guidelines.',
    faqs: [],
  },
};
