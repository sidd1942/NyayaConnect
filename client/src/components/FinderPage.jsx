import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import {useApp} from '../context/AppContext.jsx';
import {useLoad} from '../hooks/useLoad.js';
import {Title} from './SectionTitle.jsx';
import {Status} from './Status.jsx';
import {ItemGrid} from './ItemGrid.jsx';

function Results({category,government}) {
  const {t}=useApp();
  const rights=useLoad('/items/right?category='+encodeURIComponent(category));
  const schemes=useLoad('/items/scheme?category='+encodeURIComponent(category)+'&government='+encodeURIComponent(government));
  return <><Title kicker="01" title={t('Relevant legal rights','ಸಂಬಂಧಿತ ಕಾನೂನು ಹಕ್ಕುಗಳು')}/><Status state={rights}>{items=><ItemGrid items={items} type="right"/>}</Status><Title kicker="02" title={t('Programmes to explore','ಅನ್ವೇಷಿಸಲು ಯೋಜನೆಗಳು')}/><Status state={schemes}>{items=><ItemGrid items={items} type="scheme"/>}</Status></>;
}
export function Finder(){
 const {t}=useApp(); const categories=useLoad('/categories');
 const [category,setCategory]=useState(''),[government,setGovernment]=useState(''),[selection,setSelection]=useState(null);
 return <section className="wrap"><Title kicker="PERSONAL GUIDE" title={t('Find support for your situation','ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಗೆ ನೆರವು ಹುಡುಕಿ')} desc={t('Choose a category and explore matching legal rights and programmes.','ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ ಸಂಬಂಧಿತ ಹಕ್ಕುಗಳು ಮತ್ತು ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.')}/>
 <div className="card finder"><form onSubmit={e=>{e.preventDefault();setSelection({category,government});}}><Status state={categories}>{items=><label>{t('Who are you looking for?','ಯಾರಿಗಾಗಿ ಮಾಹಿತಿ ಬೇಕು?')}<select required value={category} onChange={e=>{setCategory(e.target.value);setSelection(null);}}><option value="">{t('Choose a beneficiary category','ಫಲಾನುಭವಿ ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ')}</option>{items.map(c=><option key={c.category_id} value={c.category_id}>{t(c.category_name,c.category_name_kn)}</option>)}</select></label>}</Status><label>{t('Government preference','ಸರ್ಕಾರದ ಆದ್ಯತೆ')}<select value={government} onChange={e=>{setGovernment(e.target.value);setSelection(null);}}><option value="">{t('Central and Karnataka','ಕೇಂದ್ರ ಮತ್ತು ಕರ್ನಾಟಕ')}</option><option value="Central">{t('Central','ಕೇಂದ್ರ')}</option><option value="Karnataka">{t('Karnataka','ಕರ್ನಾಟಕ')}</option></select></label><button className="btn" disabled={!category}>{t('Find matching information','ಹೊಂದುವ ಮಾಹಿತಿ ಹುಡುಕಿ')}</button></form><p className="notice">{t('Results are information matches, not eligibility decisions. Confirm rules, dates and required documents on the official source. No personal information is required.','ಫಲಿತಾಂಶಗಳು ಮಾಹಿತಿಯ ಹೊಂದಾಣಿಕೆ ಮಾತ್ರ; ಅರ್ಹತೆಯ ನಿರ್ಧಾರವಲ್ಲ. ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ ನಿಯಮ, ದಿನಾಂಕ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ. ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಅಗತ್ಯವಿಲ್ಲ.')}</p></div>
 {selection?<Results key={selection.category+selection.government} {...selection}/>:<p className="muted">{t('Select a category to see results here.','ಫಲಿತಾಂಶಕ್ಕಾಗಿ ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ.')}</p>}
 <Link className="more" to="/categories">{t('Browse all categories','ಎಲ್ಲ ವರ್ಗಗಳನ್ನು ನೋಡಿ')} →</Link></section>;
}
