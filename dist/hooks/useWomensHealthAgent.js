import { useMemo, useRef, useState } from 'react';
import { WomensHealthAgent } from '@agent/healthcare/agent';
export function useWomensHealthAgent(options = {}) {
    const agent = useMemo(() => new WomensHealthAgent(options), [options]);
    const [messages, setMessages] = useState([]);
    const lastIdRef = useRef(0);
    function nextId() {
        lastIdRef.current += 1;
        return String(lastIdRef.current);
    }
    function send(userText) {
        const userMsg = { id: nextId(), role: 'user', text: userText, ts: Date.now() };
        const response = agent.respond(userText);
        const assistantMsg = { id: nextId(), role: 'assistant', text: response.text, ts: Date.now() };
        setMessages((prev) => [...prev, userMsg, assistantMsg]);
        return response;
    }
    return { send, messages };
}
