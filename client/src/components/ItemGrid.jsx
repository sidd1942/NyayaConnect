import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Empty } from './EmptyState.jsx';
import { Item } from './SchemeCard.jsx';
export function ItemGrid({ items, type }) { return items.length ? <div className="grid three">{items.map(x => <Item key={type + ':' + x[type + '_id']} type={type} x={x}/>)}</div> : <Empty />; }
