import { FeedbackInbox } from './FeedbackInbox.jsx';
import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Status } from '../Status.jsx';
import { Title } from '../SectionTitle.jsx';
import { adminFields } from '../../data/adminFields.js';
import { api } from '../../services/api.js';
import { useLoad } from '../../hooks/useLoad.js';
export function Admin() { const [tab, setTab] = useState('right'), [rev, setRev] = useState(0), [edit, setEdit] = useState(null), [err, setErr] = useState(''), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false); const stats = useLoad('/admin/stats', rev), cats = useLoad('/categories', rev), rows = useLoad(tab === 'feedback' ? '/admin/feedback' : tab === 'users' ? '/admin/users' : tab === 'category' ? '/categories' : '/items/' + tab, rev); const key = tab + '_id'; const fields = adminFields[tab] || []; function changeTab(x) { setTab(x); setEdit(null); setErr(''); setMsg(''); } async function start(x) { setErr(''); setMsg(''); try {
    const data = tab === 'category' ? x : await api(`/items/${tab}/${x[key]}`);
    setEdit({ ...data, last_reviewed: data.last_reviewed?.slice(0, 10) || '' });
}
catch (e) {
    setErr(e.message);
} } async function remove(x) { if (!window.confirm('Delete this item and its bookmarks?'))
    return; setErr(''); setMsg(''); try {
    await api(`/admin/items/${tab}/${x[key]}`, 'DELETE');
    setEdit(null);
    setRev(v => v + 1);
    setMsg('Deleted');
}
catch (e) {
    setErr(e.message);
} } async function submit(e) { e.preventDefault(); setBusy(true); setErr(''); setMsg(''); try {
    await api(tab === 'category' ? `/admin/categories/${edit.category_id}` : `/admin/items/${tab}${edit[key] ? '/' + edit[key] : ''}`, edit[key] ? 'PUT' : 'POST', edit);
    setEdit(null);
    setRev(v => v + 1);
    setMsg('Saved successfully');
}
catch (e) {
    setErr(e.message);
}
finally {
    setBusy(false);
} } return <section className="wrap"><Title kicker="ADMINISTRATION" title="Content management" desc="Manage citizen information and review official sources. Admin workspace uses English field labels."/><Status state={stats}>{s => <div className="stats adminstats">{Object.entries(s).map(([k, v]) => <div key={k}><strong>{v}</strong><span>{k}</span></div>)}</div>}</Status><div className="tabs">{['right', 'scheme', 'category', 'users', 'feedback'].map(x => <button key={x} className={tab === x ? 'btn' : 'outline'} onClick={() => changeTab(x)}>{x === 'feedback' ? 'Feedback' : x === 'category' ? 'Categories' : x === 'users' ? 'Users' : x === 'right' ? 'Rights' : 'Schemes'}</button>)}</div>{err && <div className="error" role="alert">{err}</div>}{msg && <div className="notice" role="status">{msg}</div>}{['right', 'scheme'].includes(tab) && <button className="btn" onClick={() => { setEdit({ category_ids: [], scheme_type: 'Central' }); setErr(''); setMsg(''); }}>+ Add {tab}</button>}{edit && <form className="card adminform" onSubmit={submit}><h2>{edit[key] ? 'Edit' : 'Add'} {tab}</h2><div className="grid two">{fields.map(f => <label key={f}>{f.replaceAll('_', ' ')}{f === 'scheme_type' ? <select value={edit[f] || 'Central'} onChange={e => setEdit({ ...edit, [f]: e.target.value })}><option>Central</option><option>Karnataka</option></select> : f === 'last_reviewed' ? <input type="date" value={edit[f] || ''} onChange={e => setEdit({ ...edit, [f]: e.target.value })}/> : ['description', 'benefits', 'eligibility', 'documents', 'application', 'assistance'].some(x => f.includes(x)) ? <textarea required value={edit[f] || ''} onChange={e => setEdit({ ...edit, [f]: e.target.value })}/> : <input required value={edit[f] || ''} onChange={e => setEdit({ ...edit, [f]: e.target.value })}/>}</label>)}</div>{tab !== 'category' && <fieldset><legend>Assign categories</legend>{cats.data?.map(c => <label className="check" key={c.category_id}><input type="checkbox" checked={edit.category_ids?.includes(c.category_id) || false} onChange={e => setEdit({ ...edit, category_ids: e.target.checked ? [...(edit.category_ids || []), c.category_id] : (edit.category_ids || []).filter(x => x !== c.category_id) })}/>{c.category_name}</label>)}</fieldset>}<div className="actions"><button className="btn" disabled={busy}>Save</button><button type="button" className="outline" onClick={() => setEdit(null)}>Cancel</button></div></form>}{tab === 'feedback' ? <FeedbackInbox state={rows} reload={() => setRev(v => v + 1)}/> : <Status state={rows}>{items => <div className="tablewrap"><table><thead><tr><th>ID</th><th>{tab === 'users' ? 'Name' : 'Title'}</th><th>{tab === 'users' ? 'Email / role' : 'Review'}</th>{tab !== 'users' && <th>Actions</th>}</tr></thead><tbody>{items.map(x => <tr key={x[key] || x.user_id}><td>{x[key] || x.user_id}</td><td>{x.title_en || x.scheme_name_en || x.category_name || x.full_name}</td><td>{tab === 'users' ? x.email + ' / ' + x.role : tab === 'category' ? 'Mandatory category' : x.last_reviewed?.slice(0, 10) || 'Review pending'}</td>{tab !== 'users' && <td><button className="outline small" onClick={() => start(x)}>Edit</button>{tab !== 'category' && <button className="danger small" onClick={() => remove(x)}>Delete</button>}</td>}</tr>)}</tbody></table></div>}</Status>}</section>; }
