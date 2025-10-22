import React, { useMemo, useRef, useState } from 'react';
import { HealthAgent, type AgentMessage } from './agent/healthAgent';

function MessageBubble({ role, content }: { role: 'user' | 'assistant'; content: string }) {
  const isAssistant = role === 'assistant';
  return (
    <div style={{ display: 'flex', justifyContent: isAssistant ? 'flex-start' : 'flex-end', marginBottom: 8 }}>
      <div
        style={{
          maxWidth: '80%',
          padding: '10px 12px',
          borderRadius: 12,
          background: isAssistant ? '#f1f5f9' : '#e0f2fe',
          color: '#111827',
          border: '1px solid #e5e7eb',
          whiteSpace: 'pre-wrap',
        }}
      >
        {content}
      </div>
    </div>
  );
}

export function Chatbot(): JSX.Element {
  const agent = useMemo(() => new HealthAgent(), []);
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  const send = async () => {
    const text = input.trim();
    if (!text) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: text }]);
    setLoading(true);
    try {
      const reply = await agent.ask(text, messages);
      setMessages((prev) => [...prev, { role: 'assistant', content: reply.content }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' }), 0);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateRows: '1fr auto', height: '70vh', border: '1px solid #e5e7eb', borderRadius: 12, overflow: 'hidden', background: '#ffffff' }}>
      <div ref={listRef} style={{ overflowY: 'auto', padding: 12 }}>
        {messages.length === 0 && (
          <div style={{ color: '#6b7280', fontSize: 14 }}>
            Ask me about menstrual health, contraception, fertility, pregnancy, STI prevention, menopause, PCOS, endometriosis, and more. I provide evidence-based, non-judgmental guidance and safety triage. Not medical advice.
          </div>
        )}
        {messages.map((m, i) => (
          <MessageBubble key={i} role={m.role} content={m.content} />
        ))}
        {loading && <MessageBubble role="assistant" content="Thinking..." />}
      </div>
      <div style={{ display: 'flex', gap: 8, padding: 12, borderTop: '1px solid #e5e7eb' }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
          placeholder="Type your women's health question..."
          style={{ flex: 1, padding: '10px 12px', border: '1px solid #d1d5db', borderRadius: 8 }}
        />
        <button onClick={() => void send()} disabled={loading} style={{ padding: '10px 14px', background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8 }}>
          Send
        </button>
      </div>
    </div>
  );
}
