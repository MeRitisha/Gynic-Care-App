import React, { useState } from 'react';
import { useWomensHealthAgent } from './hooks/useWomensHealthAgent';

export default function Chatbot() {
  const { send, messages } = useWomensHealthAgent({ tone: 'empathetic', disclaimersEnabled: true });
  const [lastResponse, setLastResponse] = useState<ReturnType<typeof send> | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const input = (data.get('q') as string) || '';
    if (!input.trim()) return;
    const res = send(input.trim());
    setLastResponse(res);
    e.currentTarget.reset();
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', fontFamily: 'system-ui, Arial' }}>
      <h2>Women\'s Health Assistant</h2>
      <ul style={{ listStyle: 'none', padding: 0, margin: '1rem 0' }}>
        {messages.map((m) => (
          <li key={m.id} style={{ padding: '0.5rem 0' }}>
            <strong>{m.role === 'user' ? 'You' : 'Assistant'}:</strong> {m.text}
          </li>
        ))}
      </ul>

      {lastResponse && (
        <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: 8, marginBottom: '1rem' }}>
          {lastResponse.safety?.urgency && (
            <div style={{ marginBottom: 6 }}>
              <span style={{
                background: lastResponse.safety.urgency === 'emergency' ? '#fee2e2' : lastResponse.safety.urgency === 'urgent' ? '#fef3c7' : '#e2e8f0',
                color: '#111827',
                padding: '2px 8px',
                borderRadius: 12,
                fontSize: 12,
                fontWeight: 600,
              }}>
                {lastResponse.safety.urgency.toUpperCase()}
              </span>
            </div>
          )}
          {lastResponse.safety?.disclaimers?.length ? (
            <div style={{ fontSize: 12, color: '#4b5563' }}>
              {lastResponse.safety.disclaimers[0]}
            </div>
          ) : null}
        </div>
      )}

      <form onSubmit={onSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          name="q"
          placeholder="Ask a women\'s health (gyn) question"
          style={{ flex: 1, padding: '0.5rem 0.75rem', border: '1px solid #e5e7eb', borderRadius: 8 }}
        />
        <button type="submit" style={{ padding: '0.5rem 0.75rem', borderRadius: 8 }}>Send</button>
      </form>
    </div>
  );
}
