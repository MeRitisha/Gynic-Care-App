import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useWomensHealthAgent } from './hooks/useWomensHealthAgent';
export default function Chatbot() {
    const { send, messages } = useWomensHealthAgent({ tone: 'empathetic', disclaimersEnabled: true });
    const [lastResponse, setLastResponse] = useState(null);
    function onSubmit(e) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const input = data.get('q') || '';
        if (!input.trim())
            return;
        const res = send(input.trim());
        setLastResponse(res);
        e.currentTarget.reset();
    }
    return (_jsxs("div", { style: { maxWidth: 640, margin: '0 auto', fontFamily: 'system-ui, Arial' }, children: [_jsx("h2", { children: "Women\\'s Health Assistant" }), _jsx("ul", { style: { listStyle: 'none', padding: 0, margin: '1rem 0' }, children: messages.map((m) => (_jsxs("li", { style: { padding: '0.5rem 0' }, children: [_jsxs("strong", { children: [m.role === 'user' ? 'You' : 'Assistant', ":"] }), " ", m.text] }, m.id))) }), lastResponse && (_jsxs("div", { style: { background: '#f8fafc', padding: '0.75rem', borderRadius: 8, marginBottom: '1rem' }, children: [lastResponse.safety?.urgency && (_jsx("div", { style: { marginBottom: 6 }, children: _jsx("span", { style: {
                                background: lastResponse.safety.urgency === 'emergency' ? '#fee2e2' : lastResponse.safety.urgency === 'urgent' ? '#fef3c7' : '#e2e8f0',
                                color: '#111827',
                                padding: '2px 8px',
                                borderRadius: 12,
                                fontSize: 12,
                                fontWeight: 600,
                            }, children: lastResponse.safety.urgency.toUpperCase() }) })), lastResponse.safety?.disclaimers?.length ? (_jsx("div", { style: { fontSize: 12, color: '#4b5563' }, children: lastResponse.safety.disclaimers[0] })) : null] })), _jsxs("form", { onSubmit: onSubmit, style: { display: 'flex', gap: 8 }, children: [_jsx("input", { name: "q", placeholder: "Ask a women\\'s health (gyn) question", style: { flex: 1, padding: '0.5rem 0.75rem', border: '1px solid #e5e7eb', borderRadius: 8 } }), _jsx("button", { type: "submit", style: { padding: '0.5rem 0.75rem', borderRadius: 8 }, children: "Send" })] })] }));
}
