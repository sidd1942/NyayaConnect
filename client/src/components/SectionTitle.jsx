import React, { useState, useEffect, useContext, createContext } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
export function Title({ kicker, title, desc }) { return <div className="sectiontitle"><span className="eyebrow">{kicker}</span><h1>{title}</h1>{desc && <p>{desc}</p>}</div>; }
