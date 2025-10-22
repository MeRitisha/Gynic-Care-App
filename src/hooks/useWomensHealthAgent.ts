import { useMemo, useRef, useState } from 'react';
import { WomensHealthAgent } from '@agent/healthcare/agent';
import { AgentConfig, AgentResponse } from '@agent/healthcare/types';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  ts: number;
}

export interface UseAgentOptions extends AgentConfig {}

export function useWomensHealthAgent(options: UseAgentOptions = {}) {
  const agent = useMemo(() => new WomensHealthAgent(options), [options]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const lastIdRef = useRef(0);

  function nextId() {
    lastIdRef.current += 1;
    return String(lastIdRef.current);
  }

  function send(userText: string): AgentResponse {
    const userMsg: ChatMessage = { id: nextId(), role: 'user', text: userText, ts: Date.now() };
    const response = agent.respond(userText);
    const assistantMsg: ChatMessage = { id: nextId(), role: 'assistant', text: response.text, ts: Date.now() };
    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    return response;
  }

  return { send, messages };
}
