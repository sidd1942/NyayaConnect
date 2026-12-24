
import { createHmac } from 'node:crypto';
import { serveWebsite } from './web.js';
import { registerAuthRoutes } from './routes/authRoutes.js';
import { registerCatalogRoutes } from './routes/catalogRoutes.js';
import { registerBookmarksRoutes } from './routes/bookmarksRoutes.js';
import { registerAdminRoutes } from './routes/adminRoutes.js';
import { registerSupportRoutes } from './routes/supportRoutes.js';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from './config.js';

const app = express();

const secret = process.env.JWT_SECRET;

if (!secret || secret.length < 32) {
    throw new Error('Run npm run setup first to generate a JWT secret.');
}

app.disable('x-powered-by');

// Production configuration
const production = process.env.NODE_ENV === 'production';

if (process.env.TRUST_PROXY === '1') {
    app.set('trust proxy', 1);
}

// Security middleware
app.use(
    helmet({
        strictTransportSecurity: production ? undefined : false,
        contentSecurityPolicy: {
            directives: {
                upgradeInsecureRequests: production ? [] : null
            }
        }
    })
);

// Prevent API caching
app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
});

// JSON middleware
app.use(express.json({ limit: '100kb' }));

// Utility functions
const wrap = fn =>
    (req, res, next) =>
        Promise.resolve(fn(req, res, next)).catch(next);

const fail = (status, message) =>
    Object.assign(new Error(message), { status });

const query = async (sql, params = [], conn = db) =>
    (await conn.execute(sql, params))[0];

const id = x => {
    const n = Number(x);
    if (!Number.isSafeInteger(n) || n < 1) {
        throw fail(400, 'Invalid ID');
    }
    return n;
};

const text = (v, max = 5000) => {
    if (typeof v !== 'string' || !v.trim() || v.trim().length > max) {
        throw fail(400, 'Missing or invalid text field');
    }
    return v.trim();
};

const publicUser = 'user_id,full_name,email,phone,role,created_at';

const sessionVersion = hash =>
    createHmac('sha256', secret).update(hash).digest('hex');

// Authentication middleware
const auth = wrap(async (req, res, next) => {
    let p;

    try {
        p = jwt.verify(
            (req.headers.authorization || '').replace(/^Bearer /, ''),
            secret,
            { algorithms: ['HS256'] }
        );
    } catch {
        throw fail(401, 'Please sign in');
    }

    const [u] = await query(
        `SELECT ${publicUser},password FROM users WHERE user_id=?`,
        [p.sub]
    );

    if (!u || p.ver !== sessionVersion(u.password)) {
        throw fail(401, 'Session expired. Please sign in again.');
    }

    const { password, ...safeUser } = u;
    req.user = safeUser;

    next();
});

// Admin middleware
const admin = (req, res, next) =>
    req.user.role === 'admin'
        ? next()
        : next(fail(403, 'Administrator access required'));

// Rate limiter
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 60,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: 'Too many attempts. Try later.'
    }
});

// Catalog types
const types = {
    right: {
        table: 'rights',
        id: 'right_id',
        title: 'title_en',
        kn: 'title_kn',
        map: 'right_categories',
        fields: [
            'title_en',
            'title_kn',
            'description_en',
            'description_kn',
            'legal_reference',
            'official_source',
            'assistance_en',
            'assistance_kn',
            'last_reviewed'
        ]
    },

    scheme: {
        table: 'schemes',
        id: 'scheme_id',
        title: 'scheme_name_en',
        kn: 'scheme_name_kn',
        map: 'scheme_categories',
        fields: [
            'scheme_name_en',
            'scheme_name_kn',
            'description_en',
            'description_kn',
            'benefits_en',
            'benefits_kn',
            'eligibility_en',
            'eligibility_kn',
            'required_documents',
            'documents_kn',
            'application_process_en',
            'application_process_kn',
            'official_source',
            'department',
            'scheme_type',
            'last_reviewed'
        ]
    }
};

const spec = t => {
    if (!Object.hasOwn(types, t)) {
        throw fail(400, 'Invalid item type');
    }
    return types[t];
};

// Official government URL validation
function official(v) {
    const u = new URL(text(v, 1000));

    if (
        u.protocol !== 'https:' ||
        u.username ||
        u.password ||
        !/(^|\.)(gov\.in|nic\.in)$/.test(u.hostname)
    ) {
        throw fail(
            400,
            'Use an official HTTPS government URL (.gov.in or .nic.in)'
        );
    }

    return u.href;
}

// Field validation
function value(f, v) {
    if (f === 'last_reviewed') {
        if (!v) return null;

        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(v) ||
            !Number.isFinite(Date.parse(v)) ||
            new Date(v).toISOString().slice(0, 10) !== v ||
            v > new Date().toISOString().slice(0, 10)
        ) {
            throw fail(400, 'Invalid review date');
        }

        return v;
    }

    if (f === 'official_source') {
        try {
            return official(v);
        } catch {
            throw fail(400, 'Enter a valid official HTTPS government URL');
        }
    }

    if (f === 'scheme_type' && !['Central', 'Karnataka'].includes(v)) {
        throw fail(400, 'Invalid government type');
    }

    return text(
        v,
        f.includes('title') ||
        f.includes('scheme_name') ||
        f === 'department'
            ? 190
            : f === 'legal_reference'
                ? 255
                : 5000
    );
}

// Shared route configuration
const shared = {
    wrap,
    fail,
    query,
    id,
    text,
    publicUser,
    auth,
    admin,
    limiter,
    types,
    spec,
    value,
    db,
    bcrypt,
    jwt,
    secret,
    rateLimit,
    sessionVersion
};

// Register API routes
registerAuthRoutes(app, shared);
registerCatalogRoutes(app, shared);
registerBookmarksRoutes(app, shared);
registerAdminRoutes(app, shared);
registerSupportRoutes(app, shared);

// Optional website serving
const website = serveWebsite(app, express, {
    required: process.env.SERVE_WEB === '1'
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: 'Not found'
    });
});

// Error handler
app.use((e, req, res, next) => {
    if (e.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
            message: 'This entry already exists'
        });
    }

    if (e.code === 'ER_NO_REFERENCED_ROW_2') {
        return res.status(400).json({
            message: 'Selected category does not exist'
        });
    }

    if (!e.status) {
        console.error(e.code || e.message);
    }

    res.status(e.status || 500).json({
        message: e.status
            ? e.message
            : 'Server/database error. Check the server console.'
    });
});

// ==========================================
// RAILWAY DEPLOYMENT SERVER CONFIGURATION
// ==========================================

// Railway automatically assigns PORT.
// Local development uses port 5000.
const PORT = Number(process.env.PORT) || 5000;

// Listen on all network interfaces.
// Required for Railway external access.
const HOST = '0.0.0.0';

// Start Express server
app.listen(PORT, HOST, () => {
    console.log(
        `NyayaConnect ${website ? 'website' : 'API'} running on port ${PORT}`
    );
});
