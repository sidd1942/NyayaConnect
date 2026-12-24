import { useState, useEffect } from 'react';
import { api } from '../services/api.js';
export function useLoad(path, rev = 0) { const [state, set] = useState({ data: null, error: '', loading: true }); useEffect(() => { let alive = true; set({ data: null, error: '', loading: true }); api(path).then(data => alive && set({ data, error: '', loading: false })).catch(e => alive && set({ data: null, error: e.message, loading: false })); return () => { alive = false; }; }, [path, rev]); return state; }
