import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
export function Status({ state, children }) { return state.loading ? <p className="notice">Loading…</p> : state.error ? <p role="alert" className="error">{state.error}</p> : children(state.data); }
