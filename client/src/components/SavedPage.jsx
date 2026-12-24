import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Empty } from './EmptyState.jsx';
import { Item } from './SchemeCard.jsx';
import { Title } from './SectionTitle.jsx';
import { useApp } from '../context/AppContext.jsx';
export function Saved() { const { saved, t } = useApp(); return <section className="wrap"><Title kicker="MY LIBRARY" title={t('Saved information', 'ಉಳಿಸಿದ ಮಾಹಿತಿ')}/>{saved.length ? <div className="grid three">{saved.map(x => <Item key={x.bookmark_id} type={x.item_type} x={x}/>)}</div> : <Empty />}</section>; }
