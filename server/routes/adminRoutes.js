export function registerAdminRoutes(app, context) {
    const { wrap, fail, query, id, text, publicUser, auth, admin, limiter, types, spec, value, db, bcrypt, jwt, secret, rateLimit } = context;
    app.get('/api/admin/stats', auth, admin, wrap(async (req, res) => { const result = {}; for (const t of ['users', 'categories', 'rights', 'schemes', 'bookmarks', 'feedback'])
        result[t] = (await query(`SELECT COUNT(*) AS n FROM ${t}`))[0].n; res.json(result); }));
    app.get('/api/admin/users', auth, admin, wrap(async (req, res) => res.json(await query(`SELECT ${publicUser} FROM users ORDER BY user_id DESC`))));
    async function saveItem(req, res) { const s = spec(req.params.type), n = req.params.id ? id(req.params.id) : null; const vals = s.fields.map(f => value(f, req.body[f])); const cats = Array.isArray(req.body.category_ids) ? [...new Set(req.body.category_ids.map(id))] : []; if (!cats.length)
        throw fail(400, 'Choose at least one category'); const c = await db.getConnection(); try {
        await c.beginTransaction();
        let key = n;
        if (n) {
            const [old] = await query(`SELECT ${s.id} FROM ${s.table} WHERE ${s.id}=? FOR UPDATE`, [n], c);
            if (!old)
                throw fail(404, 'Item not found');
            await query(`UPDATE ${s.table} SET ${s.fields.map(f => f + '=?').join(',')} WHERE ${s.id}=?`, [...vals, n], c);
        }
        else {
            key = (await query(`INSERT INTO ${s.table} (${s.fields.join(',')}) VALUES(${vals.map(() => '?').join(',')})`, vals, c)).insertId;
        }
        await query(`DELETE FROM ${s.map} WHERE ${s.id}=?`, [key], c);
        for (const cat of cats)
            await query(`INSERT INTO ${s.map}(${s.id},category_id) VALUES(?,?)`, [key, cat], c);
        await c.commit();
        res.status(n ? 200 : 201).json({ id: key });
    }
    catch (e) {
        await c.rollback();
        throw e;
    }
    finally {
        c.release();
    } }
    app.post('/api/admin/items/:type', auth, admin, wrap(saveItem));
    app.put('/api/admin/items/:type/:id', auth, admin, wrap(saveItem));
    app.delete('/api/admin/items/:type/:id', auth, admin, wrap(async (req, res) => { const t = req.params.type, s = spec(t), n = id(req.params.id), c = await db.getConnection(); try {
        await c.beginTransaction();
        const [old] = await query(`SELECT ${s.id} FROM ${s.table} WHERE ${s.id}=? FOR UPDATE`, [n], c);
        if (!old)
            throw fail(404, 'Item not found');
        await query('DELETE FROM bookmarks WHERE item_type=? AND item_id=?', [t, n], c);
        await query(`DELETE FROM ${s.table} WHERE ${s.id}=?`, [n], c);
        await c.commit();
        res.json({ deleted: true });
    }
    catch (e) {
        await c.rollback();
        throw e;
    }
    finally {
        c.release();
    } }));
    // Mandatory categories remain in place; administrators can edit labels and descriptions.
    app.put('/api/admin/categories/:id', auth, admin, wrap(async (req, res) => { const fields = ['category_name', 'category_name_kn', 'description', 'description_kn']; const result = await query(`UPDATE categories SET ${fields.map(f => f + '=?').join(',')} WHERE category_id=?`, [...fields.map(f => text(req.body[f], f.includes('name') ? 190 : 5000)), id(req.params.id)]); if (!result.affectedRows)
        throw fail(404, 'Category not found'); res.json({ updated: true }); }));
}
