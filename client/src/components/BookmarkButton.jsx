import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../services/api.js';
import { useApp } from '../context/AppContext.jsx';
export function Bookmark({ type, id }) { const { t, user, saved, refresh } = useApp(); const nav = useNavigate(); const [busy, setBusy] = useState(false), [err, setErr] = useState(''); const yes = saved.some(x => x.item_type === type && x[type + '_id'] === id); return <><button className="outline small" disabled={busy} aria-pressed={yes} onClick={async () => { if (!user) {
    nav('/login');
    return;
} setBusy(true); setErr(''); try {
    await api(`/bookmarks/${type}/${id}`, yes ? 'DELETE' : 'PUT');
    await refresh();
}
catch (e) {
    setErr(e.message);
}
finally {
    setBusy(false);
} }}>{yes ? '★ ' : '☆ '}{yes ? t('Saved', 'ಉಳಿಸಲಾಗಿದೆ') : t('Save', 'ಉಳಿಸಿ')}</button>{err && <span className="error">{err}</span>}</>; }
