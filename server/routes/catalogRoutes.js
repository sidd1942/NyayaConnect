export function registerCatalogRoutes(app, context) {
    const { wrap, fail, query, id, text, publicUser, auth, admin, limiter, types, spec, value, db, bcrypt, jwt, secret, rateLimit } = context;
    app.get('/api/categories', wrap(async (req, res) => { const q = '%' + String(req.query.q || '').slice(0, 150) + '%'; res.json(await query('SELECT * FROM categories WHERE category_name LIKE ? OR category_name_kn LIKE ? OR description LIKE ? OR description_kn LIKE ? ORDER BY category_id', [q, q, q, q])); }));
    app.get('/api/categories/:id', wrap(async (req, res) => { const [c] = await query('SELECT * FROM categories WHERE category_id=?', [id(req.params.id)]); if (!c)
        throw fail(404, 'Category not found'); res.json(c); }));
    app.get('/api/items/:type', wrap(async (req, res) => { const s = spec(req.params.type); const q = '%' + String(req.query.q || '').slice(0, 150) + '%'; let sql = `SELECT x.* FROM ${s.table} x WHERE (x.${s.title} LIKE ? OR x.${s.kn} LIKE ? OR x.description_en LIKE ? OR x.description_kn LIKE ?)`; const p = [q, q, q, q]; if (req.query.category) {
        sql += ` AND EXISTS(SELECT 1 FROM ${s.map} m WHERE m.${s.id}=x.${s.id} AND m.category_id=?)`;
        p.push(id(req.query.category));
    } if (req.query.government && req.params.type === 'scheme') {
        sql += ' AND x.scheme_type=?';
        p.push(req.query.government);
    } res.json(await query(sql + ` ORDER BY x.${s.id}`, p)); }));
    app.get('/api/items/:type/:id', wrap(async (req, res) => { const s = spec(req.params.type); const [r] = await query(`SELECT * FROM ${s.table} WHERE ${s.id}=?`, [id(req.params.id)]); if (!r)
        throw fail(404, 'Item not found'); r.category_ids = (await query(`SELECT category_id FROM ${s.map} WHERE ${s.id}=?`, [r[s.id]])).map(x => x.category_id); res.json(r); }));
}
