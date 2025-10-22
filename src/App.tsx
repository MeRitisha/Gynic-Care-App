import React from 'react';
import { Chatbot } from './chatbot';

export function App(): JSX.Element {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg, #fff 0%, #f7fbff 100%)', color: '#1f2937' }}>
      <div style={{ width: '100%', maxWidth: 960, padding: 16 }}>
        <header style={{ marginBottom: 16 }}>
          <h1 style={{ fontSize: 28, margin: 0 }}>Women's Health Chatbot (Gynecology)</h1>
          <p style={{ marginTop: 8, color: '#4b5563' }}>
            Educational assistant for women's health and gynecology. Not a substitute for professional medical advice. In emergencies, call your local emergency number.
          </p>
        </header>
        <Chatbot />
      </div>
    </div>
  );
}
