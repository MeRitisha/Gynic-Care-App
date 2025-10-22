import { TriageFlag, TriageResult } from './types';

const RED_FLAGS: Array<{ pattern: RegExp; id: string; label: string; severity: 'urgent' | 'emergency'; rationale: string }> = [
  { pattern: /pregnan|positive\s*test|late\s*period.*pain|ectopic/i, id: 'ectopic_risk', label: 'Possible ectopic pregnancy', severity: 'emergency', rationale: 'Pregnancy with severe unilateral pain, dizziness, or heavy bleeding is an emergency.' },
  { pattern: /faint(ing)?|passing out|syncope/i, id: 'syncope', label: 'Fainting or syncope', severity: 'emergency', rationale: 'Could indicate hemodynamic instability.' },
  { pattern: /soaking (a|1|one) (pad|tampon) (per|an) hour/i, id: 'hemorrhage', label: 'Heavy bleeding', severity: 'urgent', rationale: 'Risk of significant blood loss or anemia.' },
  { pattern: /fever|chills|102|39\.?\d?/i, id: 'fever', label: 'Fever', severity: 'urgent', rationale: 'Infection complication possible.' },
  { pattern: /severe pain|10\/10|worst pain/i, id: 'severe_pain', label: 'Severe pain', severity: 'urgent', rationale: 'Severe pain warrants prompt evaluation.' },
  { pattern: /postmenopausal.*bleeding/i, id: 'postmeno_bleeding', label: 'Postmenopausal bleeding', severity: 'urgent', rationale: 'Needs evaluation for endometrial pathology.' },
  { pattern: /breast.*(bloody|spontaneous).*discharge/i, id: 'nipple_discharge', label: 'Bloody nipple discharge', severity: 'urgent', rationale: 'Could be pathologic discharge; needs evaluation.' },
  { pattern: /pregnan.*bleed|clots.*pregnan/i, id: 'preg_bleeding', label: 'Pregnancy with bleeding', severity: 'urgent', rationale: 'Requires clinical assessment.' },
  { pattern: /pelvic inflammatory|PID|high risk STI.*pain/i, id: 'pid_risk', label: 'Possible PID', severity: 'urgent', rationale: 'Untreated PID can cause infertility or abscess.' },
];

export function triageText(userText: string): TriageResult {
  const flags: TriageFlag[] = [];
  for (const r of RED_FLAGS) {
    if (r.pattern.test(userText)) {
      flags.push({ id: r.id, label: r.label, severity: r.severity, rationale: r.rationale });
    }
  }
  const highest = flags.find((f) => f.severity === 'emergency') ? 'emergency' : flags.find((f) => f.severity === 'urgent') ? 'urgent' : undefined;
  const recommendation = highest === 'emergency'
    ? 'This may be an emergency. Call local emergency services or go to the nearest ER now.'
    : highest === 'urgent'
    ? 'Please seek urgent in-person care as soon as possible (same-day clinic, urgent care, or ER based on availability).'
    : undefined;
  return { flags, highestSeverity: highest, recommendation };
}
