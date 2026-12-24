import React, { useState } from 'react';
export function ChatInput({ onSend, busy, t }) { const [q, setQ] = useState(''); return <form className="chat-input" onSubmit={e => { e.preventDefault(); if (q.trim() && !busy) {
    onSend(q.trim());
    setQ('');
} }}><input aria-label={t('Search assistant', 'ಸಹಾಯಕ ಹುಡುಕಾಟ')} maxLength={150} placeholder={t('Try: scholarship, pension…', 'ಉದಾ: ವಿದ್ಯಾರ್ಥಿವೇತನ, ಪಿಂಚಣಿ…')} value={q} onChange={e => setQ(e.target.value)}/><button className="btn" disabled={busy || !q.trim()}>{t('Send', 'ಕಳುಹಿಸಿ')}</button></form>; }
