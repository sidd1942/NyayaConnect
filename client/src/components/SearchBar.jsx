import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
export function SearchBar({ initial = '' }) { const [q, setQ] = useState(initial); const nav = useNavigate(); const { t } = useApp(); return <form className="searchbar" onSubmit={e => { e.preventDefault(); nav('/search?q=' + encodeURIComponent(q)); }}><input aria-label={t('Search', 'ಹುಡುಕಿ')} value={q} onChange={e => setQ(e.target.value)} placeholder={t('Search rights, schemes or categories…', 'ಹಕ್ಕುಗಳು, ಯೋಜನೆಗಳು ಅಥವಾ ವರ್ಗಗಳನ್ನು ಹುಡುಕಿ…')}/><button className="btn">{t('Search', 'ಹುಡುಕಿ')}</button></form>; }
