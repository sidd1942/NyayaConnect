import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
export function Empty() { const { t } = useApp(); return <div className="notice">{t('No matching information found. Try another search.', 'ಹೊಂದುವ ಮಾಹಿತಿ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಪದ ಬಳಸಿ.')}</div>; }
