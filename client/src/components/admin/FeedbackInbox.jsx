import React, { useState } from 'react';
import { api } from '../../services/api.js';
import { Status } from '../Status.jsx';
export function FeedbackInbox({ state, reload }) { const [error, setError] = useState(''), [busy, setBusy] = useState(null); async function update(x) { setBusy(x.feedback_id); setError(''); try {
    await api('/admin/feedback/' + x.feedback_id, 'PUT', { status: x.status === 'new' ? 'reviewed' : 'new' });
    reload();
}
catch (e) {
    setError(e.message);
}
finally {
    setBusy(null);
} } return <div>{error && <p className="error">{error}</p>}<Status state={state}>{items => items.length ? <div className="grid two">{items.map(x => <article className="card details" key={x.feedback_id}><span className="tag">{x.status}</span><h3>{x.subject}</h3><p>{x.name} · {x.email}</p><p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{x.message}</p><p className="muted">{x.created_at?.slice(0, 10)}</p><button className="outline" disabled={busy !== null} onClick={() => update(x)}>{x.status === 'new' ? 'Mark reviewed' : 'Mark new'}</button></article>)}</div> : <p className="notice">No feedback received.</p>}</Status></div>; }
