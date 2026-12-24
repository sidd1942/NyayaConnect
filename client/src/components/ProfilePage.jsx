import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import {Title} from './SectionTitle.jsx';
import {useApp} from '../context/AppContext.jsx';
import {api} from '../services/api.js';
export function Profile(){
 const {user,t,updateUser,signOut}=useApp();
 const [profile,setProfile]=useState({full_name:user.full_name,phone:user.phone});
 const [pw,setPw]=useState({current_password:'',new_password:'',confirm_password:''});
 const [message,setMessage]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 async function save(e,kind){e.preventDefault();setBusy(true);setError('');setMessage('');try{if(kind==='profile'){const u=await api('/auth/me','PUT',profile);updateUser(u);setMessage(t('Profile saved','ಪ್ರೊಫೈಲ್ ಉಳಿಸಲಾಗಿದೆ'));}else{await api('/auth/password','PUT',pw);signOut();}}catch(e){setError(e.message);}finally{setBusy(false);}}
 return <section className="wrap narrow"><Title kicker="ACCOUNT" title={t('My profile','ನನ್ನ ಪ್ರೊಫೈಲ್')}/>{message&&<p role="status" className="notice">{message}</p>}{error&&<p role="alert" className="notice">{error}</p>}<div className="card details"><h3>{t('Edit profile','ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ')}</h3><p>{user.email} · {user.role}</p><form onSubmit={e=>save(e,'profile')}><label>{t('Full name','ಪೂರ್ಣ ಹೆಸರು')}<input required maxLength="120" value={profile.full_name} onChange={e=>setProfile({...profile,full_name:e.target.value})}/></label><label>{t('Phone','ದೂರವಾಣಿ')}<input required type="tel" maxLength="30" value={profile.phone} onChange={e=>setProfile({...profile,phone:e.target.value})}/></label><button className="btn" disabled={busy}>{t('Save changes','ಬದಲಾವಣೆ ಉಳಿಸಿ')}</button></form></div><div className="card details"><h3>{t('Change password','ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ')}</h3><form onSubmit={e=>save(e,'password')}>{[['current_password',t('Current password','ಪ್ರಸ್ತುತ ಪಾಸ್‌ವರ್ಡ್')],['new_password',t('New password','ಹೊಸ ಪಾಸ್‌ವರ್ಡ್')],['confirm_password',t('Confirm new password','ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಖಚಿತಪಡಿಸಿ')]].map(([key,label])=><label key={key}>{label}<input required type="password" minLength={key==='current_password'?1:8} maxLength="72" autoComplete={key==='current_password'?'current-password':'new-password'} value={pw[key]} onChange={e=>setPw({...pw,[key]:e.target.value})}/></label>)}<button className="btn" disabled={busy}>{t('Change password and sign in again','ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ')}</button></form></div><Link to="/dashboard" className="more">← {t('Dashboard','ಡ್ಯಾಶ್‌ಬೋರ್ಡ್')}</Link></section>;
}
