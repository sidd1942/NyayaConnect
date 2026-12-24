import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Browse } from './BrowsePage.jsx';
import { Status } from './Status.jsx';
import { Title } from './SectionTitle.jsx';
import { useApp } from '../context/AppContext.jsx';
import { useLoad } from '../hooks/useLoad.js';
export function Category() { const { id } = useParams(); const { t } = useApp(); const cat = useLoad('/categories/' + id); return <section className="wrap"><Link className="more" to="/categories">← {t('All categories', 'ಎಲ್ಲ ವರ್ಗಗಳು')}</Link><Status state={cat}>{c => <><Title kicker="BENEFICIARY GUIDE" title={t(c.category_name, c.category_name_kn)} desc={t(c.description, c.description_kn)}/><Browse type="right" category={id} embedded/><Browse type="scheme" category={id} embedded/></>}</Status></section>; }
