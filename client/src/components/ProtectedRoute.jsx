import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
export function Guard({ children, admin = false }) { const { user, ready } = useApp(); if (!ready)
    return <div className="wrap notice">Loading session…</div>; if (!user)
    return <Navigate to="/login" replace/>; if (admin && user.role !== 'admin')
    return <Navigate to="/dashboard" replace/>; return children; }
