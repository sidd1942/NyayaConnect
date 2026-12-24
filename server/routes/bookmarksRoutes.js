export function registerBookmarksRoutes(app, context) {
    const { wrap, fail, query, id, text, publicUser, auth, admin, limiter, types, spec, value, db, bcrypt, jwt, secret, rateLimit } = context;
    app.get('/api/bookmarks', auth, wrap(async (req, res) => { const out = []; for (const t of Object.keys(types)) {
        const s = types[t];
        const rows = await query(`SELECT x.*,b.bookmark_id,b.item_type FROM bookmarks b JOIN ${s.table} x ON x.${s.id}=b.item_id WHERE b.user_id=? AND b.item_type=?`, [req.user.user_id, t]);
        out.push(...rows);
    } res.json(out); }));
    app.put('/api/bookmarks/:type/:id', auth, wrap(async (req, res) => { const t = req.params.type, s = spec(t), n = id(req.params.id); const c = await db.getConnection(); try {
        await c.beginTransaction();
        const [r] = await query(`SELECT ${s.id} FROM ${s.table} WHERE ${s.id}=? FOR UPDATE`, [n], c);
        if (!r)
            throw fail(404, 'Item not found');
        await query('INSERT INTO bookmarks(user_id,item_type,item_id) VALUES(?,?,?) ON DUPLICATE KEY UPDATE item_id=VALUES(item_id)', [req.user.user_id, t, n], c);
        await c.commit();
        res.json({ saved: true });
    }
    catch (e) {
        await c.rollback();
        throw e;
    }
    finally {
        c.release();
    } }));
    app.delete('/api/bookmarks/:type/:id', auth, wrap(async (req, res) => { spec(req.params.type); await query('DELETE FROM bookmarks WHERE user_id=? AND item_type=? AND item_id=?', [req.user.user_id, req.params.type, id(req.params.id)]); res.json({ saved: false }); }));
}
