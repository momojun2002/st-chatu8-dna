const kindNames = { game: '游戏', acg: '动漫与漫画', other: '其他' };

function tally(map, id, label = id) {
    if (!id) return;
    const entry = map.get(id);
    if (entry) entry.count++;
    else map.set(id, { id, label, count: 1 });
}

export function atlasBrowse({ works = [], outfits = [], characters = [], workTaxonomy = {}, outfitTaxonomy = {} }, state = {}) {
    const { view = 'works', category = '', sub = '', series = '', work = '', origin = '' } = state;
    const q = String(state.q || '').trim().toLowerCase();
    const matches = (...fields) => !q || fields.some(v => String(v ?? '').toLowerCase().includes(q));
    const categories = new Map(), subs = new Map(), rows = [];
    if (view === 'works' || view === 'series') {
        const cards = new Map(), categoryCards = new Map(), subCards = new Map();
        const countCard = (seen, counts, id, label, seriesId) => {
            if (!seen.has(id)) seen.set(id, new Set());
            if (!seen.get(id).has(seriesId)) {
                seen.get(id).add(seriesId);
                tally(counts, id, label);
            }
        };
        for (const item of works) {
            const [id, label] = String(item.parent || '').split('::');
            if (view === 'works' ? id : !id || (series && id !== series)) continue;
            if (!matches(item.tag, item.name, item.kind, item.cat, item.year, item.region, id, label)) continue;
            const root = view === 'series' && !series;
            if (root) countCard(categoryCards, categories, item.kind, kindNames[item.kind] || item.kind, id);
            else tally(categories, item.kind, kindNames[item.kind] || item.kind);
            if (category && category !== item.kind) continue;
            if (category) {
                if (root) countCard(subCards, subs, item.cat, item.cat, id);
                else tally(subs, item.cat);
            }
            if (sub && (!category || sub !== item.cat)) continue;
            if (root) tally(cards, id, label || id);
            else rows.push(item);
        }
        for (const card of cards.values()) rows.push(card);
    } else if (view === 'outfits') {
        const cats = new Map(), names = new Map(), parents = new Map(), labels = new Map();
        for (const cat of outfitTaxonomy.cats || []) {
            cats.set(cat.id, cat.name); names.set(cat.name, cat.id);
            for (const [id, label] of cat.subs || []) {
                parents.set(id, cat.id); labels.set(id, label);
            }
        }
        for (const item of outfits) {
            const generic = !item.w || item.w === 'general' || item.w === 'generic_outfit';
            if (origin && origin !== (generic ? 'generic' : 'work')) continue;
            if (!matches(item.n, item.a, item.w, item.wt, item.cat, item.ids, item.tag, item.detail, item.d)) continue;
            const ids = new Set(item.ids || []), memberships = new Set();
            if (item.cat) memberships.add(names.get(item.cat) || item.cat);
            for (const id of ids) if (parents.has(id)) memberships.add(parents.get(id));
            for (const id of memberships) tally(categories, id, cats.get(id) || id);
            if (category && !memberships.has(category)) continue;
            if (category) for (const id of ids) if (parents.get(id) === category) tally(subs, id, labels.get(id));
            if (sub && (!category || parents.get(sub) !== category || !ids.has(sub))) continue;
            rows.push(item);
        }
    } else if (view === 'characters') {
        const names = new Map(works.map(item => [item.tag, item.name]));
        const memberships = new Map();
        for (const facet of (workTaxonomy[work]?.facets || [])) {
            for (const [group, tags] of Object.entries(facet.groups || {})) {
                for (const tag of new Set(tags)) {
                    if (!memberships.has(tag)) memberships.set(tag, new Map());
                    const byFacet = memberships.get(tag);
                    if (!byFacet.has(facet.id)) byFacet.set(facet.id, { label: facet.name, groups: new Set() });
                    byFacet.get(facet.id).groups.add(group);
                }
            }
        }
        for (const item of characters) {
            if (work && item.w !== work) continue;
            if (!matches(item.n, item.a, item.t, item.k, item.w, names.get(item.w))) continue;
            if (!work) {
                tally(categories, item.w, names.get(item.w) || item.w);
                if (category || sub) continue;
            } else {
                const byFacet = memberships.get(item.t);
                if (byFacet) for (const [id, f] of byFacet) tally(categories, id, f.label);
                const selected = byFacet?.get(category);
                if (category && !selected) continue;
                if (selected) for (const group of selected.groups) tally(subs, group);
                if (sub && !selected?.groups.has(sub)) continue;
            }
            rows.push(item);
        }
    }
    return { categories: [...categories.values()], subs: [...subs.values()], rows, total: rows.length };
}
