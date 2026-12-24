import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { About } from './components/AboutPage.jsx';
import { Admin } from './components/admin/AdminDashboard.jsx';
import { LoginPage } from './components/LoginPage.jsx';
import { RegisterPage } from './components/RegisterPage.jsx';
import { ContactPage } from './components/ContactPage.jsx';
import { HelpPage } from './components/HelpPage.jsx';
import { ChatWidget } from './components/chatbot/ChatWidget.jsx';
import { Browse } from './components/BrowsePage.jsx';
import { Categories } from './components/CategoriesPage.jsx';
import { Category } from './components/CategoryPage.jsx';
import { Context } from './context/AppContext.jsx';
import { Dashboard } from './components/DashboardPage.jsx';
import { Details } from './components/DetailsPage.jsx';
import { Footer } from './components/Footer.jsx';
import { Guard } from './components/ProtectedRoute.jsx';
import { Header } from './components/Navbar.jsx';
import { Finder } from './components/FinderPage.jsx';
import { Home } from './components/HomePage.jsx';
import { Profile } from './components/ProfilePage.jsx';
import { Saved } from './components/SavedPage.jsx';
import { Search } from './components/SearchPage.jsx';
import { api } from './services/api.js';
export function App() { const [lang, setLang] = useState(localStorage.getItem('nyaya_lang') === 'kn' ? 'kn' : 'en'); const [user, setUser] = useState(null), [ready, setReady] = useState(false), [saved, setSaved] = useState([]); const t = (en, kn) => lang === 'kn' ? kn : en; const refresh = () => api('/bookmarks').then(setSaved).catch(() => setSaved([])); useEffect(() => { if (sessionStorage.getItem('nyaya_token'))
    api('/auth/me').then(u => { setUser(u); refresh(); }).catch(() => sessionStorage.removeItem('nyaya_token')).finally(() => setReady(true));
else
    setReady(true); }, []); function signIn(data) { sessionStorage.setItem('nyaya_token', data.token); setUser(data.user); refresh(); } function signOut() { sessionStorage.removeItem('nyaya_token'); setUser(null); setSaved([]); } function language(v) { setLang(v); localStorage.setItem('nyaya_lang', v); document.documentElement.lang = v; } useEffect(() => { document.documentElement.lang = lang; }, [lang]); return <Context.Provider value={{ lang, t, user, ready, signIn, signOut, saved, refresh, language, updateUser: setUser }}><BrowserRouter><Header /><main><Routes><Route path="/" element={<Home />}/><Route path="/finder" element={<Finder />}/><Route path="/contact" element={<ContactPage />}/><Route path="/help" element={<HelpPage />}/><Route path="/about" element={<About />}/><Route path="/categories" element={<Categories />}/><Route path="/categories/:id" element={<Category />}/><Route path="/rights" element={<Browse type="right"/>}/><Route path="/schemes" element={<Browse type="scheme"/>}/><Route path="/item/:type/:id" element={<Details />}/><Route path="/search" element={<Search />}/><Route path="/login" element={<LoginPage />}/><Route path="/register" element={<RegisterPage />}/><Route path="/dashboard" element={<Guard><Dashboard /></Guard>}/><Route path="/bookmarks" element={<Guard><Saved /></Guard>}/><Route path="/profile" element={<Guard><Profile /></Guard>}/><Route path="/admin" element={<Guard admin><Admin /></Guard>}/><Route path="*" element={<section className="wrap"><h1>Page not found</h1><Link to="/">Home</Link></section>}/></Routes></main><Footer /><ChatWidget /></BrowserRouter></Context.Provider>; }
