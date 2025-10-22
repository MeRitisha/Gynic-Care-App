import { KNOWLEDGE_BASE } from './knowledgeBase';
const TOPIC_KEYWORDS = Object.fromEntries(Object.entries(KNOWLEDGE_BASE).map(([topic, entry]) => [
    topic,
    [
        topic.replace('_', ' '),
        ...entry.intents,
        ...entry.faqs.map((x) => x.q),
        ...entry.faqs.map((x) => x.a),
    ]
        .join(' ')
        .toLowerCase()
        .split(/[^a-z0-9+#]+/)
        .filter(Boolean),
]));
export function classifyUserText(text) {
    const tokens = text.toLowerCase().split(/[^a-z0-9+#]+/).filter(Boolean);
    let best = {
        topic: null,
        score: 0,
        terms: [],
    };
    for (const topic of Object.keys(TOPIC_KEYWORDS)) {
        const keywords = new Set(TOPIC_KEYWORDS[topic]);
        const matched = tokens.filter((t) => keywords.has(t));
        const score = matched.length / Math.max(5, tokens.length);
        if (score > best.score) {
            best = { topic, score, terms: matched.slice(0, 10) };
        }
    }
    const confidence = Math.min(1, best.score * 3);
    return { topic: best.topic, confidence, matchedTerms: best.terms };
}
