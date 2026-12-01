/* ============================================================
 * st-chatu8-dna 角色 DNA 档案库 —— 独立版入口 v2.9.34
 *
 * 这个扩展只做三件事：
 *   1. 防重入：已经有档案库实例（融合版或另一个独立版）在跑就停手；
 *   2. 加载 dna.js（它会自己挂到智绘姬设置面板当「档案库」页签，没有智绘姬就降级为独立弹窗）；
 *   3. 在酒馆「扩展菜单」放一个「角色 DNA 档案库」入口。
 *
 * 刻意保持「零静态 import / 零 export」：入口文件在个别 SillyTavern 构建里会被当普通脚本
 * 加载，静态模块语法会直接抛 Unexpected token。真正的模块（dna.js）在这里用动态 import() 加载。
 *
 * dna.js 的地址不写死相对路径：普通脚本里 import('./dna.js') 会按「页面目录」而不是
 * 「本脚本目录」解析，结果请求到 /dna.js（404 或空响应），浏览器报 Unexpected end of input。
 * 所以这里先通过 <link> / <script> 标签反推出本扩展目录，再拼出绝对地址，并带版本串绕开缓存。
 * ============================================================ */
const MODULE = 'st-chatu8-dna';
const LOAD_FLAG = '__stChatu8DnaLoaded';
const VERSION = '2.9.35';
const CACHE_TAG = '2.9.35-4';

function toast(kind, msg) {
    try {
        const t = globalThis.toastr;
        if (t && typeof t[kind] === 'function') { t[kind](msg, '角色 DNA 档案库'); return; }
    } catch (e) { /* 忽略 */ }
    console[kind === 'error' ? 'error' : 'log']('[DNA] ' + msg);
}

function stContext() {
    try {
        const st = globalThis.SillyTavern;
        if (st && typeof st.getContext === 'function') return st.getContext();
    } catch (e) { /* 忽略 */ }
    return null;
}

function stSettings() {
    const ctx = stContext();
    if (ctx && ctx.extension_settings) return ctx.extension_settings;
    return (typeof globalThis.extension_settings === 'object' && globalThis.extension_settings) ? globalThis.extension_settings : null;
}

/* 由任意一个「本扩展目录下的文件地址」推出同目录 dna.js 的绝对地址 */
function dnaUrlFrom(href) {
    try {
        const dir = new URL('.', href);
        return new URL('dna.js', dir).toString() + '?v=' + encodeURIComponent(CACHE_TAG);
    } catch (e) { return null; }
}

function findDnaUrl() {
    /* 1) 普通脚本加载时当前脚本就是入口文件，最准 */
    try {
        const cs = document.currentScript;
        if (cs && cs.src && /st-chatu8-dna|dna/i.test(cs.src)) {
            const u = dnaUrlFrom(cs.src);
            if (u) return u;
        }
    } catch (e) { /* 忽略 */ }
    /* 2) manifest 的 css 一定被注入成 <link>，用它反推目录最可靠 */
    for (const l of document.querySelectorAll('link[rel="stylesheet"][href]')) {
        if (!/st-chatu8-dna/i.test(l.href)) continue;
        const u = dnaUrlFrom(l.href);
        if (u) return u;
    }
    /* 3) 任何指向本扩展的 <script>（含 ST 用 type=module 加载的入口） */
    for (const s of document.querySelectorAll('script[src]')) {
        if (!/st-chatu8-dna/i.test(s.src)) continue;
        const u = dnaUrlFrom(s.src);
        if (u) return u;
    }
    /* 4) 兜底：模块环境下的相对路径本来就是对的 */
    return './dna.js?v=' + encodeURIComponent(CACHE_TAG);
}

/* 另一个档案库实例是否已经在跑？融合版和独立版共用 window.__DNA_RECORD_FLOOR__。 */
function otherInstanceRunning() {
    return typeof globalThis.__DNA_RECORD_FLOOR__ === 'function' || !!globalThis[LOAD_FLAG];
}

/* 加载失败时把「实际取到了什么」打到控制台，下次报错可以直接看出是 404 / 空文件 / 还是真语法错 */
async function diagnoseDna(url) {
    try {
        const r = await fetch(url, { cache: 'no-store' });
        const txt = await r.text();
        if (txt.length < 2000 || /^\s*</.test(txt)) {
            console.error('[DNA] 诊断：请求 ' + url + ' 得到 ' + r.status + '，内容长度 ' + txt.length +
                '，开头 ' + JSON.stringify(txt.slice(0, 80)) +
                '\n→ 这说明拿到的是 404 页面 / 空响应，不是 dna.js 本身。请检查扩展目录下 dna.js 是否存在、文件名大小写是否正确。');
        } else {
            console.error('[DNA] 诊断：请求 ' + url + ' 得到 ' + r.status + '，内容长度 ' + txt.length +
                '\n→ 文件本身已取到，说明是语法层面的问题。请把这一段连同上一行报错一起发出来。\n开头 ' +
                JSON.stringify(txt.slice(0, 80)) + '\n结尾 ' + JSON.stringify(txt.slice(-80)));
        }
    } catch (e) {
        console.error('[DNA] 诊断失败（连取都取不到）：' + url, e);
    }
}

async function loadDna() {
    if (otherInstanceRunning()) {
        toast('error', '已经有一个角色 DNA 档案库在运行（融合版或另一个独立版）。请不要重复启用，否则会重复记录档案。');
        console.warn('[DNA] 检测到已存在的档案库实例，独立版不再加载。');
        return false;
    }
    globalThis[LOAD_FLAG] = true;
    globalThis.__ST_CHATU8_DNA_VERSION__ = VERSION;
    const url = findDnaUrl();
    try {
        console.log('[DNA] 正在加载 ' + url);
        await import(url);
        console.log('[DNA] st-chatu8-dna 独立版 v' + VERSION + ' 已加载');
        return true;
    } catch (e) {
        globalThis[LOAD_FLAG] = false;
        toast('error', '加载失败：' + ((e && e.message) || e));
        console.error('[DNA] dna.js 加载失败', e);
        await diagnoseDna(url);
        return false;
    }
}

/* 扩展菜单入口：酒馆「扩展」下拉里的「角色 DNA 档案库」 */
function addMenuEntry() {
    const mount = () => {
        const menu = document.getElementById('extensionsMenu');
        if (!menu) return false;
        if (menu.querySelector('.dna-menu-entry')) return true;
        const item = document.createElement('div');
        item.className = 'list-group-item flex-container flexGap5 interactable dna-menu-entry';
        item.tabIndex = 0;
        item.innerHTML = '<div class="fa-solid fa-dna extensionsMenuExtensionButton"></div><span>角色 DNA 档案库</span>';
        item.addEventListener('click', () => {
            if (typeof globalThis.__ST_CHATU8_DNA_OPEN__ === 'function') {
                globalThis.__ST_CHATU8_DNA_OPEN__();
            } else {
                toast('error', '档案库还没加载完，稍等一下再点');
            }
            try { globalThis.jQuery && globalThis.jQuery('#extensionsMenu').hide(); } catch (e) { /* 忽略 */ }
        });
        menu.appendChild(item);
        return true;
    };
    if (mount()) return;
    const obs = new MutationObserver(() => { if (mount()) obs.disconnect(); });
    obs.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => obs.disconnect(), 120000);
}

(function main() {
    const settings = stSettings();
    if (settings && !settings[MODULE]) settings[MODULE] = {};

    /* 等所有扩展脚本落地再判断，避免和融合版抢跑出现两份实例 */
    setTimeout(async () => {
        const ok = await loadDna();
        addMenuEntry();
        if (ok) {
            try {
                if (settings && !settings[MODULE].welcomed) {
                    settings[MODULE].welcomed = true;
                    toast('info', '已启用：打开智绘姬设置面板，左侧会看到「档案库」页签；也可以从「扩展」菜单里的「角色 DNA 档案库」打开独立面板。');
                }
            } catch (e) { /* 忽略 */ }
        }
    }, 500);
})();
