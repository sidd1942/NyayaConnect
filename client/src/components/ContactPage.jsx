import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { Title } from './SectionTitle.jsx';
import { api } from '../services/api.js';
export function ContactPage() {
    const { t, user } = useApp();
    const [form, setForm] = useState({ name: user?.full_name || '', email: user?.email || '', subject: '', message: '' });
    const [status, setStatus] = useState({}), [busy, setBusy] = useState(false);
    async function submit(e) { e.preventDefault(); setBusy(true); setStatus({}); try {
        await api('/contact', 'POST', form);
        setStatus({ ok: true, text: t('Your feedback has been saved for the project administrator.', 'ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ನಿರ್ವಾಹಕರಿಗಾಗಿ ಉಳಿಸಲಾಗಿದೆ.') });
        setForm({ ...form, subject: '', message: '' });
    }
    catch (e) {
        setStatus({ text: e.message });
    }
    finally {
        setBusy(false);
    } }
    return <section className="wrap"><Title kicker="SUPPORT" title={t('Contact & feedback', 'ಸಂಪರ್ಕ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆ')} desc={t('Send feedback about this student portal. Do not include Aadhaar, bank details or sensitive legal information.', 'ಈ ವಿದ್ಯಾರ್ಥಿ ಪೋರ್ಟಲ್ ಬಗ್ಗೆ ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಿ. ಸೂಕ್ಷ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಸೇರಿಸಬೇಡಿ.')}/><div className="grid two"><form className="card authform" onSubmit={submit}>{[['name', t('Name', 'ಹೆಸರು')], ['email', t('Email', 'ಇಮೇಲ್')], ['subject', t('Subject', 'ವಿಷಯ')], ['message', t('Message', 'ಸಂದೇಶ')]].map(([key, label]) => <label key={key}>{label}{key === 'message' ? <textarea required maxLength={2000} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}/> : <input required type={key === 'email' ? 'email' : 'text'} maxLength={key === 'name' ? 120 : 190} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}/>}</label>)}{status.text && <p role="status" className={status.ok ? 'notice' : 'error'}>{status.text}</p>}<button className="btn" disabled={busy}>{busy ? '…' : t('Send feedback', 'ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಿ')}</button></form><div className="card details"><h2>{t('Official assistance', 'ಅಧಿಕೃತ ನೆರವು')}</h2><p>{t('For legal assistance, visit NALSA. For scheme eligibility and applications, visit myScheme or the relevant department. This feedback form is not a government complaint system.', 'ಕಾನೂನು ನೆರವಿಗೆ NALSA ಮತ್ತು ಯೋಜನೆ ಮಾಹಿತಿಗೆ myScheme ಭೇಟಿ ನೀಡಿ. ಈ ನಮೂನೆ ಸರ್ಕಾರಿ ದೂರು ವ್ಯವಸ್ಥೆಯಲ್ಲ.')}</p><div className="actions"><a className="btn" href="https://nalsa.gov.in/" target="_blank" rel="noreferrer">NALSA ↗</a><a className="outline" href="https://www.myscheme.gov.in/" target="_blank" rel="noreferrer">myScheme ↗</a></div></div></div></section>;
}
