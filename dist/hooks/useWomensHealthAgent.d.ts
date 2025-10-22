import { AgentConfig, AgentResponse } from '@agent/healthcare/types';
export interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    text: string;
    ts: number;
}
export interface UseAgentOptions extends AgentConfig {
}
export declare function useWomensHealthAgent(options?: UseAgentOptions): {
    send: (userText: string) => AgentResponse;
    messages: ChatMessage[];
};
