export type AgentMessage = { role: 'user' | 'assistant'; content: string };

// Minimal curated KB. Non-exhaustive; educational only.
const KNOWLEDGE_BASE: Array<{ topic: string; qa: Array<{ q: string; a: string }> }> = [
  {
    topic: 'menstrual health',
    qa: [
      {
        q: 'irregular periods',
        a:
          'Irregular periods can be caused by stress, weight change, thyroid issues, PCOS, perimenopause, or pregnancy. Track cycles, manage stress, and consider a pregnancy test if sexually active. If cycles are very frequent (>2/month), very infrequent (<1 every 3 months), or bleeding is heavy/long (>7 days), seek clinical evaluation.',
      },
      {
        q: 'painful periods dysmenorrhea',
        a:
          'Period cramps are common. Heat, NSAIDs (e.g., ibuprofen with food), gentle movement, and hydration can help. Severe pain, sudden pain, fever, vomiting, or pain outside periods warrants evaluation. Endometriosis can cause severe cramps—consider evaluation if pain is persistent or progressive.',
      },
    ],
  },
  {
    topic: 'contraception',
    qa: [
      {
        q: 'birth control options',
        a:
          'Common options: condoms, combined pill/patch/ring, progestin-only pill, injection, implant, hormonal IUD, copper IUD, diaphragm, fertility awareness, permanent methods. Choice depends on preferences, medical history (e.g., migraines with aura, blood clot risk), and goals. Condoms also help reduce STIs. Discuss with a clinician to personalize.',
      },
      {
        q: 'missed pill emergency contraception',
        a:
          'If you miss a combined pill: take as soon as remembered; if >24–48h, follow pack instructions and use condoms for 7 days. Emergency contraception: levonorgestrel within 3 days; ulipristal within 5 days; copper IUD up to 5 days after ovulation is most effective. Check drug interactions and breastfeeding guidance.',
      },
    ],
  },
  {
    topic: 'pregnancy',
    qa: [
      {
        q: 'early pregnancy symptoms test',
        a:
          'Early signs: missed period, nausea, breast tenderness, fatigue, frequent urination. Home urine tests are accurate from expected period day or later. If positive, start prenatal vitamins with folic acid and book prenatal care. If severe abdominal pain or bleeding, seek urgent care (rule out ectopic).',
      },
      {
        q: 'morning sickness hyperemesis',
        a:
          'Nausea in early pregnancy is common. Small frequent meals, ginger, vitamin B6/doxylamine may help. If unable to keep fluids down, have signs of dehydration, or weight loss, contact your clinician—hyperemesis gravidarum may require treatment.',
      },
    ],
  },
  {
    topic: 'pcos',
    qa: [
      {
        q: 'pcos symptoms diagnosis',
        a:
          'PCOS features: irregular periods, signs of high androgens (acne, hair growth), and polycystic ovaries. Management: cycle regulation (e.g., hormonal contraception), insulin sensitivity (nutrition, exercise; metformin in some), and targeted treatments for acne or hair. Seek clinical evaluation for personalized care.',
      },
    ],
  },
  {
    topic: 'endometriosis',
    qa: [
      {
        q: 'endometriosis symptoms management',
        a:
          'Symptoms: severe menstrual cramps, pain with sex, bowel/bladder symptoms, infertility. Management includes NSAIDs, hormonal therapies (COCs, progestins, LNG-IUD), and surgery in select cases. Early evaluation helps; consider referral to a gynecologist if symptoms are significant.',
      },
    ],
  },
  {
    topic: 'sti',
    qa: [
      {
        q: 'sti testing prevention',
        a:
          'Use condoms or dental dams. Regular testing if sexually active with new/multiple partners. Many STIs are asymptomatic. Seek care for discharge, sores, pelvic pain, or burning urination. Vaccines: HPV, hepatitis B. Prompt treatment and partner notification reduce complications.',
      },
    ],
  },
  {
    topic: 'menopause',
    qa: [
      {
        q: 'menopause symptoms hrt',
        a:
          'Symptoms: hot flashes, night sweats, mood changes, sleep disturbance, vaginal dryness. Lifestyle changes, non-hormonal options, and menopausal hormone therapy (if eligible) can help. Discuss risks/benefits (age, time since last period, cardiovascular/breast cancer history) with a clinician.',
      },
    ],
  },
];

const SYNONYMS: Record<string, string[]> = {
  period: ['menstruation', 'menses', 'cycle'],
  contraception: ['birth control', 'family planning'],
  pregnancy: ['pregnant', 'gestation'],
  sti: ['std', 'sexually transmitted infection', 'sexually transmitted disease'],
  pcos: ['polycystic ovarian syndrome'],
  menopause: ['perimenopause'],
  pain: ['cramps', 'dysmenorrhea'],
};

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function expandQuery(query: string): string[] {
  const base = normalize(query);
  const tokens = new Set(base.split(' '));
  for (const [key, syns] of Object.entries(SYNONYMS)) {
    if (tokens.has(key) || syns.some((s) => tokens.has(s))) {
      syns.forEach((s) => tokens.add(s));
      tokens.add(key);
    }
  }
  return Array.from(tokens);
}

function simpleRetrieve(query: string): string | null {
  const tokens = expandQuery(query);
  const joined = tokens.join(' ');
  let best: { score: number; answer: string } | null = null;
  for (const section of KNOWLEDGE_BASE) {
    for (const qa of section.qa) {
      const keywords = normalize(`${section.topic} ${qa.q}`);
      const hitCount = tokens.filter((t) => keywords.includes(t)).length;
      const score = hitCount / (tokens.length + 1);
      if (!best || score > best.score) {
        best = { score, answer: qa.a };
      }
    }
  }
  if (best && best.score > 0.05) return best.answer;
  return null;
}

function safetyTriage(userText: string): string | null {
  const t = normalize(userText);
  const redFlags = [
    { k: ['severe pain', 'worst pain', 'fainting', 'fever', 'chills'], msg: 'Severe pain, fainting, fever, or chills can be urgent.' },
    { k: ['pregnant', 'pregnancy', 'bleeding', 'heavy bleeding'], msg: 'Bleeding in pregnancy can be serious—seek urgent evaluation.' },
    { k: ['ectopic', 'one sided pain', 'shoulder pain'], msg: 'One-sided pain with pregnancy may be ectopic—urgent care is needed.' },
    { k: ['sexual assault', 'assaulted', 'rape'], msg: 'If you experienced sexual assault, consider immediate medical care and support resources.' },
    { k: ['suicidal', 'self harm', 'harm myself'], msg: 'If you feel unsafe or may harm yourself, seek immediate help or call your local emergency number.' },
  ];
  for (const r of redFlags) {
    if (r.k.some((kw) => t.includes(kw))) {
      return r.msg + ' If this may be an emergency, call your local emergency number now.';
    }
  }
  return null;
}

export class HealthAgent {
  async ask(userText: string, history: AgentMessage[]): Promise<AgentMessage> {
    const safety = safetyTriage(userText);
    const retrieved = simpleRetrieve(userText);

    const intro = 'I am an educational women\'s health assistant (not medical advice).';
    if (safety) {
      const content = `${intro}\n\nSafety note: ${safety}` + (retrieved ? `\n\nRelated info: ${retrieved}` : '');
      return { role: 'assistant', content };
    }

    if (retrieved) {
      return { role: 'assistant', content: `${intro}\n\n${retrieved}` };
    }

    return {
      role: 'assistant',
      content:
        `${intro}\n\nI may not have a direct answer. Could you share more details about your situation (age range, symptoms, timing, relevant medical history, medications, pregnancy possibility)? I can then provide tailored educational guidance.`,
    };
  }
}
