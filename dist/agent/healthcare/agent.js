import { KNOWLEDGE_BASE } from './knowledgeBase';
import { classifyUserText } from './classifier';
import { triageText } from './triage';
export class WomensHealthAgent {
    constructor(config = {}) {
        this.config = config;
    }
    respond(userText) {
        const disclaimersEnabled = this.config.disclaimersEnabled !== false;
        const disclaimers = disclaimersEnabled
            ? [
                'This is general educational information and not a diagnosis. If symptoms are severe or worsening, seek in-person care.',
            ]
            : [];
        const triage = triageText(userText);
        if (triage.highestSeverity) {
            return {
                type: 'triage',
                text: triage.recommendation ?? 'Please seek prompt in-person care.',
                safety: {
                    disclaimers,
                    urgency: triage.highestSeverity,
                },
                followUps: [
                    'Where are you located? If you need help finding urgent care, say "help me find care".',
                ],
                citations: triage.flags.map((f) => f.label),
                topic: 'triage',
            };
        }
        const classification = classifyUserText(userText);
        if (!classification.topic || classification.confidence < 0.25) {
            return {
                type: 'clarify',
                text: "I can help with women's gynecological health. Could you share a bit more (symptoms, timing, age, pregnancy status)?",
                safety: { disclaimers },
                followUps: [
                    'How long has this been going on?',
                    'Any fever, severe pain, or heavy bleeding?',
                    'Are you sexually active or could you be pregnant?',
                ],
            };
        }
        const kb = KNOWLEDGE_BASE[classification.topic];
        const brief = this.config.tone === 'detailed' ? kb.summary : kb.summary.split('. ').slice(0, 2).join('. ') + '.';
        const faqs = kb.faqs.slice(0, 2).map((f) => `Q: ${f.q}\nA: ${f.a}`);
        return {
            type: 'answer',
            text: [brief, ...faqs].join('\n\n'),
            followUps: [
                'Any red flags: severe pain, heavy bleeding, fever, fainting?',
                'Would you like prevention tips or when-to-see-a-clinician guidance?',
            ],
            citations: kb.references ?? [],
            safety: { disclaimers, urgency: 'routine' },
            topic: kb.topic,
            intent: classification.matchedTerms[0] ?? null,
        };
    }
}
