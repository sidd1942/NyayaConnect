import { Empty } from "./EmptyState.jsx";
import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Browse } from './BrowsePage.jsx';
import { CategoryGrid } from './CategoryCard.jsx';
import { SearchBar } from './SearchBar.jsx';
import { Status } from './Status.jsx';
import { Title } from './SectionTitle.jsx';
import { useApp } from '../context/AppContext.jsx';
import { useLoad } from '../hooks/useLoad.js';
export function Search() { const [params] = useSearchParams(); const q = params.get('q') || ''; const { t } = useApp(); const cats = useLoad('/categories?q=' + encodeURIComponent(q)); return <section className="wrap"><Title kicker="SEARCH" title={t('Search the portal', 'ಪೋರ್ಟಲ್ ಹುಡುಕಿ')}/><SearchBar key={q} initial={q}/><h2>{t('Categories', 'ವರ್ಗಗಳು')}</h2><Status state={cats}>{items => items.length ? <CategoryGrid items={items}/> : <Empty />}</Status><Browse type="right" initial={q} embedded/><Browse type="scheme" initial={q} embedded/></section>; }
