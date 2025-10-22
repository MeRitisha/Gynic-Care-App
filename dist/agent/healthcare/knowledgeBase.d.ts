export type TopicKey = 'periods' | 'contraception' | 'pregnancy' | 'fertility' | 'pcos' | 'endometriosis' | 'uti' | 'yeast' | 'bv' | 'sti' | 'pap_smear' | 'hpv' | 'menopause' | 'pelvic_pain' | 'bleeding' | 'breast_health';
export interface KBEntry {
    topic: TopicKey;
    intents: string[];
    summary: string;
    faqs: Array<{
        q: string;
        a: string;
    }>;
    references?: string[];
}
export declare const KNOWLEDGE_BASE: Record<TopicKey, KBEntry>;
