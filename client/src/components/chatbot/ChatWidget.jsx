import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { api } from '../../services/api.js';
import { ChatInput } from './ChatInput.jsx';
import { ChatMessages } from './ChatMessages.jsx';
import { SuggestedQueries } from './SuggestedQueries.jsx';
export function ChatWidget() {
    const { t } = useApp();
    const [open, setOpen] = useState(false), [messages, setMessages] = useState([]), [busy, setBusy] = useState(false);
    const pending = useRef(false);
    async function send(q) { if (pending.current)
        return; pending.current = true; setBusy(true); setMessages(m => [...m, { role: 'user', text: q }]); try {
        const data = await api('/assistant?q=' + encodeURIComponent(q));
        setMessages(m => [...m, { role: 'bot', text: data.length ? t('Here are matching portal guides. Check official sources for current rules.', 'ಹೊಂದುವ ಮಾರ್ಗದರ್ಶಿಗಳು ಇಲ್ಲಿವೆ. ಪ್ರಸ್ತುತ ನಿಯಮಗಳಿಗೆ ಅಧಿಕೃತ ಮೂಲ ನೋಡಿ.') : t('No match. Try a shorter keyword or select a suggested topic.', 'ಫಲಿತಾಂಶ ಇಲ್ಲ. ಚಿಕ್ಕ ಪದ ಅಥವಾ ಸೂಚಿಸಿದ ವಿಷಯ ಆಯ್ಕೆಮಾಡಿ.'), items: data }]);
    }
    catch (e) {
        setMessages(m => [...m, { role: 'bot', text: e.message }]);
    }
    finally {
        pending.current = false;
        setBusy(false);
    } }
    return <aside className="chat-widget">{open && <section className="chat-panel" aria-label="NyayaConnect assistant"><div className="chat-head"><div><strong>⚖ {t('Nyaya Assistant', 'ನ್ಯಾಯ ಸಹಾಯಕ')}</strong><small>{t('Database search • not legal advice', 'ಡೇಟಾಬೇಸ್ ಹುಡುಕಾಟ • ಕಾನೂನು ಸಲಹೆಯಲ್ಲ')}</small></div><button onClick={() => setOpen(false)} aria-label="Close chat">×</button></div><ChatMessages messages={messages} busy={busy} t={t} close={() => setOpen(false)}/><SuggestedQueries onSend={send} busy={busy} t={t}/><ChatInput onSend={send} busy={busy} t={t}/><div className="chat-footer"><button disabled={busy} onClick={() => setMessages([])}>{t('Clear chat', 'ಚಾಟ್ ತೆರವುಗೊಳಿಸಿ')}</button><span>{t('No AI key required', 'AI ಕೀ ಅಗತ್ಯವಿಲ್ಲ')}</span></div></section>}<button className="chat-launch" onClick={() => setOpen(v => !v)} aria-expanded={open}>{open ? '×' : '💬'} {open ? t('Close', 'ಮುಚ್ಚಿ') : t('Ask Nyaya', 'ನ್ಯಾಯ ಸಹಾಯಕ')}</button></aside>;
}
