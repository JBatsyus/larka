const PER_PAGE = 12;

/** Базовый путь GitHub Pages: /larka на проде, пусто при локальном корне. */
export function siteBase() {
    return document.querySelector('meta[name="site-base"]')?.content || '';
}

export function assetUrl(path) {
    if (!path || /^(https?:|data:|tel:|mailto:|#)/.test(path)) return path;
    if (path.startsWith('/')) return `${siteBase()}${path}`;
    return path;
}

function mapSource(raw) {
    return raw.map((f) => ({
        id: String(f.flat_id ?? f.id),
        room: String(f.room),
        name: f.name || `Евро-${f.room}`,
        tag: f.tag || `${f.room}Е`,
        area: Number(f.area),
        living_area: Number(f.living_area),
        floor: Number(f.floor),
        floors_total: Number(f.floors_total || 25),
        entrance: String(f.entrance),
        apartment: String(f.apartment),
        price: Number(f.price),
        deadline: f.deadline || 'III кв. 2029',
        finish: f.finish || 'Черновая',
        img: f.img,
        promo: Boolean(f.promo) || ['213', '462'].includes(String(f.apartment)),
    }));
}

function queryFlats(all, params) {
    let q = [...all];
    const ids = params.getAll('ids[]');
    if (ids.length) q = q.filter((f) => ids.includes(f.id));
    const rooms = params.getAll('rooms[]');
    if (rooms.length) q = q.filter((f) => rooms.includes(f.room));
    const sections = params.getAll('sections[]');
    if (sections.length) q = q.filter((f) => sections.includes(f.entrance));
    for (const [field, mul] of [['price', 1e6], ['area', 1], ['floor', 1]]) {
        if (params.get(`${field}_from`)) q = q.filter((f) => f[field] >= Number(params.get(`${field}_from`)) * mul);
        if (params.get(`${field}_to`)) q = q.filter((f) => f[field] <= Number(params.get(`${field}_to`)) * mul);
    }
    const [field, dir] = (params.get('sort') || 'price_asc').split('_');
    q.sort((a, b) => {
        if (a[field] === b[field]) return 0;
        const cmp = a[field] > b[field] ? 1 : -1;
        return dir === 'desc' ? -cmp : cmp;
    });
    const page = Math.max(1, Number(params.get('page') || 1));
    const total = q.length;
    return {
        total,
        page,
        pages: Math.max(1, Math.ceil(total / PER_PAGE)),
        items: ids.length ? q : q.slice((page - 1) * PER_PAGE, page * PER_PAGE),
    };
}

/** Laravel API или статический JSON для GitHub Pages. */
export async function loadFlats(endpoint, params, signal) {
    if (endpoint.endsWith('.json')) {
        const raw = await (await fetch(endpoint, { signal })).json();
        return queryFlats(mapSource(raw), params);
    }
    const res = await fetch(`${endpoint}?${params}`, { headers: { Accept: 'application/json' }, signal });
    return res.json();
}
