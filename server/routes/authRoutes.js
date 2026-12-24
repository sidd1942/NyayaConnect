export function registerAuthRoutes(app, context) {
    const { wrap, fail, query, id, text, publicUser, auth, admin, limiter, types, spec, value, db, bcrypt, jwt, secret, rateLimit, sessionVersion } = context;
    app.get('/api/health', wrap(async (req, res) => { await query('SELECT 1'); res.json({ status: 'ok' }); }));
    app.post('/api/auth/register', limiter, wrap(async (req, res) => { const { full_name, email, phone, password, confirm_password } = req.body; const name = text(full_name, 120), mail = text(email, 190).toLowerCase(), tel = text(phone, 30); if (!/^\S+@\S+\.\S+$/.test(mail) || !/^\+?[0-9 ()-]{7,20}$/.test(tel))
        throw fail(400, 'Invalid email or phone'); if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72 || password !== confirm_password)
        throw fail(400, 'Passwords must match and contain 8–72 bytes'); const hash = await bcrypt.hash(password, 12); try {
        await query('INSERT INTO users(full_name,email,phone,password) VALUES(?,?,?,?)', [name, mail, tel, hash]);
    }
    catch (e) {
        if (e.code === 'ER_DUP_ENTRY')
            throw fail(409, 'Email already registered');
        throw e;
    } res.status(201).json({ message: 'Account created' }); }));
    app.post('/api/auth/login', limiter, wrap(async (req, res) => { const email = text(req.body.email, 190).toLowerCase(); const password = req.body.password; if (typeof password !== 'string' || !password.length || Buffer.byteLength(password)>72) throw fail(401, 'Invalid email or password'); const [u] = await query('SELECT * FROM users WHERE email=?', [email]); if (!u || !(await bcrypt.compare(req.body.password, u.password)))
        throw fail(401, 'Invalid email or password'); const {user_id,full_name,email: userEmail,phone,role,created_at}=u; const user={user_id,full_name,email:userEmail,phone,role,created_at}; res.json({ user, token: jwt.sign({ sub: String(u.user_id), ver: sessionVersion(u.password) }, secret, { expiresIn: '4h', algorithm: 'HS256' }) }); }));
    app.get('/api/auth/me', auth, (req, res) => res.json(req.user));
    app.put('/api/auth/me', auth, wrap(async (req,res)=>{
      const full_name=text(req.body.full_name,120),phone=text(req.body.phone,30);
      if(!/^\+?[0-9 ()-]{7,20}$/.test(phone)) throw fail(400,'Invalid phone');
      await query('UPDATE users SET full_name=?,phone=? WHERE user_id=?',[full_name,phone,req.user.user_id]);
      res.json({...req.user,full_name,phone});
    }));
    app.put('/api/auth/password', auth, limiter, wrap(async(req,res)=>{
      const {current_password,new_password,confirm_password}=req.body;
      if(typeof current_password!=='string'||!current_password.length||Buffer.byteLength(current_password)>72)throw fail(400,'Invalid current password');
      if(typeof new_password!=='string'||new_password.length<8||Buffer.byteLength(new_password)>72||new_password!==confirm_password)throw fail(400,'New passwords must match and contain 8–72 bytes');
      const [account]=await query('SELECT password FROM users WHERE user_id=?',[req.user.user_id]);
      if(!account||!await bcrypt.compare(current_password,account.password))throw fail(401,'Current password is incorrect');
      const hash=await bcrypt.hash(new_password,12);
      const result=await query('UPDATE users SET password=? WHERE user_id=? AND password=?',[hash,req.user.user_id,account.password]);
      if(!result.affectedRows)throw fail(409,'Password was changed. Sign in again.');
      res.json({message:'Password changed'});
    }));
}
