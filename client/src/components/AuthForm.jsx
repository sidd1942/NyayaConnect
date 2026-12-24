import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../services/api.js';
import { useApp } from '../context/AppContext.jsx';
export function Auth({ register = false }) { const { t, signIn } = useApp(); const nav = useNavigate(); const [form, setForm] = useState({ full_name: '', phone: '', email: '', password: '', confirm_password: '' }), [err, setErr] = useState(''), [busy, setBusy] = useState(false); const fields = register ? ['full_name', 'phone', 'email', 'password', 'confirm_password'] : ['email', 'password']; const labels = { full_name: t('Full name', 'ಪೂರ್ಣ ಹೆಸರು'), phone: t('Phone', 'ದೂರವಾಣಿ'), email: t('Email', 'ಇಮೇಲ್'), password: t('Password', 'ಗುಪ್ತಪದ'), confirm_password: t('Confirm password', 'ಗುಪ್ತಪದ ದೃಢೀಕರಿಸಿ') }; return <section className="wrap authwrap"><div className="authside"><span>⚖</span><h1>{t('Knowledge is empowerment.', 'ಜ್ಞಾನವೇ ಸಬಲೀಕರಣ.')}</h1><p>{t('Save your guides and explore welfare opportunities.', 'ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ಉಳಿಸಿ ಮತ್ತು ಕಲ್ಯಾಣ ಅವಕಾಶಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.')}</p></div><form className="card authform" onSubmit={async (e) => { e.preventDefault(); setErr(''); setBusy(true); try {
    if (register) {
        await api('/auth/register', 'POST', form);
        nav('/login');
    }
    else {
        const data = await api('/auth/login', 'POST', form);
        signIn(data);
        nav(data.user.role === 'admin' ? '/admin' : '/dashboard');
    }
}
catch (e) {
    setErr(e.message);
}
finally {
    setBusy(false);
} }}><h1>{register ? t('Create account', 'ಖಾತೆ ತೆರೆಯಿರಿ') : t('Welcome back', 'ಮತ್ತೆ ಸ್ವಾಗತ')}</h1>{fields.map(f => <label key={f}>{labels[f]}<input required type={f.includes('password') ? 'password' : f === 'email' ? 'email' : f === 'phone' ? 'tel' : 'text'} minLength={register && f.includes('password') ? 8 : undefined} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}/></label>)}{err && <div role="alert" className="error">{err}</div>}<button className="btn" disabled={busy}>{busy ? '…' : register ? t('Register', 'ನೋಂದಣಿ') : t('Sign in', 'ಲಾಗಿನ್')}</button><Link className="more" to={register ? '/login' : '/register'}>{register ? t('Already registered? Sign in', 'ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿದ್ದೀರಾ?') : t('New user? Create account', 'ಹೊಸ ಬಳಕೆದಾರ? ಖಾತೆ ತೆರೆಯಿರಿ')}</Link></form></section>; }
