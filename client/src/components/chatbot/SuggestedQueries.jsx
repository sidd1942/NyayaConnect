import React from 'react';
export function SuggestedQueries({ onSend, busy, t }) { return <div className="chat-suggestions">{[['Scholarship', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'], ['Women', 'ಮಹಿಳೆ'], ['Farmers', 'ರೈತ'], ['Pension', 'ಪಿಂಚಣಿ'], ['Disability', 'ವಿಕಲಚೇತನ']].map(([en, kn]) => <button key={en} className="outline small" disabled={busy} onClick={() => onSend(t(en, kn))}>{t(en, kn)}</button>)}</div>; }
