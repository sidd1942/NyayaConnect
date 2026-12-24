import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Bookmark } from './BookmarkButton.jsx';
import { useApp } from '../context/AppContext.jsx';
export function Item({ x, type }) { const { t } = useApp(); const name = type === 'right' ? t(x.title_en, x.title_kn) : t(x.scheme_name_en, x.scheme_name_kn); return <article className="card item"><span className="tag">{type === 'right' ? t('Legal guide', 'ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿ') : x.scheme_type === 'Central' ? t('Central', 'ಕೇಂದ್ರ') : t('Karnataka', 'ಕರ್ನಾಟಕ')}</span><h3>{name}</h3><p>{t(x.description_en, x.description_kn)}</p><div className="itembottom"><Link className="more" to={`/item/${type}/${x[type + '_id']}`}>{t('View details', 'ವಿವರ ನೋಡಿ')} →</Link><Bookmark type={type} id={x[type + '_id']}/></div></article>; }
