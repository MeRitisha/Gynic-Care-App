export type AgentResponseType = 'answer' | 'triage' | 'out_of_scope' | 'clarify';
export interface AgentResponse {
    type: AgentResponseType;
    text: string;
    followUps?: string[];
    citations?: string[];
    safety?: {
        disclaimers: string[];
        urgency?: 'routine' | 'urgent' | 'emergency';
    };
    topic?: string | null;
    intent?: string | null;
}
export interface AgentConfig {
    locale?: string;
    tone?: 'concise' | 'detailed' | 'empathetic';
    disclaimersEnabled?: boolean;
}
export interface ConversationMessage {
    role: 'user' | 'assistant' | 'system';
    text: string;
    timestamp: number;
}
export interface TriageFlag {
    id: string;
    label: string;
    severity: 'urgent' | 'emergency';
    rationale: string;
}
export interface TriageResult {
    flags: TriageFlag[];
    highestSeverity?: 'urgent' | 'emergency';
    recommendation?: string;
}
