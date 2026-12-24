import { Empty } from "./EmptyState.jsx";
import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { CategoryGrid } from './CategoryCard.jsx';
import { Status } from './Status.jsx';
import { Title } from './SectionTitle.jsx';
import { useApp } from '../context/AppContext.jsx';
import { useLoad } from '../hooks/useLoad.js';
export function Categories() { const { t } = useApp(); const [q, setQ] = useState(''); const cats = useLoad('/categories?q=' + encodeURIComponent(q)); return <section className="wrap"><Title kicker="EXPLORE" title={t('Beneficiary categories', 'ಫಲಾನುಭವಿ ವರ್ಗಗಳು')}/><input className="filterinput" value={q} onChange={e => setQ(e.target.value)} placeholder={t('Search categories', 'ವರ್ಗಗಳನ್ನು ಹುಡುಕಿ')}/><Status state={cats}>{data => data.length ? <CategoryGrid items={data}/> : <Empty />}</Status></section>; }
