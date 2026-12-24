import {db} from './config.js';
try {const email=process.argv[2]; if(!email)throw new Error('Usage: npm run admin -- email@example.com'); const [r]=await db.execute("UPDATE users SET role='admin' WHERE email=?",[email]); if(!r.affectedRows)throw new Error('Register this email first');console.log('Admin role assigned. Sign in again.');} finally {await db.end();}
