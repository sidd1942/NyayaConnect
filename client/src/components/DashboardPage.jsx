import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { CategoryGrid } from './CategoryCard.jsx';
import { ItemGrid } from './ItemGrid.jsx';
import { Status } from './Status.jsx';
import { Title } from './SectionTitle.jsx';
import { useApp } from '../context/AppContext.jsx';
import { useLoad } from '../hooks/useLoad.js';
export function Dashboard() { const { user, t, saved } = useApp(); const cats = useLoad('/categories'), featured = useLoad('/items/scheme'); return <section className="wrap"><div className="dashhero"><span className="eyebrow">MY NYAYACONNECT</span><h1>{t('Welcome, ', 'ಸ್ವಾಗತ, ')}{user.full_name}</h1><p>{t('Your personal guide to citizen awareness.', 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ನಾಗರಿಕ ಜಾಗೃತಿ ಮಾರ್ಗದರ್ಶಿ.')}</p><div className="actions"><Link className="btn goldbtn" to="/bookmarks">★ {t('Saved items', 'ಉಳಿಸಿದ ಮಾಹಿತಿ')} ({saved.length})</Link><Link className="whitebtn" to="/profile">{t('My profile', 'ನನ್ನ ಪ್ರೊಫೈಲ್')}</Link></div></div><Title kicker="EXPLORE" title={t('Explore categories', 'ವರ್ಗಗಳನ್ನು ಅನ್ವೇಷಿಸಿ')}/><Status state={cats}>{items => <CategoryGrid items={items}/>}</Status><Title kicker="DISCOVER" title={t('Featured schemes', 'ಪ್ರಮುಖ ಯೋಜನೆಗಳು')}/><Status state={featured}>{items => <ItemGrid items={items.slice(0, 3)} type="scheme"/>}</Status></section>; }
