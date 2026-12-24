import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { icons } from '../data/categories.js';
import { useApp } from '../context/AppContext.jsx';
export function CategoryGrid({ items }) { const { t } = useApp(); return <div className="grid categories">{items.map((c, i) => <Link key={c.category_id} className="category card" to={'/categories/' + c.category_id}><div className="categoryicon">{icons[(c.category_id - 1) % icons.length] || '•'}</div><h3>{t(c.category_name, c.category_name_kn)}</h3><p>{t(c.description, c.description_kn)}</p><span className="more">{t('Explore rights & schemes', 'ಹಕ್ಕುಗಳು ಮತ್ತು ಯೋಜನೆಗಳು')} →</span></Link>)}</div>; }
