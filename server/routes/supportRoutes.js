export function registerSupportRoutes(app, context) {
    const { wrap, fail, query, id, text, publicUser, auth, admin, limiter, types, spec, value, db, bcrypt, jwt, secret, rateLimit } = context;
    // Local keyword assistant: only returns existing database records, never generated legal advice.
    app.get('/api/assistant', wrap(async (req, res) => {
        const term = String(req.query.q || '').trim().slice(0, 150);
        if (!term)
            return res.json([]);
        const q = '%' + term + '%';
        const out = [];
        const categories = await query('SELECT category_id,category_name,category_name_kn FROM categories WHERE category_name LIKE ? OR category_name_kn LIKE ? LIMIT 3', [q, q]);
        for (const x of categories)
            out.push({ en: x.category_name, kn: x.category_name_kn, url: '/categories/' + x.category_id });
        for (const t of ['right', 'scheme']) {
            const s = spec(t);
            const rows = await query(`SELECT ${s.id} AS item_id,${s.title} AS en,${s.kn} AS kn FROM ${s.table} WHERE ${s.title} LIKE ? OR ${s.kn} LIKE ? OR description_en LIKE ? OR description_kn LIKE ? ORDER BY ${s.id} LIMIT 4`, [q, q, q, q]);
            for (const x of rows)
                out.push({ en: x.en, kn: x.kn, url: '/item/' + t + '/' + x.item_id });
        }
        res.json(out);
    }));
    const contactLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many messages. Try later.' } });
    app.post('/api/contact', contactLimiter, wrap(async (req, res) => { const name = text(req.body.name, 120), email = text(req.body.email, 190), subject = text(req.body.subject, 190), message = text(req.body.message, 2000); if (!/^\S+@\S+\.\S+$/.test(email))
        throw fail(400, 'Invalid email'); await query('INSERT INTO feedback(name,email,subject,message) VALUES(?,?,?,?)', [name, email, subject, message]); res.status(201).json({ message: 'Feedback saved' }); }));
    app.get('/api/admin/feedback', auth, admin, wrap(async (req, res) => res.json(await query('SELECT feedback_id,name,email,subject,message,status,created_at FROM feedback ORDER BY feedback_id DESC'))));
    app.put('/api/admin/feedback/:id', auth, admin, wrap(async (req, res) => { const status = req.body.status; if (!['new', 'reviewed'].includes(status))
        throw fail(400, 'Invalid status'); const result = await query('UPDATE feedback SET status=? WHERE feedback_id=?', [status, id(req.params.id)]); if (!result.affectedRows)
        throw fail(404, 'Feedback not found'); res.json({ updated: true }); }));
}
