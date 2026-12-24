import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { Title } from './SectionTitle.jsx';
export function HelpPage() {
    const { t } = useApp();
    const items = [
        [t('How do I find schemes?', 'ಯೋಜನೆಗಳನ್ನು ಹೇಗೆ ಹುಡುಕುವುದು?'), t('Choose a category or search by a programme name. Filter by Central or Karnataka government.', 'ವರ್ಗ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಯೋಜನೆಯ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ.')],
        [t('Can I apply here?', 'ಇಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದೇ?'), t('No. Open the official source on each detail page to check current eligibility and application instructions.', 'ಇಲ್ಲ. ವಿವರ ಪುಟದಲ್ಲಿರುವ ಅಧಿಕೃತ ಮೂಲದಲ್ಲಿ ಅರ್ಹತೆ ಮತ್ತು ಅರ್ಜಿ ವಿಧಾನ ಪರಿಶೀಲಿಸಿ.')],
        [t('How do I save information?', 'ಮಾಹಿತಿ ಹೇಗೆ ಉಳಿಸುವುದು?'), t('Register, sign in and use the bookmark button. Saved items appear in your dashboard.', 'ನೋಂದಣಿ ಮಾಡಿ, ಲಾಗಿನ್ ಮಾಡಿ ಮತ್ತು ಬುಕ್‌ಮಾರ್ಕ್ ಬಳಸಿ.')],
        [t('Is the chatbot a lawyer?', 'ಚಾಟ್‌ಬಾಟ್ ವಕೀಲವೇ?'), t('No. It searches the portal database for matching guides. It does not generate legal advice.', 'ಇಲ್ಲ. ಇದು ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿರುವ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ಹುಡುಕುತ್ತದೆ. ಕಾನೂನು ಸಲಹೆ ನೀಡುವುದಿಲ್ಲ.')]
    ];
    return <section className="wrap narrow"><Title kicker="HELP CENTER" title={t('Frequently asked questions', 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು')}/>{items.map(([q, a]) => <details className="card faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}<Link className="btn" to="/contact">{t('Send feedback', 'ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಿ')}</Link></section>;
}
