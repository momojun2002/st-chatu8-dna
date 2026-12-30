/**
 * 档案库 · 已融合进 st-chatu8（由融合入口 index.js 引入本文件）
 * ---------------------------------------------------------------
 * 本文件是原扩展的构建产物（原 st-chatu8-dna/index.js）。
 * 字段规则已经内联在下方，不需要再跑构建脚本。
 *
 * v2.9.33：档案分库方式改成三选一（全局共用一份 / 跟随角色卡 / 跟随角色卡存档），
 *          老的布尔 followChar 自动迁移；条目上的「复制」换成「导出」，单条导出成 JSON；
 *          小锁旁边新增「设为全局」，全局角色在任何角色卡与任何存档里都能看到
 * v2.9.32：分类操作里新增「清空全部」——把当前库的所有分类和条目一次清空
 *          （内置库是插件里的静态文件，删不掉，所以不逐条记 deleted、只打一个「整库已清空」
 *          标记，合库时跳过内置本体；点「重载内置库」/「恢复内置」可以全部找回来）
 * v2.9.31：同人资料库进页面卡几秒的优化——合并结果、分类统计、分类下拉三样都缓存起来了
 *          （10 万条库以前每次渲染都要重新规范化 + 统计 + 重建 9629 个 option，手机上一次
 *          一两秒）；分类下拉最多铺 800 项、其余靠搜索框筛；搜索框输入加了防抖；
 *          「内置库来源」下拉不再每次渲染都把导入的那份整库从 IndexedDB 读出来只为看条数
 * v2.9.30：修两个 bug——①「重载内置库」解压出来的结果只放内存，重进酒馆（游戏）内置库就消失、
 *          得再点一次；现在解压成功顺手把整库存进 IndexedDB，下次进游戏直接从本地读回来；
 *          ②同人库搜索框打字没反应：libHit 里用了那层拿不到的 tag 变量，一有搜索词就抛
 *          ReferenceError，又被外面的 .catch 吞掉——改成由调用方把 scope 传进来
 * v2.9.28：档案字段新增「ip」（角色出自哪部作品）——内置默认模板改成十二段，三份内置上下文预设
 *          同步加上 ip 填写规则（判断得出出处就写作品名，原创角色写「无」）；
 *          底部详情里的字段编辑入口整个删掉，改档案只走列表上的小铅笔弹窗；
 *          弹窗里的历史存档小按钮补上样式（原先取不到 #dna-tab 作用域的 .dna-mini，退化成白块）
 * v2.9.19：档案详情底部新增「历史存档」——自动记录 / 手动生成 / 同人库生成，每次更新前的那一版
 *          自动留一份，每个角色最多保存 3 份（内容没变不留），可以随时查看旧版全文并一键回档；
 *          回档时当前这版也会进历史，点错了还能再回回来
 * v2.9.18：内置预设加版本号——presets/ 里的内置预设改版后，下次进酒馆自动重装（以前只在首次安装时装一次，
 *          改了文件用户库里那份永远不变，等于白改）；预设管理框新增「更新内置」按钮可手动强刷
 * v2.9.17：新增「别称」字段（小名 / 外号 / 昵称，多个用「、」隔开）——
 *          写档案时只增不减地并进老档案；正文用别称称呼也算这个角色出场（发送数据、形态切换都认）；
 *          档案列表在名字后面显示别称；三份内置上下文预设与内置字段规范同步加上别称规则
 * v2.9.16：档案详情里每个字段条目都带小锁头——锁住的字段 AI 不改写、手动也点不开编辑；
 *          锁按字段名存，所以模板里多加出来的字段（九段变十段十二段…）同样能单独锁
 * v2.9.15：档案模板瘦身——模板只管「有哪些字段」，字段规范 / 输出格式那些提示词交回上下文预设；
 *          模板新增「新建模板 / 编辑模板」悬浮窗编辑器（方便二创），面板与弹窗都提醒「改模板必须同步改预设」；
 *          「发送数据」里没用的「发给哪几种请求」勾选和预览 / 状态栏位删掉，只留「发送 DNA」一个总开关
 * v2.9.14：手动生成的收录规则改为「用户要求优先 + 判断轻重（轻的也照样建档，只影响详略）」；
 *         ① 按世界书条目生成里的条目列表可以折叠；智绘姬 LLM 页签的模型参数 / 上下文配置 / 上下文历史可折叠并记住状态
 * v2.9.13：服装线并入「组合生成」——①②③ 任意组合，服装不许单独生成。
 * v2.9.12：档案库新增「档案模板」——模板可导出 / 导入 / 切换 / 删除，默认模板内置不可删；
 *         模板决定 AI 输出哪些字段、字段规则、JSON 格式，自动记录与手动生成都跟它走；
 *         老档案换模板后详情里照旧显示多出来的字段。
 * v2.9.11：「发送数据」只留把 DNA 发给 LLM（去掉发送范围）；手动生成三条线整合——世界书 / 角色 / 服装
 *          可以单独生成，也可以「三条一起生成」；AI 回复（实时）加折叠按钮，默认收起，状态记在设置里
 *          （退出再进来还是上次那样）；手机版勾选列表字号缩小、条目名可换行
 * v2.9.10：设置最底部加「保存」；世界书条目加小眼睛（悬浮窗看原文 / 改 / 存回酒馆或智绘姬世界书）；
 *          导入文本支持按 token 分段（「分段生成tokens上限」），一段一次请求；
 *          子页签重排：档案库单独一栏，其余配置归入「自动生成」（扫描层数 / 记录间隔也搬进去了）
 * v2.9.9：折叠功能推倒重做（原来借用了智绘姬本体的折叠类，被本体在 document 上的委托点击又 toggle 一次，
 *         一次点击 toggle 两下 = 点了没反应；现在换成 DNA 自己的类名 + 自己的点击委托 + 自己记状态）
 * v2.9.6：LLM 配置与上下文预设拆成「档案库 / 手动生成」两套（各选各的，互不影响）；
 *         正则 & 测试工具搬进档案库最下面；手动生成新增自己的测试工具（组装/试跑，不写档案）
 * v2.9.5：上下文预设支持导出 / 改名；内置默认预设「昆仑DNA档案记录版 · 九字段」首次安装自动装入
 * v2.9.4：手动生成拆成两条独立的线——只勾世界书能生成、只勾角色也能生成
 * v2.9.3：新增「手动生成 DNA」；预设条目可编辑；档案字段可编辑；LLM 配置独立
 * v2.9.2：界面重做，与智绘姬本体同一套主题变量与组件规范；预设条目改为框内一行一条、可下拉
 * v2.9.1：预设条目可逐条开关；附加配置卡片只留两个开关
 * v2.9.0：新增「上下文预设」卡片——可导入智绘姬格式的上下文预设，DNA 记录按预设条目组装 messages
 * v2.8.0：手机版界面 + 自动认设备；双开关独立；扩展声明依赖智绘姬
 * v2.7.0：发送数据（智绘姬跑 LLM 时把 DNA 塞进它的请求）
 * v2.6.0：只收 AI 输出楼层；附加配置改为读智绘姬 LLM 配置，不再硬编码
 * v2.5.0：接上智绘姬正则，新增测试工具
 * v2.2.0：API 配置直接复用智绘姬 LLM 页签那份，不再单独存一份
 */

import { eventSource, event_types, getRequestHeaders, saveSettingsDebounced } from '../../../../script.js';
import { extension_settings, getContext } from '../../../extensions.js';

import { atlasBrowse } from './atlas-browser.js?v=3.7.0';

const MODULE = 'st-chatu8-dna';
const CHATU8 = 'st-chatu8';
const SHARED = '__shared__';
const NO_CARD = '__no_card__';

/* ------------------------------ 默认设置 ------------------------------ */
const DEFAULTS = {
    enabled: false,
    annVer: '',      // 已读过的公告版本号（= 最新一版就不再弹）
    followMode: 'chat',        // 档案按什么分库：global=全局共用一份 / card=跟随角色卡（同卡各存档共用） / chat=跟随角色卡存档（每个存档一份）
    globalOffCards: {},        // 哪些角色卡关掉了「全局角色」栏位：{ 角色卡标识: true }
    /* 「默认预设」：由用户自己指定。新角色卡 / 没单独选过的场景一律用它，
       不再固定退回内置那份 —— 否则改过预设的人换张卡就被打回原形。 */
    defaultPresetLib: '',
    defaultPresetGen: '',
    defaultPresetRanobe: '',
    updateExisting: true,      // AI自动更新档案库：同名角色按当前剧情更新
    libStream: true,           // 档案库流式输出：开着能实时看到 AI 写的字；关掉就等整段回来（只影响档案库）
    scanDepth: 3,              // 每次扫最近 N 层
    autoScan: true,            // 自动记录
    autoEvery: 3,              // 每 N 层 AI 回复触发一次
    autoMinChars: 0,           // 最新一层 AI 正文至少 N 字才自动记录；0 = 不限制
    notify: true,
    useRegex: true,            // 发送给 AI 之前先过一遍智绘姬的正则
    /* 界面：auto = 手机用手机版、电脑用电脑版；也可以手动锁定 */
    uiMode: 'auto',
    /* 附加配置：这两项在插件里有自己的开关，和智绘姬 LLM 页签那边的开关互不影响 */
    breakTool: false,          // 用智绘姬「自定义 Tool 工具配置」
    breakTail: false,          // 用智绘姬「末尾多 Role 消息」
    /* 发送数据：智绘姬跑 LLM（出 Tag / Tag 修改…）时，把对应角色的 DNA 一起发过去 */
    sendEnabled: true,
    /* 字段锁：{ 字段名: true }。锁住的字段 AI 不改写、手动也不能编辑。
       按字段名存（不按人物），所以模板里加了新字段也能单独锁。 */
    fieldLocks: {},
    /* 发送字段勾选：{ 字段名: true/false } 记录这个字段跟不跟着「发送数据」发出去。
       没记录的字段走默认：SEND_DEFAULT_OFF_FIELDS 里那几个默认不发，其它照常发。
       只影响「发送数据」这一条路，自动记录那边照旧读全部字段。 */
    sendFields: {},
    atlasScenes: {},
    /* 「发送数据」页签：挑世界书条目，勾上的条目正文会作为【世界书数据】拼进
       自动生成（档案库记录）的提示词，位置在【剧情正文】后面。 */
    sendSource: 'st',          // st = 酒馆世界书（书 + 条目）；chatu8 = 智绘姬世界书
    /* 「发送数据」总开关。false = 一个字都不发（勾选原样保留，下次打开还在）。
       关掉时 currentSendWb() 直接返回空串，自动记录 / 只组装 / 测试请求三条路一起生效。 */
    sendWbOn: true,
    /* 「触发发送」的自定义禁词：正文里出现这些词不算命中。内置那份在 SEND_HIT_BAN 里 */
    sendBanWords: '',
    /* 条目禁用表：条目名称里带这些词的，不管常驻还是触发，一律不发（记忆插件批量建的条目用） */
    sendEntryBan: '',
    /* 勾选按「档案库分库键」分别存：{ [cardKey]: { book: 世界书名, entries: ['书::uid', ...] } }。
       所以 A 角色卡（或 A 存档）勾的条目不会跑到 B 那边去，各存各的。
       book 为空 = 没手动选过，优先跟随角色卡的主世界书。 */
    sendSel: {},
    sendBook: '',              // 老数据（v3.2.1 及以前是全局一份），启动后会自动迁进 sendSel
    sendEntries: [],
    /* 别称禁词：这些词不会被录成别称（说的是关系 / 职业，谁都能用，
       正文里出现会同时点亮好几个人）。null = 用内置那套默认词表；
       在「档案库 → 别称禁词」里改过之后就整份存进这里，改完立刻生效。 */
    aliasBan: null,
    replyMaxTokens: 0,         // AI 回复的输出上限（token）；0 = 不设上限（默认不设）
    retryCount: 0,             // 请求失败时自动重试几次；0 = 不重试
    /* 上下文预设：导入一份智绘姬格式的上下文预设，DNA 记录时按它的条目组装 messages。
       不导入或关掉时，还是用下面 batchPrompt 那套内置提示词。 */
    presetEnabled: false,      // 用预设组装提示词
    presetName: '',            // 当前选中的预设名（全局那份；自动生成页签改按角色卡记，见 presetNameByCard）
    presetNameByCard: {},      // 自动生成（lib）的上下文预设按角色卡记：{ cardKey: 预设名 }
    presetMergeSystem: false,  // 把 system 消息合并到最前面一条（默认关：保持预设原本的穿插顺序）
    presets: {},               // 档案库（自动记录）的上下文预设：{ 预设名: { entries, importedAt, source } }
    presetsGen: {},            // 手动生成自己的上下文预设库（和档案库完全分开）
    genPresetName: '',         // 手动生成当前选中的预设名
    genPresetEnabled: false,   // 手动生成用不用预设组装
    genPresetMergeSystem: false, // 手动生成把 system 合并到开头一条
    genPresetSeeded: false,    // 是否已做过「把档案库预设复制一份给手动生成」的一次性迁移
    seedPreset: '',            // 内置默认预设（档案库那份）装过没有（存文件名，装过就不再自动装）
    seedGenPreset: '',         // 内置默认预设（手动生成那份）装过没有
    seedPresetVer: '',         // 已装的那份内置预设是哪个版本（内置预设改版后自动重装一次）
    seedGenPresetVer: '',
    /* 折叠状态：{ libAI, libLLM, libPreset, genAI, genLLM, genPreset } → true = 收起。
       DNA 自己记，不借智绘姬那套折叠状态（两边混用会互相打架）。 */
    folds: {},
    /* LLM 配置：DNA 自己记一份选中的配置名。只读智绘姬那份配置列表，
       不写回智绘姬的 current_llm_profile，两边各选各的。 */
    llmProfile: '',            // 档案库（自动记录）用哪份 LLM 配置
    llmProfileGen: '',         // 手动生成用哪份 LLM 配置（和档案库分开选）
    llmProfileBatch: '',       // 批量重做用哪份 LLM 配置（单独选，没选就跟着手动生成走）
    presetsBatch: {},          // 批量重做自己的一套上下文预设（跟档案库 / 手动生成 / 同人库互不干扰）
    batchPresetName: '',       // 批量重做当前选中的预设名
    batchPresetEnabled: true,  // 批量重做用预设组装提示词（默认开，内置那份已经写好）
    batchPresetMergeSystem: false,
    defaultPresetBatch: '',    // 批量重做的默认预设
    batchMax: 5,               // 每轮送几个角色去重做（可以自己改，不再是写死的 5）
    /* 手动生成：勾世界书条目 + 勾角色 → 生成 DNA */
    genSource: 'st',           // st = 酒馆世界书（书 + 条目）；chatu8 = 智绘姬世界书（条目列表）
    genBook: '',               // 选中的酒馆世界书名
    genBookFollowCard: true,   // 进入角色卡时把世界书自动切到这张卡的主世界书（手动选书会关掉它）
    genEntries: [],            // 勾选的条目：st 存 '书::uid'，chatu8 存条目名
    genChars: [],              // 勾选的智绘姬「角色管理」角色预设名
    genOutfits: [],            // 勾选的智绘姬「服装」服装预设名
    dnaTemplate: '',           // 当前用的档案模板名（'' = 内置默认模板，也就是最新的十八字段版）
    tplSeedVer: '',            // 内置模板结构版本装过没有：老用户升级时用来判断要不要自动切模板 + 提示
    dnaTemplates: {},          // 导入的档案模板：{ 模板名: { fields, rules, format, importedAt } }（全卡共用）
    dnaTemplatesByCard: {},    // 每个角色卡 / 会话各用哪份模板：{ cardKey: 模板名 }（'' = 默认模板）
    dnaTplLock: {},            // 模板锁：{ cardKey: true }。锁住的卡固定用自己那份模板，下拉框不能改
    genExtraChars: [],         // 手动补进去的角色名
    genInstruction: '',        // 额外要求（可留空）
    genTxtName: '',            // 导入的 txt 文件名（正文只在内存里，不落盘）
    genTxtChunk: 3000,         // 分段生成tokens上限：一条请求最多吃多少 token；0 = 不分段
    genTxtPart: 0,             // 0 = 全部段依次生成；1..N = 只生成第 N 段
    records: {},               // 内置存储：{ 卡片key: { card, entries: { 角色名: 档案 } } }
    /* 同人资料库：内置库是插件里的一份静态文件（1130 条，不塞进 settings），
       这里只存「用户改了什么」——编辑覆盖 / 新增 / 删除 / 勾选 / 额外要求。 */
    ranobe: null,              // 结构见 loadSettings 里的 normLib
    ranobeBuiltinSrc: 'remote',  // 内置库来源：'remote' = 从远程资料库下载，'custom' = 用户导入的那份（存 IndexedDB）
    wbLib: null,               // 按世界书生成：同样一套（数据源是当前角色卡世界书）
    presetsRanobe: {},         // 同人库 / 世界书页签共用的上下文预设库
    ranobePresetName: '',      // 当前选中的同人预设名
    ranobePresetEnabled: false,// 用预设组装（否则用内置 batchPrompt）
    ranobePresetMergeSystem: false,
    seedRanobePreset: '',
    seedBatchPreset: '',
    seedBatchPresetVer: '',      // 内置同人预设装过没有
    seedRanobePresetVer: '',
    llmProfileRanobe: '',      // 同人库用哪份 LLM 配置（空 = 跟着手动生成）
    /* 「酒馆后端代理」：按页签各自一个开关。开了之后 AI 请求发给酒馆自己的
       /api/backends/chat-completions/generate，由 ST 后端去访问真实 API，
       浏览器不再直连外部站点，跨域（CORS / Failed to fetch）问题就没了。 */
    stProxyLib: false,         // 档案库（自动记录）
    stProxyGen: false,         // 手动生成
    stProxyRanobe: false,      // 同人资料库
    stProxyBatch: false,       // 批量重做
    ipTagMigrated: false,      // 档案字段「ip」改名「同人标签」的旧数据迁移只做一次
};

/* 这几块默认收起（第一次进来看到的是收起状态）；没列在这里的块默认展开。
   状态本身存在 S.folds 里，退出再进来照旧——「上次是展开，下次还是展开」。 */
const FOLD_DEFAULT_FOLDED = { libAI: true, genAI: true, ranobeAI: true, archBan: false };

/* 旧版本里插件自己存过一份 API 配置，现在统一用智绘姬那份，这些键直接丢掉 */
const LEGACY_KEYS = ['worldbookName', 'useChatu8LLM', 'apiFormat', 'apiUrl', 'apiKey', 'model', 'modelCache', 'temperature', 'maxTokens'];

let S = loadSettings();
/* 老版本导入的预设末尾停在闭合标签（</task> 之类），模型会认为文档已结束，直接不输出。
   这里给这种预设补一条「开始任务」触发语，补过就打标记，只补一次。 */
const START_TRIGGER = `开始任务。

[system@linux-kernel ~]$ dna-engine --extract --strict --json
# 现在开始输出：先 <director_thinking>，再 <dna_archives>，不要复述规则。`;
function patchPresetStart() {
    let changed = false;
    for (const n of Object.keys(S.presets || {})) {
        const p = S.presets[n];
        if (!p || p.startPatched) continue;
        const list = Array.isArray(p.entries) ? p.entries : null;
        if (!list || !list.length) continue;
        const hasStart = list.some((e) => String((e && e.name) || '').indexOf('开始任务') >= 0);
        const lastOn = [...list].reverse().find((e) => e && e.enabled !== false);
        const tail = String((lastOn && lastOn.content) || '').trim();
        /* 末尾只剩闭合标签 → 缺开工指令 */
        const closedOnly = /^<\/(task|DNA记录|dna_archives|payload_tag)>/i.test(tail)
            || /<\/(task|DNA记录|dna_archives)>$/i.test(tail);
        if (hasStart || !closedOnly) continue;
        list.push({
            id: 'dna_start', name: '开始任务', role: 'user', content: START_TRIGGER,
            enabled: true, triggerMode: 'always', triggerWords: '', andTriggerWords: ''
        });
        p.entries = list;
        p.startPatched = true;
        changed = true;
    }
    return changed;
}
try {
    if (patchPresetStart()) saveSettingsDebounced();
} catch (e) { /* 忽略 */ }
/* 老版本留在设置里的 API 配置字段（apiUrl/apiKey/model/apiFormat/modelCache…）立刻落盘清掉，
   免得 settings.json 里一直躺着一份用不到的配置 */
try {
    extension_settings[MODULE] = S;
    saveSettingsDebounced();
} catch (e) { /* 忽略：扩展加载早期可能还没就绪 */ }
let scanning = false;
/* 楼层倒计时：状态全在这一个对象里（逻辑见下面「楼层倒计时」整段） */
const CD = {
    left: 0,        // 倒计时数字（0 = 还没初始化，渲染时按 autoEvery 显示）
    floors: -1,     // 上次确认过的 AI 楼层数（-1 = 还没对齐）
    tailSig: '',    // 最后一条 AI 楼层的正文签名：它还在变就说明这一层没写完
    stableAt: 0,    // 正文最后一次变化的时间（用来解除「卡在生成中」的误判）
    pending: false, // 已经到点，但上一轮记录还没跑完，等它跑完再点
    firing: false,  // 刚点过「立即记录」
    holdAtOne: false, // 已经触发过记录、数字停在 1，等这一轮记录跑完再回落到初始值
    lastDiag: '',   // 上次写进日志的「到点没触发」原因（相同原因不重复写）
    awaitChat: false, // 启动/换卡时聊天还没加载出楼层，等真正读到楼层再对齐（不补记历史楼层）
    timer: 0,
};
let selected = null;           // 当前在详情区查看的角色名
let viewingHist = '';          // 详情区里正展开看的那份历史存档：「角色名#序号」（'' = 都收起）
let searchTerm = '';           // 档案库搜索词（只存在内存里，不落盘）
let editingEntry = -1;         // 当前展开编辑的预设条目下标（-1 = 没开）
let editingScope = 'lib';      // 预设条目编辑框属于哪一套（lib / gen）
const LOG = [];

/* ------------------------------ 设置读写 ------------------------------ */
// 加载设置早于 FIELD_LOCK_SEP 初始化，兼容旧版按角色存储的字段锁。
function renameEquipmentKey(obj, key = '武器装备dna') {
    if (!obj || typeof obj !== 'object' || !Object.hasOwn(obj,key)) return;
    const next = key.slice(0,-3) + 'DNA';
    if (obj[next] == null || obj[next] === '') obj[next] = obj[key];
    delete obj[key];
}
function migrateEquipmentRecord(rec) {
    renameEquipmentKey(rec);
    if (Array.isArray(rec?._hist)) for (const snap of rec._hist) renameEquipmentKey(snap);
}
function equipmentFields(fields) {
    if (!fields.includes('武器装备dna')) return fields;
    const mapped = fields.map(k => k === '武器装备dna' ? '武器装备DNA' : k);
    return mapped.filter((k,i) => k !== '武器装备DNA' || mapped.indexOf(k) === i);
}
function migrateEquipmentSettings(out) {
    for (const lib of Object.values(out.records || {})) {
        for (const rec of Object.values(lib?.entries || {})) migrateEquipmentRecord(rec);
    }
    for (const tpl of Object.values(out.dnaTemplates || {})) {
        if (Array.isArray(tpl?.fields)) tpl.fields = equipmentFields(tpl.fields);
    }
    renameEquipmentKey(out.sendFields);
    for (const k of Object.keys(out.fieldLocks || {})) {
        if (k === '武器装备dna' || k.endsWith('\u0001武器装备dna')) renameEquipmentKey(out.fieldLocks,k);
    }
}

function loadSettings() {
    const saved = (extension_settings && extension_settings[MODULE]) || {};
    const out = {};
    for (const k in DEFAULTS) out[k] = (saved[k] === undefined || saved[k] === null) ? DEFAULTS[k] : saved[k];
    /* 老版本遗留字段，直接丢掉 */
    for (const k of LEGACY_KEYS) delete out[k];
    if (!out.records || typeof out.records !== 'object' || Array.isArray(out.records)) out.records = {};
    delete out.sendTargets;      // 发送范围设置已删掉（现在所有请求类型都发）
    if (!out.fieldLocks || typeof out.fieldLocks !== 'object' || Array.isArray(out.fieldLocks)) out.fieldLocks = {};
    if (!out.sendFields || typeof out.sendFields !== 'object' || Array.isArray(out.sendFields)) out.sendFields = {};
    /* 发送数据的上限单位从「字」改成「token」，老字段丢掉直接用新默认 */
    delete out.sendMaxChars;
    delete out.sendMaxTokens;   // 请求长度不再设上限，老字段清掉
    /* 分库方式：老版本只有一个布尔 followChar（true = 跟随角色卡存档，false = 全局共用） */
    if (saved.followMode === undefined || saved.followMode === null) {
        out.followMode = (saved.followChar === false) ? 'global' : 'chat';
    }
    /* 分库常量声明在文件后面，而 loadSettings 在模块加载期就执行了，这里不能用它（会 TDZ 报错） */
    if (['global', 'card', 'chat'].indexOf(out.followMode) < 0) out.followMode = DEFAULTS.followMode;
    delete out.followChar;
    out.retryCount = clampInt(out.retryCount, 0, 5, 0);
    if (typeof out.libStream !== 'boolean') out.libStream = true;
    /* AI 回复上限：0 = 不设上限（默认就是 0）；老版本没这字段时也给 0 */
    out.replyMaxTokens = clampInt(out.replyMaxTokens, 0, 200000, 0);
    /* 最新一层正文的字数门槛：0 = 不看字数，照旧按楼层数触发 */
    out.autoMinChars = clampInt(out.autoMinChars, 0, 100000, 0);
    /* 发送范围设置已删掉：只保留「把正文里出场角色的 DNA 发给 LLM」这一种行为 */
    delete out.sendMode;
    if (!out.presets || typeof out.presets !== 'object' || Array.isArray(out.presets)) out.presets = {};
    if (!out.presetsGen || typeof out.presetsGen !== 'object' || Array.isArray(out.presetsGen)) out.presetsGen = {};
    if (typeof out.annVer !== 'string') out.annVer = '';
    if (typeof out.genPresetName !== 'string') out.genPresetName = '';
    if (typeof out.genPresetEnabled !== 'boolean') out.genPresetEnabled = false;
    if (typeof out.genPresetMergeSystem !== 'boolean') out.genPresetMergeSystem = false;
    if (typeof out.genPresetSeeded !== 'boolean') out.genPresetSeeded = false;
    if (typeof out.presetName !== 'string') out.presetName = '';
    if (!out.presetNameByCard || typeof out.presetNameByCard !== 'object' || Array.isArray(out.presetNameByCard)) out.presetNameByCard = {};
    if (typeof out.seedPreset !== 'string') out.seedPreset = '';
    if (typeof out.seedGenPreset !== 'string') out.seedGenPreset = '';
    if (typeof out.seedPresetVer !== 'string') out.seedPresetVer = '';
    if (typeof out.seedGenPresetVer !== 'string') out.seedGenPresetVer = '';
    if (!out.folds || typeof out.folds !== 'object' || Array.isArray(out.folds)) out.folds = {};
    /* 默认收起的块显式写进设置：用户点开过（true→false）就一直记着是展开 */
    for (const fk of Object.keys(FOLD_DEFAULT_FOLDED)) {
        if (!(fk in out.folds)) out.folds[fk] = !!FOLD_DEFAULT_FOLDED[fk];
    }
    if (!Array.isArray(out.genOutfits)) out.genOutfits = [];
    /* 别称禁词：null = 内置默认那套；存坏了就当没改过 */
    if (out.aliasBan != null) {
        if (!Array.isArray(out.aliasBan)) out.aliasBan = null;
        else out.aliasBan = out.aliasBan.map((w) => String(w == null ? '' : w).trim()).filter(Boolean);
    }
    if (typeof out.dnaTemplate !== 'string') out.dnaTemplate = '';
    if (!out.dnaTemplates || typeof out.dnaTemplates !== 'object' || Array.isArray(out.dnaTemplates)) out.dnaTemplates = {};
    if (!out.dnaTemplatesByCard || typeof out.dnaTemplatesByCard !== 'object' || Array.isArray(out.dnaTemplatesByCard)) out.dnaTemplatesByCard = {};
    if (!out.dnaTplLock || typeof out.dnaTplLock !== 'object' || Array.isArray(out.dnaTplLock)) out.dnaTplLock = {};
    /* 选中的模板被删掉 / 存坏了 → 退回内置默认模板 */
    if (out.dnaTemplate && !out.dnaTemplates[out.dnaTemplate]) out.dnaTemplate = '';
    if (!['auto', 'desktop', 'mobile'].includes(out.uiMode)) out.uiMode = 'auto';
    /* v2.9.3 新增：LLM 配置独立 + 手动生成的选择 */
    if (typeof out.llmProfile !== 'string') out.llmProfile = '';
    if (typeof out.llmProfileGen !== 'string') out.llmProfileGen = '';
    if (typeof out.llmProfileBatch !== 'string') out.llmProfileBatch = '';
    if (typeof out.stProxyBatch !== 'boolean') out.stProxyBatch = false;
    if (!out.presetsBatch || typeof out.presetsBatch !== 'object' || Array.isArray(out.presetsBatch)) out.presetsBatch = {};
    if (typeof out.batchPresetName !== 'string') out.batchPresetName = '';
    if (typeof out.batchPresetEnabled !== 'boolean') out.batchPresetEnabled = true;
    if (typeof out.batchPresetMergeSystem !== 'boolean') out.batchPresetMergeSystem = false;
    if (typeof out.defaultPresetBatch !== 'string') out.defaultPresetBatch = '';
    /* 每轮数量：只能是 1~20 的整数，手改存档改成别的值就收回默认 */
    out.batchMax = Math.min(20, Math.max(1, parseInt(out.batchMax, 10) || 5));
    if (out.genSource !== 'chatu8') out.genSource = 'st';
    if (typeof out.genBook !== 'string') out.genBook = '';
    if (typeof out.genBookFollowCard !== 'boolean') out.genBookFollowCard = true;
    if (typeof out.genInstruction !== 'string') out.genInstruction = '';
    if (typeof out.genTxtName !== 'string') out.genTxtName = '';
    out.genTxtChunk = clampInt(out.genTxtChunk, 0, 200000, 3000);
    out.genTxtPart = clampInt(out.genTxtPart, 0, 9999, 0);
    for (const k of ['genEntries', 'genChars', 'genExtraChars', 'sendEntries']) {
        if (!Array.isArray(out[k])) out[k] = [];
        else out[k] = out[k].filter((x) => typeof x === 'string' && x.trim());
    }
    /* 「发送数据」页签的选择（数据源 / 世界书 / 勾选的条目） */
    if (out.sendSource !== 'chatu8') out.sendSource = 'st';
    out.sendWbOn = out.sendWbOn !== false;
    out.sendBanWords = (typeof out.sendBanWords === 'string') ? out.sendBanWords : '';
    out.sendEntryBan = (typeof out.sendEntryBan === 'string') ? out.sendEntryBan : '';
    if (typeof out.sendBook !== 'string') out.sendBook = '';
    /* 按分库键存的勾选：{ [cardKey]: { book, entries } }，脏数据一律丢掉重来 */
    if (!out.sendSel || typeof out.sendSel !== 'object' || Array.isArray(out.sendSel)) out.sendSel = {};
    for (const k of Object.keys(out.sendSel)) {
        const v = out.sendSel[k];
        if (!v || typeof v !== 'object' || Array.isArray(v)) { delete out.sendSel[k]; continue; }
        /* 老数据是单本 { book }，新数据是多本 { books, focus }；两种都收 */
        let books = Array.isArray(v.books) ? v.books.filter((x) => typeof x === 'string' && x.trim()) : [];
        if (!books.length && typeof v.book === 'string' && v.book.trim()) books = [v.book.trim()];
        let focus = (typeof v.focus === 'string') ? v.focus : '';
        if (books.indexOf(focus) < 0) focus = '';
        const isKey = (x) => typeof x === 'string' && x.trim();
        let always = Array.isArray(v.always) ? v.always.filter(isKey) : [];
        let filter = Array.isArray(v.filter) ? v.filter.filter(isKey) : [];
        /* 老存档只有 entries（勾了就发）：整份当常驻，行为不变 */
        if (!always.length && !filter.length && Array.isArray(v.entries)) always = v.entries.filter(isKey);
        /* 同一条不能既常驻又触发，常驻优先 */
        const aSet = new Set(always);
        filter = filter.filter((x) => !aSet.has(x));
        /* 实时勾选：{ 书名: 'always'|'filter' }。开着这本书时，重读条目后
           自动把新出现的条目补进勾选，插件往书里加条目也能跟上。 */
        const live = {};
        if (v.live && typeof v.live === 'object' && !Array.isArray(v.live)) {
            for (const lb of Object.keys(v.live)) {
                const m = v.live[lb];
                if (m === 'always' || m === 'filter') live[lb] = m;
            }
        }
        out.sendSel[k] = { books, focus, always, filter, live };
    }
    /* 同人资料库 / 按世界书生成：两套结构一样的用户层（内置本体是插件里的静态文件） */
    const normLib = (v, withVer) => {
        const o = (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
        const strs = (x) => (Array.isArray(x) ? x.filter((y) => typeof y === 'string' && y) : []);
        const rec = {
            edits: (o.edits && typeof o.edits === 'object' && !Array.isArray(o.edits)) ? Object.assign({}, o.edits) : {},
            added: (Array.isArray(o.added) ? o.added : []).filter((x) => x && typeof x === 'object').map((x) => Object.assign({}, x)),
            deleted: strs(o.deleted),
            sel: strs(o.sel),
            req: typeof o.req === 'string' ? o.req : '',
            q: typeof o.q === 'string' ? o.q : '',
            page: Math.max(1, parseInt(o.page, 10) || 1),
            ...(withVer ? atlasState(o) : {}),
            ipName: (o.ipName && typeof o.ipName === 'object' && !Array.isArray(o.ipName)) ? Object.assign({}, o.ipName) : {},
            wiped: o.wiped === true
        };
        if (withVer) rec.v = typeof o.v === 'string' ? o.v : '';
        return rec;
    };
    out.ranobe = normLib(out.ranobe, true);
    out.wbLib = normLib(out.wbLib, false);
    /* 内置库来源只认这两个值；老版本没这个字段，一律回落到插件自带 */
    /* 来源：'remote' = 从远程资料库下载（默认），'custom' = 用户自己导入的那份。
   老版本存的是 'zip'（插件自带的压缩包，已删），进来一律当 remote。 */
    if (out.ranobeBuiltinSrc !== 'custom') out.ranobeBuiltinSrc = 'remote';
    if (!out.presetsRanobe || typeof out.presetsRanobe !== 'object' || Array.isArray(out.presetsRanobe)) out.presetsRanobe = {};
    for (const k of ['ranobePresetName', 'seedRanobePreset', 'seedRanobePresetVer', 'llmProfileRanobe']) {
        if (typeof out[k] !== 'string') out[k] = '';
    }
    for (const k of ['ranobePresetEnabled', 'ranobePresetMergeSystem']) {
        if (typeof out[k] !== 'boolean') out[k] = false;
    }
    /* v2.9.30：档案字段「ip」改名「同人标签」。
       旧档案里的 ip 值搬过去（「同人标签」已经有值就不覆盖），旧键删掉；
       自建模板字段里的 'ip' 也一起换名，否则那份模板的字段永远填不上。只做一次。 */
    if (!out.ipTagMigrated) {
        for (const key of Object.keys(out.records || {})) {
            const bag = out.records[key] && out.records[key].entries;
            if (!bag || typeof bag !== 'object') continue;
            for (const nm of Object.keys(bag)) {
                const rec = bag[nm];
                if (!rec || typeof rec !== 'object' || rec.ip === undefined) continue;
                if (!String(rec['同人标签'] == null ? '' : rec['同人标签']).trim()) rec['同人标签'] = rec.ip;
                delete rec.ip;
            }
        }
        for (const t of Object.keys(out.dnaTemplates || {})) {
            const tpl = out.dnaTemplates[t];
            if (!tpl || !Array.isArray(tpl.fields)) continue;
            const renamed = tpl.fields.map((f) => (f === 'ip' ? '同人标签' : f));
            tpl.fields = renamed.filter((f, i) => renamed.indexOf(f) === i);
        }
        out.ipTagMigrated = true;
    }
    migrateEquipmentSettings(out);
    return out;
}

function saveSettings(silent) {
    extension_settings[MODULE] = S;
    saveSettingsDebounced();
    if (!silent) toast('设置已保存');
}

/* ------------------------------ 小工具 ------------------------------ */
function esc(s) {
    return String(s === undefined || s === null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/* 上一条自己弹的提示：连续操作时先把它撤掉，免得叠成一摞 */
let dnaToastLast = null;
let dnaToastMsg = '';
let dnaToastAt = 0;

function toast(msg, type) {
    try {
        const t = globalThis.toastr;
        if (t) {
            /* 报错单独走：错误提示宁可多留一会儿，不参与下面那套替换 */
            if (type === 'error') { t.error(msg, '档案库', { timeOut: 3200 }); return; }
            const now = Date.now();
            /* 有些控件 change 和 input 会一起触发（同人库的分类下拉就是），
               同一条文案 500ms 内只弹一次，不然一次选择弹两个 */
            if (msg === dnaToastMsg && now - dnaToastAt < 500) return;
            dnaToastMsg = msg;
            dnaToastAt = now;
            /* 换了一条新内容：把上一条撤掉，只留最新的那一个 */
            try {
                if (dnaToastLast && typeof dnaToastLast.remove === 'function') dnaToastLast.remove();
            } catch (e) { /* 已经自己超时消失了 */ }
            dnaToastLast = t.success(msg, '档案库', { timeOut: 3200, preventDuplicates: true });
            return;
        }
    } catch (e) { /* ignore */ }
    console.log('[DNA]', msg);
}

function log(msg, level) {
    const line = '[' + new Date().toLocaleTimeString() + '] ' + msg;
    LOG.push(line);
    if (LOG.length > 300) LOG.splice(0, LOG.length - 300);
    if (level === 'error') console.error('[DNA]', msg); else console.log('[DNA]', msg);
    renderLog();
}

function renderLog() {
    const box = document.querySelector('#dna-tab [data-dna="log"]');
    if (!box) return;
    box.innerHTML = LOG.slice(-160).map((l) => '<div class="dna-log-line">' + esc(l) + '</div>').join('');
    box.scrollTop = box.scrollHeight;
}

function numOr(v, dflt) {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : dflt;
}

function clampInt(v, min, max, dflt) {
    let n = parseInt(v, 10);
    if (!Number.isFinite(n)) n = dflt;
    return Math.min(max, Math.max(min, n));
}

function fmtTime(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    const p = (n) => String(n).padStart(2, '0');
    return (d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}

/* ------------------------------ 角色卡上下文 ------------------------------ */
function currentCard() {
    const ctx = getContext();
    const ch = (ctx.characters || [])[ctx.characterId];
    if (ch) return ch;
    if (ctx.groupId) {
        const g = (ctx.groups || []).find((x) => x.id === ctx.groupId);
        if (g) return { name: g.name, isGroup: true, avatar: 'group:' + g.id };
    }
    return null;
}

/* 当前聊天存档的标识：同一张角色卡开几个存档，就是几份独立的档案库。
   优先用酒馆给的 chatId（存档文件名），老版本没有就问角色对象上的 chat，
   再拿不到就退回「按角色卡分库」的老行为，绝不因此让档案库消失。 */
function chatStoreId() {
    try {
        const ctx = getContext() || {};
        if (typeof ctx.chatId === 'string' && ctx.chatId) return ctx.chatId;
        if (typeof ctx.getCurrentChatId === 'function') {
            const v = ctx.getCurrentChatId();
            if (v) return String(v);
        }
        if (ctx.groupId) {
            const g = (ctx.groups || []).find((x) => x.id === ctx.groupId);
            if (g && g.chat_id) return String(g.chat_id);
        }
        const ch = (ctx.characters || [])[ctx.characterId];
        if (ch && typeof ch.chat === 'string' && ch.chat) return ch.chat;
        if (ctx.chat_metadata && ctx.chat_metadata.chat_id) return String(ctx.chat_metadata.chat_id);
    } catch (e) { /* 取不到就按角色卡分库 */ }
    return '';
}

const FOLLOW_MODES = ['global', 'card', 'chat'];
const FOLLOW_MODE_LABEL = {
    global: '全局共用一份',
    card: '跟随角色卡（同一张角色卡的存档共用一份）',
    chat: '跟随角色卡存档（每个存档各一份）'
};

/* 分库方式：老数据只有一个布尔 followChar，loadSettings 里已经迁移成 followMode */
function followMode() {
    const v = S && S.followMode;
    return FOLLOW_MODES.indexOf(v) >= 0 ? v : 'chat';
}

/* 存档名的尾巴：chatId 一般是「角色名 - 2024-1-1 @12h 30m」，显示时间那半截就够了 */
function shortChatName(id) {
    const t = String(id || '');
    const k = t.lastIndexOf(' - ');
    const tail = (k >= 0 ? t.slice(k + 3) : t).trim();
    return tail.length > 24 ? (tail.slice(0, 24) + '…') : tail;
}

/* 角色卡这一层（不含存档）的键 */
function cardBaseKey() {
    if (followMode() === 'global') return SHARED;
    const ctx = getContext();
    if (ctx.groupId) {
        const g = (ctx.groups || []).find((x) => x.id === ctx.groupId);
        return 'group:' + (g ? g.name : ctx.groupId);
    }
    const ch = (ctx.characters || [])[ctx.characterId];
    if (ch && ch.avatar) return ch.avatar;
    if (ch && ch.name) return 'char:' + ch.name;
    return NO_CARD;
}

/* 档案库的键 = 角色卡 + 当前存档；同一个存档反复进出始终是同一份库 */
function cardKey() {
    const base = cardBaseKey();
    if (followMode() !== 'chat' || base === SHARED) return base;
    const chat = chatStoreId();
    return chat ? (base + '::' + chat) : base;
}

function cardLabel() {
    if (followMode() === 'global') return '共用档案库';
    const ctx = getContext();
    let name;
    if (ctx.groupId) {
        const g = (ctx.groups || []).find((x) => x.id === ctx.groupId);
        name = '群聊：' + (g ? g.name : '未命名');
    } else {
        const ch = (ctx.characters || [])[ctx.characterId];
        name = (ch && ch.name) ? ch.name : '未选择角色卡';
    }
    if (followMode() === 'card') return name;
    const chat = chatStoreId();
    const tail = chat ? shortChatName(chat) : '';
    return tail ? (name + ' · ' + tail) : name;
}

/* 老版本按角色卡共用一个库。改成按存档分库后，第一次进某个存档时把老库复制过来；
   老库本身原样留着，并打上 _claimed 标记——同一个老库只认领一次，其它存档拿到的是空库。 */
function adoptLegacyLibrary(k) {
    if (followMode() === 'global') return null;
    const key = String(k || '');
    const cut = key.indexOf('::');
    if (cut <= 0) return null;
    const base = key.slice(0, cut);
    const old = S.records[base];
    if (!old || !old.entries || typeof old.entries !== 'object') return null;
    if (old._claimed) return null;
    if (!Object.keys(old.entries).length) return null;
    const copy = JSON.parse(JSON.stringify(old));
    copy.card = cardLabel();
    copy.updated = Date.now();
    copy._fromLegacy = true;
    old._claimed = true;
    return copy;
}

/* 角色卡自身的设定，作为人物底子交给模型（不读世界书） */
function cardOrigins() {
    const ch = currentCard();
    if (!ch || ch.isGroup) return [];
    const parts = [];
    if (ch.description) parts.push('【角色设定】\n' + ch.description);
    if (ch.personality) parts.push('【性格】\n' + ch.personality);
    if (ch.scenario) parts.push('【场景】\n' + ch.scenario);
    if (!parts.length) return [];
    let content = parts.join('\n\n');
    if (content.length > 6000) content = content.slice(0, 6000) + '\n……（已截断）';
    return [{ name: ch.name || '当前角色', content }];
}

/* ------------------------------ 内置存储 ------------------------------ */
function bucket(key, create) {
    const k = key || cardKey();
    let b = S.records[k];
    if (!b) {
        const legacy = adoptLegacyLibrary(k);
        if (legacy) {
            S.records[k] = legacy;
            b = legacy;
            log('老档案库已复制给当前存档：' + cardLabel() + '（老库原样保留）');
            saveSettings(true);
        }
    }
    if (!b && create) {
        b = { card: cardLabel(), entries: {}, updated: 0 };
        S.records[k] = b;
    }
    if (!b) return null;
    if (!b.entries || typeof b.entries !== 'object') b.entries = {};
    return b;
}

/* 自愈：把旧版本剥掉标记的全局角色认回来。
   v3.7.8 之前 saveRecord / restoreHistory 重建档案时没回填 _global，共用库里可能留下一批
   「躺在 SHARED 桶、却没有全局标记」的档案：它们在全局栏位里看不见（globalEntries 过滤掉了），
   又占着名字让「设为全局」被挡，还照样被 libOfName 当成共用库记录去改去删。
   非「全局共用一份」模式下，共用库只用来放全局角色，所以库里缺标记的一律是被剥掉的，补回来即可。
   「全局共用一份」模式下当前库就是共用库，里面本来就有普通档案，不能盲补，直接跳过。
   幂等，一个会话只跑一次。 */
let orphanGlobalAdopted = false;
function adoptOrphanGlobals() {
    if (orphanGlobalAdopted) return 0;
    orphanGlobalAdopted = true;
    if (followMode() === 'global') return 0;
    const g = S.records[SHARED];
    if (!g || !g.entries || typeof g.entries !== 'object') return 0;
    let fixed = 0;
    for (const k in g.entries) {
        const rec = g.entries[k];
        if (rec && typeof rec === 'object' && !rec._global) { rec._global = true; fixed++; }
    }
    if (fixed) {
        g.updated = Date.now();
        saveSettings(true);
        log('已认回 ' + fixed + ' 条被旧版本弄丢全局标记的档案，它们重新回到全局栏位（不用重新设为全局）');
    }
    return fixed;
}

/* 全局角色：存在共用库里并带 _global 标记，任何库读的时候都会合并进来 */
function globalEntries() {
    const g = S.records[SHARED] && S.records[SHARED].entries;
    if (!g) return {};
    const out = {};
    for (const k in g) if (g[k] && g[k]._global) out[k] = g[k];
    return out;
}

function isGlobalName(name) {
    return !!(name && globalEntries()[name]);
}

/* 这个名字的档案实际躺在哪个库里：当前库优先，其次是共用库里的全局角色。
   返回的是真库对象，改它才改得动；currentEntries() 是合并出来的视图，只适合读。 */
function libOfName(name) {
    const local = bucket(cardKey(), false);
    if (local && local.entries && local.entries[name]) return local;
    const g = S.records[SHARED];
    if (g && g.entries && g.entries[name]) return g;
    return local || g || null;
}

/* 设为全局 / 取消全局：档案本体搬进或搬出共用库，不复制两份，免得各说各话 */
function setGlobalRecord(name, on, force) {
    if (!name) return false;
    const curKey = cardKey();
    const cur = bucket(curKey, true);
    if (!cur) { toast('找不到当前档案库：先选中一张角色卡，或先建一条档案再试', 'error'); return false; }
    if (on) {
        const rec = cur.entries[name] || (S.records[SHARED] && S.records[SHARED].entries && S.records[SHARED].entries[name]);
        if (!rec) { toast('找不到「' + name + '」这条档案，可能刚被删掉了', 'error'); return false; }
        if (rec._global) { toast('「' + name + '」已经是全局角色了', 'info'); return false; }
        if (curKey === SHARED) {
            rec._global = true;
        } else {
            const g = bucket(SHARED, true);
            /* 只有「确实还带着全局标记」的同名才挡。旧版本在共用库里留下过丢了 _global 的
               影子档案，拿它挡路就会出现「全局栏位明明是空的，却提示已在全局」。 */
            if (g.entries[name] && g.entries[name] !== rec && g.entries[name]._global) {
                /* 同名一律不上传，避免两边打架。要传就把其中一个改名，或先取消那条的全局。 */
                toast('全局库里已经有同名角色「' + name + '」了，不能重复设为全局', 'error');
                log('未上传：全局库里已有同名角色「' + name + '」', 'error');
                return false;
            }
            rec._global = true;
            g.entries[name] = rec;
            delete cur.entries[name];
            g.card = '全局角色库';
            g.updated = Date.now();
            cur.updated = Date.now();
        }
        saveSettings(true);
        log('已把「' + name + '」设为全局角色：任何角色卡、任何存档都能看到');
        toast('「' + name + '」已设为全局角色');
    } else {
        const g = S.records[SHARED];
        const rec = (g && g.entries && g.entries[name]) || cur.entries[name];
        if (!rec || !rec._global) return false;
        if (curKey === SHARED) {
            delete rec._global;
        } else {
            delete rec._global;
            if (g && g.entries[name]) delete g.entries[name];
            cur.entries[name] = rec;
            if (g) g.updated = Date.now();
            cur.updated = Date.now();
        }
        saveSettings(true);
        log('已取消「' + name + '」的全局角色，档案放回当前库');
        toast('「' + name + '」不再全局，已放回当前档案库');
    }
    renderList();
    return true;
}

function toggleGlobalRecord(name) {
    /* 判断「这条是不是全局角色」看记录自己的 _global 标记，
       不能看"名字在不在全局库里"—— 副本同名但身份不同。
       同名冲突（本卡已有 + 全局已有同名）直接由 setGlobalRecord 挡掉，只给提示，绝不覆盖。 */
    const rec = currentEntries()[name];
    if (rec && rec._global) return setGlobalRecord(name, false);
    return setGlobalRecord(name, true);
}

function currentEntries() {
    const b = bucket(cardKey(), false);
    const local = (b && b.entries) || {};
    /* 本角色卡关掉了「全局角色」栏位 → 这些档案不显示、也不参与发送 */
    if (!globalBoxOn()) return local;
    const gl = globalEntries();
    if (!Object.keys(gl).length) return local;
    /* 浅合并：值还是原来那些对象引用，所以直接改 rec._locked 这类字段照样落到真身上；
       增删键（改名 / 删除）必须走 libOfName，别在这个视图上做。 */
    const out = {};
    for (const k in gl) out[k] = gl[k];
    for (const k in local) out[k] = local[k];
    return out;
}

function countAll() {
    let n = 0;
    for (const k in S.records) {
        const e = S.records[k] && S.records[k].entries;
        if (e) n += Object.keys(e).length;
    }
    return n;
}

/* -------------------- 多形态兜底：一条档案里写了好几种外形 -------------------- */
/* AI 经常图省事，把「平时黑发洋装，变身后粉发战斗服」塞进同一条档案的同一字段里。
   这样档案库里就只有一条，出图时两种外形会打架。这里把它拆成多条。
   只在「明确写了两种外形」时才拆，判断不出就原样保留，不瞎猜。 */

/* 字段里出现这些词，说明这条档案在描述多个形态 */
const FORM_HINT_RE = /(变身后|变身时|战斗形态|常态|日常形态|另一种形态|化身|觉醒后|觉醒形态|黑化|暴走|第二形态|第三形态|人形态|兽形态|原形|伪装时|平时|日常| ordinarily|alternate form)/;

/* 从一段文字里按「；」/「。」/换行 切成小句 */
function splitClauses(v) {
    return String(v || '').split(/[；;\n]+/).map((x) => x.trim()).filter(Boolean);
}

/* 从一条档案里拆出多个形态。
   返回 null 表示「不是多形态，原样处理」；返回数组表示拆成多条。 */
function splitFormsFromRecord(profile) {
    const name = String(profile['姓名'] || '').trim();
    if (!name) return null;
    const fi = formInfo(name);
    /* 姓名里已经有形态名 → 本来就是分开的，不用拆 */
    if (fi.form) return null;

    /* 找「写了两种外形」的字段：同一字段被「；」分开，且两段都像外貌/服装描述 */
    const LOOK_KEYS = ['外貌特征', '当前衣着/装扮'];
    const found = [];
    for (const k of LOOK_KEYS) {
        const v = String(profile[k] || '');
        if (!v) continue;
        const clauses = splitClauses(v);
        if (clauses.length < 2) continue;
        /* 至少有 2 段各自像独立的外形描述 */
        const looks = clauses.filter((c) => wbHasLook(c).any);
        if (looks.length < 2) continue;
        found.push({ key: k, clauses });
    }
    if (!found.length) return null;

    /* 还要有「形态」的明确信号，否则可能只是罗列多件衣服 */
    const wholeText = Object.keys(profile).map((k) => String(profile[k] || '')).join(' ');
    const hasHint = FORM_HINT_RE.test(wholeText);
    if (!hasHint) return null;

    /* 拆：把每个字段的第 i 段归到第 i 个形态。
       段数不一致时，多出来的段并到最后一个形态，避免丢信息。 */
    const maxN = Math.max(...found.map((f) => f.clauses.length));
    if (maxN < 2 || maxN > 4) return null;   /* 超过 4 个形态明显是误判，不动 */

    const out = [];
    for (let i = 0; i < maxN; i++) {
        const p = { '姓名': '' };
        for (const k of Object.keys(profile)) {
            if (k === '姓名' || k === '本名') continue;
            p[k] = profile[k];
        }
        /* 被拆的字段取第 i 段 */
        for (const f of found) {
            const seg = f.clauses[Math.min(i, f.clauses.length - 1)];
            p[f.key] = seg;
        }
        out.push(p);
    }
    /* 把猜到的形态名一起带出去，saveProfile 起名时用 */
    out._names = out.map((p) => {
        for (const f of found) { const g = guessFormName(p[f.key]); if (g) return g; }
        return '';
    });
    return out;
}

/* 从一段外形描述里猜形态名：能猜到就用它，猜不到返回空串。
   例：「变身后粉发」→ 变身；「兽形态银白毛发」→ 兽化；「觉醒后金发竖瞳」→ 觉醒 */
const FORM_NAME_HINTS = [
    [/变身后|变身时/, '变身'],
    [/觉醒后|觉醒形态/, '觉醒'],
    [/兽形态|兽化|化身成兽/, '兽化'],
    [/人形态|人类形态/, '人形'],
    [/战斗形态|战斗服|战斗时/, '战斗'],
    [/黑化|暴走/, '黑化'],
    [/第二形态/, '第二形态'],
    [/第三形态/, '第三形态'],
    [/伪装/, '伪装'],
    [/日常形态|常态|平时|日常/, '日常']
];

function guessFormName(text) {
    const t = String(text || '');
    if (!t) return '';
    for (const pair of FORM_NAME_HINTS) { if (pair[0].test(t)) return pair[1]; }
    return '';
}

/* 写入一个角色：自动处理「一条档案里写了好几种外形」的情况。
   返回 { results: [{name, r}], created, updated, skipped, locked, failed, split } */
/* 把档案名规范成标准形态格式：
   爱丽丝（魔法少女形态）→ 爱丽丝·魔法少女[当前]
   爱丽丝·魔法少女 → 爱丽丝·魔法少女[当前]
   爱丽丝 → 爱丽丝（不动）
   已经有 [当前]/[非当前] 标记的原样保留。 */
function normalizeFormName(name, tagIfMissing) {
    const fi = formInfo(name);
    if (!fi.form) return String(name || '').trim();
    /* 已有标记就不动 */
    if (fi.tag) return String(name || '').trim();
    /* 没标记时：同批里已经有 [当前] 了，这条就当 [非当前]，避免两条抢同一个位置 */
    return fi.base + '·' + fi.form + '[' + (tagIfMissing || '当前') + ']';
}

function saveProfile(profile, floor) {
    const parts = splitFormsFromRecord(profile);
    const list = parts && parts.length > 1 ? parts : [profile];
    const out = { results: [], created: 0, updated: 0, skipped: 0, locked: 0, failed: 0, split: list.length > 1 };
    /* 同一角色的 [当前] 只能有一个。
       注意 saveProfile 是逐条调用的，同批信息拿不到，所以直接查档案库：
       这个本名已经有一条 [当前] 了，新的形态就只能当 [非当前]。 */
    const batchBase = formInfo(String(profile['姓名'] || '')).base;
    let curTaken = (formGroups().get(batchBase) || []).some((x) => x.info.isCurrent);
    for (let i = 0; i < list.length; i++) {
        const p = list[i];
        /* 拆出来的多条要给名字：优先用能看懂的形态名，猜不到才退回「原形/N」 */
        if (out.split) {
            const base = String(profile['姓名'] || '').trim();
            let fname = (parts && parts._names && parts._names[i]) || '';
            if (!fname) fname = (i === 0 ? '原形' : '形态' + (i + 1));
            p['姓名'] = base + '·' + fname + (i === 0 ? '[当前]' : '[非当前]');
            p['本名'] = i === 0 ? base : '';
        }
        /* 姓名规范成标准形态格式，档案库里看起来才整齐 */
        const fixed = normalizeFormName(p['姓名'], curTaken ? '非当前' : '当前');
        if (fixed && fixed !== String(p['姓名'] || '').trim()) {
            p['姓名'] = fixed;
            const nf = formInfo(fixed);
            if (nf.form && nf.isCurrent) {
                curTaken = true;
                if (!String(p['本名'] || '').trim()) p['本名'] = nf.base;
            }
        }
        const nm = String(p['姓名'] || '').trim();
        const r = saveRecord(p, floor);
        out.results.push({ name: nm, r });
        if (r === 'created') out.created++;
        else if (r === 'updated') out.updated++;
        else if (r === 'locked') out.locked++;
        else if (r === 'failed') out.failed++;
        else out.skipped++;
    }
    return out;
}

/* ------------------------------ 更新留档（角色 DNA 历史存档） ------------------------------ */
/* 一个角色每被更新一次（自动记录 / 手动生成 / 同人库生成，三条路都汇到 saveRecord），
   就把「更新前的那一版」压进这条档案自己的 _hist 里，只留最近 3 份，随时能回档。
   存在档案身上（而不是另开一张表），改名 / 复制档案 / 导出导入都跟着走。 */
const HIST_MAX = 3;

/* 拍一份快照：把 _hist 自己剔除，不然会越存越深（历史里的历史里的历史） */
function snapshotRecord(rec) {
    const c = {};
    for (const k of Object.keys(rec || {})) {
        if (k === '_hist') continue;
        c[k] = rec[k];
    }
    return c;
}

/* 两版档案按当前模板的字段比一遍：一个字都没变就当没更新，不留档。
   （AI 有时候会把同一份内容重复写一遍，不拦的话 3 份历史几下就被空写冲光了） */
function recordSame(oldRec, newRec) {
    for (const k of tplFields()) {
        if (k === '姓名') continue;
        const a = String(oldRec[k] == null ? '' : oldRec[k]);
        const b = String(newRec[k] == null ? '' : newRec[k]);
        if (a !== b) return false;
    }
    return true;
}

function recordHistory(name) {
    const rec = currentEntries()[name];
    return (rec && Array.isArray(rec._hist)) ? rec._hist : [];
}

/* 回档：把这一版原样写回档案。当前这一版也会被压进历史，所以点错了还能再回回来。 */
function restoreHistory(name, idx) {
    const b = libOfName(name) || bucket(cardKey(), true);
    if (!b) return false;
    const rec = b.entries[name];
    if (!rec || rec._locked) return false;
    const hist = Array.isArray(rec._hist) ? rec._hist : [];
    const snap = hist[idx];
    if (!snap) return false;
    const out = { '姓名': name };
    for (const k of Object.keys(snap)) {
        /* 锁 / 强制发送是「现在的状态」，不跟着旧版本一起退回去 */
        if (['姓名','本名','_hist','_locked','_forceSend','_global'].includes(k)) continue;
        if (!fieldLocked(name,k)) out[k] = snap[k];
    }
    const identity = formInfo(name);
    out['本名'] = identity.isCurrent ? identity.base : identity.isForm ? '' : (rec['本名'] ?? identity.base);
    for (const k of Object.keys(rec)) {
        if (!k.startsWith('_') && k !== '姓名' && fieldLocked(name,k)) out[k] = rec[k];
    }
    if (rec._locked) out._locked = true;
    if (rec._forceSend) out._forceSend = true;
    /* 回档退回的是「内容」，身份不能跟着退：这条现在是全局角色，
       历史那一版成为全局之前的快照里没有 _global，不显式补就会把标记弄丢。 */
    if (rec._global) out._global = true;
    out._updated = snap._updated || Date.now();
    out._floor = snap._floor || '';
    out._hist = [snapshotRecord(rec)].concat(hist.filter((x, i) => i !== idx)).slice(0, HIST_MAX);
    b.entries[name] = out;
    b.card = (b === bucket(cardKey(), false)) ? cardLabel() : '全局角色库';
    b.updated = Date.now();
    saveSettings(true);
    atlasChanged('restore', name);
    return true;
}

/* 写入 / 更新一个角色 */
function saveRecord(profile, floor) {
    let name = String(profile['姓名'] || '').trim();
    if (!name) return 'skipped';
    const curLib = bucket(cardKey(), true);
    /* 这条已经是全局角色：更新也要更新那一份，不然当前库会另外长出一条影子档案 */
    const visible = currentEntries();
    const fi = formInfo(name);
    /* 形态档案：同一角色同一形态只留一条。标记变了（[当前] ↔ [非当前]）也算同一条，
       以这次的新内容为准，旧名字那条退场，避免同一个形态在库里出现两份。
       v2.9.29：AI 换一种写法（「A」/「A [当前]」/「A（当前）」/「A·原形[当前]」）也是同一个人的同一个形态，
       不能当成新角色再建一条——以前只认「本名·形态名」精确相等，所以库里会冒出两个 A。 */
    const nameKey = (n) => {
        const o = formInfo(n);
        return o.base.replace(/\s+/g, '') + '·' + String(o.form || '').replace(/\s+/g, '');
    };
    const myKey = nameKey(name);
    const names = Object.keys(visible);
    // 同一形态即使换了标记，也不能由生成结果解除永久封印。
    if (names.some(k => nameKey(k) === myKey && formInfo(k).isSealed)) return 'locked';
    let sameName = '';
    if (!Object.hasOwn(visible,name)) {
        sameName = names.find(k => nameKey(k) === myKey) || '';
        if (!sameName && !fi.form) {
            sameName = names.find(k => {
                const o = formInfo(k);
                return o.base === fi.base && (o.form === '原形' || o.form === '本体');
            }) || '';
        }
        if (sameName && !fi.form) name = sameName;
    }
    const previousKey = sameName || name;
    const b = Object.hasOwn(visible,previousKey) ? libOfName(previousKey) : curLib;
    const old = b.entries[previousKey];
    if (old && (old._locked || formInfo(previousKey).isSealed)) return 'locked';
    if (previousKey !== name && (fieldLocked(previousKey,'姓名') || fieldLocked(previousKey,'本名'))) return 'locked';
    if (fi.isCurrent) {
        for (const k of names) {
            const other = formInfo(k);
            if (k === previousKey || !other.isCurrent || other.base !== fi.base) continue;
            if (visible[k]._locked || fieldLocked(k,'姓名') || fieldLocked(k,'本名')) return 'locked';
            if (visible[retagName(k,'非当前')]) return 'skipped';
        }
    }
    if (old && !S.updateExisting) return 'skipped';
    /* 保留旧模板/自定义模板留下的字段，避免换模板后下一次 AI 更新静默删数据。 */
    const currentFields = new Set(tplFields());
    const rec = { '姓名': name };
    if (old) {
        for (const k of Object.keys(old)) {
            if (k === '姓名' || k[0] === '_' || currentFields.has(k)) continue;
            rec[k] = old[k];
        }
    }
    for (const k of tplFields()) {
        if (k === '姓名') continue;
        rec[k] = profile[k] || '';
        if (k === '武器装备DNA' && old && !Object.hasOwn(profile,k)) rec[k] = old[k] || '';
        /* 别称只增不减：老档案里记下的小名，AI 这轮没提到也不能丢 */
        if (old && k === ALIAS_FIELD) rec[k] = aliasMerge(old[k], rec[k]);
        /* 同人标签同理，而且是外部数据：AI 这轮没给（空值或「无」这类占位写法）
           就保留老值，绝不清空。要给就给新的；想清空请手动编辑
           （手改会直接写入，不走这条合并逻辑）。 */
        if (old && k === RANOBE_TAG_FIELD) {
            const tagNow = String(rec[k] || '').trim();
            if (!tagNow || RANOBE_TAG_PLACEHOLDER.test(tagNow)) {
                rec[k] = String(old[k] == null ? '' : old[k]);
            }
        }
        /* 这个字段被锁住 → 一律照抄老值。老值是空的就保持空：
           以前要求"老值非空"才锁，结果是空字段锁了照样能被 AI 填进去 */
        if (old && fieldLocked(previousKey, k)) rec[k] = String(old[k] == null ? '' : old[k]);
    }
    const savedForm = formInfo(name);
    if (savedForm.tag && !fieldLocked(previousKey,'本名')) rec['本名'] = savedForm.isCurrent ? savedForm.base : '';
    /* 强制发送是用户自己勾的，AI 更新档案时不能丢 */
    if (old && old._forceSend) rec._forceSend = true;
    /* 全局标记同样是用户定的身份，AI 更新时更不能丢。上面那个「保留旧字段」的循环把
       _ 开头的键全跳过了，这里不补，重建出来的 rec 就是个没有 _global 的新对象，
       而它会被原地写回共用库（b.entries[name] = rec）——
       于是这条档案立刻从全局栏位消失（globalEntries 只认带标记的），
       可它确实还躺在共用库里占着名字，「设为全局」又被同名检查挡下。
       这就是「全局明明是空的、这点地球却说已经在全局」那个影子档案的来历。 */
    if (old && old._global) rec._global = true;
    rec._updated = Date.now();
    rec._floor = floor || '';
    /* 留档：这次真有改动才把「上一版」压进历史；内容一模一样就不留（免得空写把 3 份冲掉） */
    const prevHist = (old && Array.isArray(old._hist))
        ? old._hist.filter((x) => x && typeof x === 'object')
        : [];
    if (old && !recordSame(old, rec)) rec._hist = [snapshotRecord(old)].concat(prevHist).slice(0, HIST_MAX);
    else if (prevHist.length) rec._hist = prevHist.slice(0, HIST_MAX);
    if (sameName && sameName !== name && b.entries[sameName]) {
        if (selected === sameName) selected = name;
        moveFieldLocks(sameName, name);
        delete b.entries[sameName];
    }
    b.entries[name] = rec;
    b.card = (b === curLib) ? cardLabel() : '全局角色库';
    b.updated = Date.now();
    /* 新的这条是 [当前] → 同组其它 [当前] 自动让位 */
    if (fi.isForm && fi.isCurrent) enforceOneCurrent(fi.base, name);
    atlasChanged('record', name);
    return old ? 'updated' : 'created';
}

/* 点「回档」：确认后把档案写回那一版（当前这版进历史，等于可撤销） */
function onHistRestore(name, idx) {
    const hist = recordHistory(name);
    const snap = hist[idx];
    if (!snap) { toast('这份存档已经不在了', 'error'); return false; }
    if (isLocked(name)) { toast('「' + name + '」已锁定，先点小锁解锁再回档', 'error'); return false; }
    const when = fmtTime(snap._updated) || '（没有时间）';
    if (!confirm('把「' + name + '」回档到 ' + when + ' 那一版？\n\n当前这一版会留在历史里（点错了还能再回回来），历史最多存 ' + HIST_MAX + ' 份。')) return false;
    if (!restoreHistory(name, idx)) { toast('回档失败，这份存档可能已经不在了', 'error'); return false; }
    selected = name;
    viewingHist = '';
    renderList();
    toast('已回档「' + name + '」到 ' + when + ' 那一版');
    log('回档：' + name + ' → 存档 ' + (idx + 1) + '（' + when + '）');
    return true;
}

/* ------------------------------ 档案锁 ------------------------------ */
/* 锁住 = AI 不许改这条档案：自动记录和手动生成都会跳过它，正文里的增量更新也不会动它。
   只约束 AI；你自己在详情里编辑之前会先让你解锁（点小锁即可）。 */
function isLocked(name) {
    const rec = currentEntries()[name];
    return !!(rec && rec._locked);
}

function setLock(name, on) {
    const rec = currentEntries()[name];
    if (!rec) return false;
    if (on) rec._locked = true; else delete rec._locked;
    saveSettings(true);
    return true;
}

/* 强制发送：勾上以后，每次发送数据都会把这条档案一起带上，
   不看正文里有没有提到它（原来的规则是只发「这一轮出场的角色」）。 */
function isForceSend(name) {
    const rec = currentEntries()[name];
    return !!(rec && rec._forceSend);
}

function setForceSend(name, on) {
    const rec = currentEntries()[name];
    if (!rec) return false;
    if (on) rec._forceSend = true; else delete rec._forceSend;
    saveSettings(true);
    return true;
}

function toggleForceSend(name) {
    if (!name) return false;
    const next = !isForceSend(name);
    if (!setForceSend(name, next)) return false;
    log(next ? ('已开启「' + name + '」的强制发送：以后每次发送都会带上它')
        : ('已关闭「' + name + '」的强制发送'));
    toast(next ? ('「' + name + '」以后每次发送都会带上') : ('「' + name + '」不再强制发送'));
    renderList();
    return true;
}

function toggleLock(name) {
    if (!name) return false;
    const next = !isLocked(name);
    if (!setLock(name, next)) return false;
    log(next ? ('已锁定「' + name + '」，AI 不会再改它') : ('已解锁「' + name + '」，AI 可以继续更新'));
    toast(next ? ('已锁定「' + name + '」') : ('已解锁「' + name + '」'));
    renderList();
    return true;
}

function setAllLocks(on) {
    const entries = currentEntries();
    const names = Object.keys(entries);
    if (!names.length) { toast('本库还是空的'); return; }
    let n = 0;
    for (const nm of names) {
        const rec = entries[nm];
        if (!rec) continue;
        if (on) { if (!rec._locked) { rec._locked = true; n++; } }
        else if (rec._locked) { delete rec._locked; n++; }
    }
    saveSettings(true);
    log((on ? '全部锁定 ' : '全部解锁 ') + n + ' 份档案');
    toast((on ? '已锁定 ' : '已解锁 ') + n + ' 份');
    renderList();
}

function lockedCount() {
    const entries = currentEntries();
    let n = 0;
    for (const k in entries) if (entries[k] && entries[k]._locked) n++;
    return n;
}

/* ------------------------------ 字段锁 ------------------------------ */
/* 锁住某个字段 = 这个字段 AI 不改写（saveProfile 会保留原值），你也点不开编辑框。
   按字段名保存，不跟人物走：模板里多加一个字段，它照样有自己的小锁。 */
/* 字段锁：按「角色 + 字段」两把一起做键。
   以前只按字段名记，锁住一个人的「外貌特征」，别的角色的同一个字段也一起锁上，
   看着就像 "锁一个全锁了"。现在各锁各的。
   旧版存下来的裸字段名会在 migrateFieldLocks() 里一次性展开成当前库里每个角色各一条。 */
const FIELD_LOCK_SEP = '\u0001';

function fieldLockKey(name, k) {
    return String(name == null ? '' : name) + FIELD_LOCK_SEP + String(k == null ? '' : k);
}

function fieldLocked(name, k) {
    const F = S.fieldLocks;
    if (!F || typeof F !== 'object') return false;
    return !!F[fieldLockKey(name, k)];
}

function moveFieldLocks(oldName, newName) {
    if (oldName === newName || !S.fieldLocks || typeof S.fieldLocks !== 'object') return;
    const from = String(oldName) + FIELD_LOCK_SEP;
    const to = String(newName) + FIELD_LOCK_SEP;
    for (const key of Object.keys(S.fieldLocks)) {
        if (!S.fieldLocks[key] || key.indexOf(from) !== 0) continue;
        const target = to + key.slice(from.length);
        S.fieldLocks[target] = S.fieldLocks[target] || true;
        delete S.fieldLocks[key];
    }
}

function removeFieldLocks(name) {
    if (!S.fieldLocks || typeof S.fieldLocks !== 'object') return;
    const prefix = String(name) + FIELD_LOCK_SEP;
    for (const key of Object.keys(S.fieldLocks)) {
        if (key.indexOf(prefix) === 0) delete S.fieldLocks[key];
    }
}

function setFieldLock(name, k, on) {
    if (!S.fieldLocks || typeof S.fieldLocks !== 'object' || Array.isArray(S.fieldLocks)) S.fieldLocks = {};
    const key = fieldLockKey(name, k);
    if (on) S.fieldLocks[key] = true; else delete S.fieldLocks[key];
    saveSettings(true);
}

/* 老数据迁移：只有字段名、没有角色名的那些，展开给当前库里的每个角色 */
function migrateFieldLocks() {
    const F = S.fieldLocks;
    if (!F || typeof F !== 'object' || Array.isArray(F)) return;
    const legacy = Object.keys(F).filter((k) => F[k] && k.indexOf(FIELD_LOCK_SEP) < 0);
    if (!legacy.length) return;
    const entries = currentEntries();
    for (const nm of Object.keys(entries)) {
        for (const k of legacy) F[fieldLockKey(nm, k)] = true;
    }
    for (const k of legacy) delete F[k];
    saveSettings(true);
}

/* 某个角色身上被锁的字段（不传名字就给全部带角色前缀的键，方便排查） */
function lockedFieldNames(name) {
    const F = S.fieldLocks || {};
    const all = Object.keys(F).filter((k) => F[k]);
    if (name == null) return all;
    const pre = String(name) + FIELD_LOCK_SEP;
    return all.filter((k) => k.indexOf(pre) === 0).map((k) => k.slice(pre.length));
}

function toggleFieldLock(name, k) {
    if (!k) return false;
    const next = !fieldLocked(name, k);
    setFieldLock(name, k, next);
    const who = String(name == null ? '' : name);
    log(next ? ('已锁住「' + who + '」的字段「' + k + '」：AI 不会改写它，手动也不能编辑')
        : ('已解锁「' + who + '」的字段「' + k + '」'));
    toast(next ? ('已锁住「' + who + '」的字段「' + k + '」') : ('已解锁「' + who + '」的字段「' + k + '」'));
    renderList();
    return true;
}

function deleteRecord(name) {
    const b = libOfName(name);
    if (!b || !b.entries[name]) return false;
    delete b.entries[name];
    removeFieldLocks(name);
    b.updated = Date.now();
    saveSettings(true);
    atlasChanged('delete', name);
    return true;
}


/* ------------------------- 判断一段文字是不是在写长相 / 穿着 ------------------------- */
/* 给「一条档案里塞了多种形态」的拆分用：只有切开后每段都真的在描述外形，
   才认定它是多形态，避免把「白衬衫；百褶裙；乐福鞋」这种罗列误拆。 */

/* 外貌类：发色、瞳色、发型、脸、身材、肤色、体征…… */
const WB_LOOK_WORDS = [
    /* 发 */
    '发色', '发丝', '头发', '发型', '长发', '短发', '中长发', '卷发', '直发', '马尾', '双马尾',
    '单马尾', '辫子', '麻花辫', '刘海', '前发', '鬓发', '呆毛', '碎发', '盘发', '丸子头', '散发',
    '银发', '金发', '黑发', '白发', '红发', '棕发', '褐发', '粉发', '蓝发', '紫发', '绿发', '灰发',
    '亚麻', '挑染', '渐变发',
    /* 眼 / 脸 */
    '瞳色', '眼瞳', '眼眸', '双眼', '眼睛', '瞳孔', '红瞳', '蓝瞳', '金瞳', '绿瞳', '紫瞳',
    '异色瞳', '瞳孔', '眼型', '丹凤眼', '杏眼', '眼梢', '双眼皮',
    '脸型', '脸蛋', '面容', '五官', '长相', '相貌', '眉毛', '眉头', '睫毛', '酒窝', '下巴', '面部轮廓',
    /* 身体 */
    '身高', '体重', '体型', '身材', '三围', '胸围', '腰围', '臀围', '胸型', '罩杯',
    '肤色', '肌肤', '皮肤', '双腿', '长腿', '细腿', '手指', '手指纤细', '锁骨', '香肩', '肩膀轮廓',
    /* 非人特征（不用单字，避免「角落」「桌腿」误伤） */
    '兽耳', '猫耳', '狐耳', '精灵耳', '尖耳', '长耳', '犄角', '兽角', '头角',
    '尾巴', '狐尾', '猫尾', '翅膀', '羽翼', '鳞片', '纹身', '刺青', '纹路', '印记',
    /* 年龄性别体态 */
    '年龄', '外貌', '容貌', '稚气', '妩媚', '清秀', '英气', '娇小', '高挑', '纤细', '丰满',
    '黑长直', '金发', '竖瞳', '毛发', '长直', '短发', '卷曲',
    /* 英文（世界书里常混 Tag） */
    'hair', 'eye', 'eyes', 'pupil', 'skin', 'face', 'facial', 'body', 'figure', 'height',
    'blonde', 'brunette', 'silver hair', 'white hair', 'black hair', 'long hair', 'short hair',
    'silver-haired', 'pigtail', 'ponytail', 'twintail', 'braid', 'fringe', 'bangs'
];

/* 服装类：衣服、鞋袜、配饰、材质、颜色 */
const WB_OUTFIT_WORDS = [
    /* 上下装 */
    '衣', '衬衫', '衬衣', '上衣', '外套', '大衣', '风衣', '夹克', '西装', '马甲', '背心',
    '连衣裙', '裙子', '长裙', '短裙', '百褶裙', '半身裙', '裤', '长裤', '短裤', '牛仔裤',
    '裙装', '洋装', '礼服', '制服', '校服', '工作服', '女仆装', '战斗服', '和服', '旗袍',
    '袍', '斗篷', '披风', '长袍', '法袍',
    /* 鞋袜 */
    '鞋', '靴', '长靴', '短靴', '皮鞋', '乐福鞋', '高跟鞋', '凉鞋', '拖鞋',
    '袜', '丝袜', '过膝袜', '短袜', '长袜', '连裤袜', '袜套',
    /* 配饰 */
    '帽子', '帽', '头饰', '发饰', '发带', '发卡', '蝴蝶结', '眼镜', '耳环', '项链', '手链',
    '手镯', '戒指', '胸针', '腰带', '围巾', '手套', '披肩', '护腕', '肩章', '徽章',
    '装扮', '穿着', '着装', '打扮', '服饰', '衣物', '服装', '衣物',
    /* 材质与风格 */
    '蕾丝', '棉', '丝质', '皮革', '丝绒', '毛呢', '针织', '雪纺', '薄纱', '金属',
    '镶边', '褶皱', '荷叶边', '纽扣', '拉链', '系带', '开衩',
    /* 英文 */
    'dress', 'shirt', 'skirt', 'jacket', 'coat', 'uniform', 'outfit', 'clothes', 'clothing',
    'costume', 'armor', 'boots', 'shoes', 'socks', 'stocking', 'glove', 'gloves', 'hat', 'cap',
    'necklace', 'earring', 'ribbon', 'bow', 'glasses', 'cloak', 'cape', 'apron', 'vest',
    'sleeve', 'collar', 'lace', 'silk', 'leather'
];

/* 把词表编成正则，长词优先，避免「衣」先命中把「衬衫」吞掉 */
function lookRe(words) {
    const sorted = words.slice().sort((a, b) => b.length - a.length).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return new RegExp(sorted.join('|'));
}
const WB_LOOK_RE = lookRe(WB_LOOK_WORDS);
const WB_OUTFIT_RE = lookRe(WB_OUTFIT_WORDS);

/* 这条世界书内容里有没有「长相」或「穿着」信息？
   有就带回 true（并告诉是哪一类），没有就不该发出去。 */
function wbHasLook(content) {
    const t = String(content || '');
    if (!t) return { look: false, outfit: false, any: false };
    const look = WB_LOOK_RE.test(t);
    const outfit = WB_OUTFIT_RE.test(t);
    return { look, outfit, any: look || outfit };
}



/* 正文里提到的、已经记录过的角色 → 交给模型做增量更新 */
/* 旧档案预算：一份真实档案约 4000～5000 字，留够 8～9 个角色的余量。
   预算不够时不是默默丢掉，而是把没发成的角色列给 AI 并明确禁止编造。 */
const OLD_RECORD_BUDGET = 40000;

function pickOldRecords(text, limit) {
    const out = [];
    const entries = currentEntries();
    const t = String(text || '');
    let used = 0;
    /* 因为预算不够、一个字都没发出去的角色 */
    const dropped = [];
    /* 一条档案的正文，超预算就截断 */
    const push = (name) => {
        const rec = entries[name];
        if (!rec || rec._locked) return;
        const content = buildContent(rec);
        if (!content) return;
        const room = limit - used;
        if (room <= 0) { dropped.push(name); return; }
        out.push({ name, content: content.length > room ? content.slice(0, room) + '……' : content });
        used += Math.min(content.length, room);
    };
    /* 正文里可能称呼到这个角色的说法：本名 + 档案「别称」栏里列的别名。
       正文只写小名 / 外号 / 西式称呼也算这个角色出场，跟预设里「用别称称呼也算出场」的收录规则对齐。 */
    const calledIn = (base, list) => {
        const names = [base];
        for (const x of list) {
            const rec = entries[x.name];
            const al = String((rec && rec['别称']) || '');
            for (const a of al.split(/[、,，;；/|\s]+/)) {
                const v = String(a || '').trim();
                if (v.length >= 2 && names.indexOf(v) < 0) names.push(v);
            }
        }
        return names.some((n) => t.indexOf(n) >= 0);
    };
    /* 按「本名」分组找：正文写「爱丽丝」也算命中「爱丽丝·魔法少女[当前]」 */
    for (const [base, list] of formGroups()) {
        if (base.length < 2) continue;
        if (!calledIn(base, list)) continue;
        /* 多形态角色只提交一个形态的全文：正文点名了哪个就发哪个，否则发 [当前]。
           其它形态只报名字，不占字数——让 AI 知道它们存在，别重复新建。 */
        const hits = list.filter((x) => x.info.form && !x.info.isSealed && t.indexOf(x.info.form) >= 0);
        const target = hits.length
            ? hits[hits.length - 1]
            : (list.find((x) => x.info.isCurrent) || list.find((x) => !x.info.form) || list[0]);
        push(target.name);
        const others = list.filter((x) => x.name !== target.name);
        if (others.length) {
            const room = limit - used;
            if (room > 0) {
                const names = others.map((x) => {
                    const rec = entries[x.name];
                    return (x.info.form || x.info.base)
                        + (x.info.isSealed ? '（永久封印）' : '')
                        + (rec && rec._locked ? '（已锁定，不要改）' : '');
                }).join('、');
                const content = '（这些形态已经有档案了，不要重复新建；要更新就按姓名精确对应）：' + names;
                out.push({ name: base + ' 的其它形态', content });
                used += Math.min(content.length, room);
            }
        }
    }
    /* 预算不够的角色：报个名字，并明确要求不要凭空编造 */
    if (dropped.length) {
        out.push({
            name: '预算没装下的角色',
            dropped: dropped.slice(),
            content: '（下面这些角色已经有档案，但这次档案太长没一起发过来：' + dropped.join('、')
                + '。**不要凭印象补写它们的字段**：正文里明确写到的就按正文更新，没写到的字段留空或原样保留，不许编造。）'
        });
    }
    return out;
}

/* ------------------------------ 正文采集 ------------------------------ */

/* 借用智绘姬的正则管道：把文本丢给它的正则页签处理，拿回处理后的结果。
   智绘姬会依次套用它「正则设置」里当前配置的全部条目 + 前后正则 + 文字正则。
   拿不到就原样返回（不能让正则挂了就记不了档）。 */
let regexBroken = false;   // 一旦确认调不通就不再每条都等超时

function regexClean(text) {
    return new Promise((resolve) => {
        const raw = String(text || '');
        if (!raw) { resolve(raw); return; }
        if (!S.useRegex || regexBroken) { resolve(raw); return; }
        let es = null;
        try { es = getContext().eventSource; } catch (e) { es = null; }
        if (!es || typeof es.emit !== 'function') { regexBroken = true; resolve(raw); return; }

        const REQ = 'regex-st-chatu8-test-message';
        const RES = 'regex-st-chatu8-result-message';
        const rid = 'dna-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
        let done = false;
        const finish = (v, timedOut) => {
            if (done) return;
            done = true;
            try { es.removeListener(RES, onResult); } catch (e) { /* 忽略 */ }
            clearTimeout(timer);
            if (timedOut) {
                if (!regexBroken) {
                    regexBroken = true;
                    log('智绘姬正则没有响应，本轮改用原文（检查智绘姬正则页签是否正常）', 'error');
                }
                resolve(raw);
                return;
            }
            resolve(typeof v === 'string' ? v : raw);
        };
        const onResult = (d) => { if (d && d.id === rid) finish(d.message, false); };
        const timer = setTimeout(() => finish(raw, true), 8000);
        try {
            es.on(RES, onResult);
            es.emit(REQ, { message: raw, id: rid });
        } catch (e) { finish(raw, true); }
    });
}

/* 只跑正则、不干别的（测试工具用） */
async function regexOnly(text) {
    const raw = String(text || '');
    if (!raw) return '';
    let es = null;
    try { es = getContext().eventSource; } catch (e) { es = null; }
    if (!es || typeof es.emit !== 'function') throw new Error('拿不到酒馆的事件总线，没法调用智绘姬正则');
    return await new Promise((resolve, reject) => {
        const REQ = 'regex-st-chatu8-test-message';
        const RES = 'regex-st-chatu8-result-message';
        const rid = 'dna-t-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7);
        let done = false;
        const finish = (ok, v) => {
            if (done) return;
            done = true;
            try { es.removeListener(RES, onResult); } catch (e) { /* 忽略 */ }
            clearTimeout(timer);
            ok ? resolve(v) : reject(new Error(v));
        };
        const onResult = (d) => { if (d && d.id === rid) finish(true, String(d.message)); };
        const timer = setTimeout(() => finish(false, '智绘姬正则处理超时（8 秒）'), 8000);
        try {
            es.on(RES, onResult);
            es.emit(REQ, { message: raw, id: rid });
        } catch (e) { finish(false, '调用正则失败：' + (e && e.message ? e.message : e)); }
    });
}

/* 正则当前用的是哪份配置 */
function regexProfileName() {
    try {
        const ch = extension_settings[CHATU8];
        return (ch && ch.current_regex_profile) || '';
    } catch (e) { return ''; }
}

function regexEntriesCount() {
    try {
        const ch = extension_settings[CHATU8];
        const name = ch && ch.current_regex_profile;
        const prof = name && ch.regex_profiles && ch.regex_profiles[name];
        if (!prof || !Array.isArray(prof.regexEntries)) return 0;
        return prof.regexEntries.filter((e) => e && !e.disabled).length;
    } catch (e) { return 0; }
}

function cleanText(s) {
    let t = String(s || '');
    t = t.replace(/<[^>]{0,300}>/g, ' ');
    t = t.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n');
    return t.trim();
}

async function collectChatText(depth, onlyIdx) {
    const ctx = getContext();
    const chat = Array.isArray(ctx.chat) ? ctx.chat : [];
    if (!chat.length) return { text: '', count: 0, from: 0, to: 0, before: 0, after: 0, skipped: 0 };
    const want = clampInt(depth, 1, 300, 3);

    /* 只要 AI 输出的楼层，玩家输入一律不进正文。
       所以「最近 N 层」按 N 条 AI 回复来数：从最后一层往前找，
       找满 N 条 AI 回复就停，中间夹着的玩家楼层直接跳过。 */
    const picked = [];
    let skipped = 0;
    /* 指定了楼层（连点正文 → 操作弹窗里的「档案生成」）：只收这一层，而且必须是 AI 楼层 */
    if (Number.isInteger(onlyIdx) && onlyIdx >= 0) {
        const one = chat[onlyIdx];
        if (one && !one.is_user && !one.is_system && String(one.mes || one.message || '').trim()) {
            picked.push({ idx: onlyIdx, mes: one });
        }
    } else {
        for (let i = chat.length - 1; i >= 0 && picked.length < want; i--) {
            const m = chat[i];
            if (!m || m.is_system) continue;
            if (m.is_user) { skipped++; continue; }
            if (!String(m.mes || m.message || '').trim()) continue;
            picked.push({ idx: i, mes: m });
        }
        picked.reverse();
    }

    const parts = [];
    let beforeLen = 0, afterLen = 0;
    /* 智绘姬跑正则时会顺手 clearLog() 并往它自己的测试框里写内容，
       我们只是借它的管道，不该把用户那边的现场弄乱，所以前后存一份再还原 */
    const scene = S.useRegex && !regexBroken ? snapshotChatu8RegexUI() : null;
    try {
        /* 一条一条过正则：智绘姬的正则是把文本灌进它自己的页签里跑的，
           并发调用会互相踩，所以这里必须串行 */
        for (const item of picked) {
            const raw = String(item.mes.mes || item.mes.message || '');
            let cleaned = raw;
            if (S.useRegex) {
                beforeLen += raw.length;
                cleaned = await regexClean(raw);
                afterLen += String(cleaned || '').length;
            }
            const body = cleanText(cleaned);
            if (!body) continue;
            parts.push('【第' + item.idx + '层·AI】\n' + body);
        }
    } finally {
        if (scene) restoreChatu8RegexUI(scene);
    }
    let text = parts.join('\n\n');
    const LIMIT = 30000;
    if (text.length > LIMIT) text = text.slice(0, LIMIT) + '\n……（正文过长，已截断）';
    const from = picked.length ? picked[0].idx : 0;
    const to = picked.length ? picked[picked.length - 1].idx : 0;
    return { text, count: parts.length, from, to, before: beforeLen, after: afterLen, skipped };
}

/* 借管道前，把智绘姬正则页签的现场存一份 */
function snapshotChatu8RegexUI() {
    try {
        const ch = extension_settings[CHATU8];
        return {
            log: ch ? ch.log : undefined,
            orig: (document.querySelector('#ch-regex-test-original-text') || {}).value,
            res: (document.querySelector('#ch-regex-test-result-text') || {}).value
        };
    } catch (e) { return null; }
}

function restoreChatu8RegexUI(scene) {
    /* 独立版降级为弱操作：找不到对应 DOM / 字段时静默跳过，绝不阻断正则主流程 */
    if (!scene) return;
    try {
        /* 不写智绘姬的 ch.log：只还原 DOM 上的输入框内容 */
        const orig = document.querySelector('#ch-regex-test-original-text');
        if (orig && scene.orig !== undefined) orig.value = scene.orig;
        const res = document.querySelector('#ch-regex-test-result-text');
        if (res && scene.res !== undefined) res.value = scene.res;
    } catch (e) { /* 还原失败不影响记录 */ }
}

/* ------------------------------ 提示词 ------------------------------ */
/* 原来这里是一整段硬编码的附加提示词（漠然档案馆），现在整段删掉了。
   改成联动智绘姬「LLM」页签里的两项配置：
     · 自定义 Tool 工具配置（tool_call_config）
     · 发送前末尾自定义多 Role 消息（tail_messages_config）
   两样都从那边原样读，这里不再自己写一份。 */
/* 档案字段：与「重要角色表」的列一一对应（row_id 是表格行号，不进档案内容）。
   这个数组同时决定写入顺序、复制顺序和详情里的展示顺序。 */
const DNA_FIELDS = ['姓名', '别称', '同人标签', '物种', '性别/年龄', '外貌特征', '当前衣着/装扮', '头部DNA', '上半身DNA', '下半身DNA', '上半身服装', '下半身服装', '武器装备DNA', '本名', '上半身外貌串', '下半身外貌串', '上半身服装串', '下半身服装串'];

const FIELD_RULES = [
    "只输出这 18 个字段：姓名 / 别称 / 同人标签 / 物种 / 性别/年龄 / 外貌特征 / 当前衣着/装扮 / 头部DNA / 上半身DNA / 下半身DNA / 上半身服装 / 下半身服装 / 武器装备DNA / 本名 / 上半身外貌串 / 下半身外貌串 / 上半身服装串 / 下半身服装串，",
    "一个都不许少，也不许自己增加别的字段（不要性格、身份、关系、能力、好感度这类）。",
    "没有别称或武器装备时，对应值写空字符串，键必须存在。本名按形态规则填写。",
    "「同人标签」也必须有值：判断得出出处就写「作品tag, 角色tag」，原创角色或判不出来的整栏写「无」，不许留空。",
    "",
    "【姓名】正文里的具体名字，原样照抄，不要改写成代称。",
    "多形态：同一角色的不同形态各占一条档案，姓名写成「原名·形态名」，并在末尾标注 [当前] / [非当前] / [永久封印]。",
    "只有正文明确发生形态转换、性别或种族变化、变身/觉醒、或达到条件的 Cosplay 才另立形态；",
    "普通理发、持久染发、临时假发、一次性美瞳都算原形态的更新，不另立形态。",
    "",
    "【别称】小名、外号、绰号、昵称、别人平时怎么称呼她 —— 有一个写一个，多个用「、」隔开（例：「明明、明哥」）。",
    "只写正文里真的这么称呼过的；没提到就写空字符串。别称不是姓名，也不代替姓名。",
    "这是追加栏：资料里给了上次档案、上次的别称已经写了，就原样带上，把新发现的补在后面，不许丢老的、不许改写老的。",
    "正文里用别称称呼人，也算这个角色出场。",
    "",
    "【同人标签】生图用的英文标签，固定两段：「作品tag, 角色tag」，英文逗号加一个空格分隔，作品在前。",
    "两段都用 danbooru 风格的英文 tag：全小写、空格写成下划线、作品名里的冒号原样保留。",
    "  正确：honkai:_star_rail, kafka_(honkai:_star_rail)；genshin_impact, ganyu_(genshin_impact)",
    "  错误：崩坏：星穹铁道, 卡芙卡（写了中文）；kafka（漏了作品 tag）；Kafka (Honkai Star Rail)（大写带空格）",
    "· 角色 tag 一律写成「角色名_(作品tag)」，作品 tag 部分与第一段逐字一致。",
    "· 这一栏必须是纯英文 ASCII：出现任何中文字符都算错，必须把作品名换成英文 tag。",
    "· 不知道官方 tag 时，用作品名的英文全小写、空格写成下划线自己拼一个（例：arknights、honkai:_star_rail），同一部作品整批保持逐字一致。",
    "· 判断不出出处、原创角色、这个世界观里的本地角色：整栏只写「无」，不许留空、不许自己编一个不存在的 tag。",
    "· 上次档案里这一栏还是中文作品名（旧版遗留）的，必须改写成英文标签，不许继续沿用中文。",
    "· 只写这两个 tag，不写中文作品名、不写作者、不写章节、不写第几部。",
    "· 这是生图标签，不是身份职业，也不是物种。",
    "",
    "【物种】必填，不许留空、不许写「未知」「其他」。写物种名，必要时用括号补品种或分支：人类、精灵、矮人、狼人、吸血鬼、魔物娘、亚人（兽耳族）、马（温血马）、犬（边境牧羊犬）、树人、史莱姆、龙形。",
    "混血 / 半兽 / 化形按当前出场形态写主物种，括号里补分支：人类（狼人血统）、马（化形人形）。",
    "「性别/年龄」里不再重复物种；「外貌特征」首句写明的物种要与这一栏逐字一致。",
    "",
    "【性别/年龄】性别与年龄写成一段，例如「女/23」「男/40 上下」。",
    "正文没写年龄时，按人物的种族、身份与整体设计推定一个具体数字，不要写「未知」。",
    "",
    "【外貌特征】用中文自然语言记录固有外貌：发型、发色、身高、身材、肤色、五官。",
    "严禁神态描写（如「嘴角勾起冷笑」）、服装、姿势或临时状态。",
    "身高必须写；女性角色还要逐项写胸围、腰围、臀围、胸型，固定格式为：",
    "  身高：<数值> cm；胸围：<数值> cm；腰围：<数值> cm；臀围：<数值> cm；胸型：<稳定胸型描述>。",
    "尖括号要换成具体数值，不许只写「三围」或一串没标含义的数字；正文没给就按种族、年龄段、体型一次性合理补全，",
    "并在该项后注明「（设定补全）」，之后锁定。胸围是围度，不能用罩杯或胸部大小代替。",
    "这里写自然语言的概览即可；同一批信息在头部DNA、上半身DNA、下半身DNA里还要按结构化字段再写一遍，两边要一致：",
    "身高对应「身高/相对身高」，胸围对应「胸部」，腰围臀围对应「身材比例（肩/腰/胯/臀/腿）」，胸型对应「固定胸型」。",
    "",
    "【当前衣着/装扮】用中文自然语言完整列出当前全部衣物及每件的实际状态。",
    "禁止用「其余不变」「同前」「略」。正文明示没穿贴身层就写「无内衣/无内裤」，光脚写「赤脚」；",
    "正文省略的贴身衣物与鞋袜要依据人物、时代、场景、外层服装和整体配色一次性合理补全并锁定。",
    "状态措辞只用这几个词：正常穿着/敞开/部分敞开/解扣/卷袖/束入/掀起/半脱/暂时脱下/湿透/临时透明/破损/沾污/缺失。",
    "",
    "【头部DNA】固定 26 个字段 + 末尾「当前发型」快照，共 27 项，顺序不可调换、不可省略。头部与上下半身合计 45 项。",
    "格式为：中文字段名{英文内容}; 下一字段{……};",
    "⚠️ 硬性要求：花括号 { } 里只能出现英文单词、英文短语或英文标签，一个中文字符都不许有，也不许出现全角标点。",
    "   正确：发色{silver hair}; 前发/刘海{blunt bangs}; 当前发型{same as initial};",
    "   错误：发色{银发}; 前发/刘海{齐刘海}; 当前发型{同初始};",
    "   —— 中文字段名在花括号外面，花括号里面一律英文，这是固定写法。",
    "顺序：发色;发色细节;前发/刘海;主发型;鬓发/侧发;顶部/后部特征;发质;发饰/配饰;瞳色;眼型;特殊瞳孔/巩膜;脸型;脸部轮廓细节;眉毛;睫毛;鼻型;唇型;胡须;耳部;牙齿;面部印象;永久面部标记及位置;肤色;年龄;非人部位（类型/数量/颜色/位置）;固定妆容/面部彩绘;当前发型",
    "规则：",
    "- {none} 只表示「已确认不存在或确实不适用」，不能因为正文没写就写 none。",
    "- 正文没写的外貌关键项，要依据人物种族、年龄段、身份、性格、时代、整体设计一次性合理补全并锁定。",
    "- 禁止出现 unknown、「未明确」「待定」「可能」这类占位。",
    "- 前发/刘海必须写明具体结构、分缝、方向、长度或遮眼关系，例如 blunt bangs、curtain bangs、swept bangs、hair pulled back、hair slicked back；禁止只写 bangs / fringe / no bangs。",
    "- 「发长」不再是独立字段：头发的长度一律写进「主发型」和「当前发型」，写法是一个 hair-length Tag 加一个造型 Tag（例 主发型{waist-length hair, straight hair}、当前发型{long hair, twintails}）；同一栏里不许出现两个互相矛盾的长度 Tag。",
    "- 旧档案的头部DNA 里若还留着「发长字段」，本轮重写时丢掉这一项，把那个长度并进主发型，不许照抄，也不许在生图串里再单独写一遍长度。",
    "- 脸型与脸部轮廓细节分开写：脸型给整体形状（oval face / round face / square face），脸部轮廓细节写颧骨、下颌线、下巴这些具体结构，两栏不许重复同一件事。",
    "- 旧档重写按字段名补齐胡须、耳部、牙齿。明确描述必须写，遮挡或本轮未提不清空。三项首次无依据时可写{none}，不虚构特殊特征。",
    "- 胡须写类型、颜色、长度、浓密度、位置和修剪形状，按明确的留须、修剪、染须变化更新，剃净写{none}，不凭性别年龄添加。",
    "- 耳部写数量、位置、大小、耳廓、耳垂及耳洞或缺损的侧别；兽耳写类型、颜色和形状。耳饰、假耳发箍归配饰。",
    "- 牙齿写牙色、排列、形状及虎牙、獠牙、缺牙、牙套等的数量和位置，不要求露齿。兽耳、獠牙不在非人部位重复。",
    "- 永久面部标记必须写位置。",
    "- 正文明确写到发饰、眼镜、创可贴、口罩、耳饰、头饰（含头戴式猫耳发箍等装饰性头饰，不是非人部位）等头部配饰时，必须写入「发饰/配饰」（类型/颜色/位置/材质），不得写 none 了事；正文未描述时不凭空补写。",
    "- 正文明确写到面部纹身、疤痕、痣等时，必须写入「永久面部标记及位置」（类型/样貌/颜色/位置），不得写 none。",
    "- 当前发型未变化就写：当前发型{same as initial};",
    "",
    "【上半身DNA】固定 11 个字段，顺序不可调换、不可省略，格式与花括号规则同【头部DNA】。",
    "顺序：体型（含肌肉特征）;肩部;手臂;手部;胸部;固定胸型;颈部;背部;身高/相对身高;身体标记及位置;非人部位（类型/数量/颜色/位置）",
    "规则：",
    "- 肌肉信息只写进「体型（含肌肉特征）」，不另设肌肉量字段。",
    "- 胸围、腰围、臀围这些数值留在「外貌特征」，这里只写可复用的稳定英文 Tag（胸部、固定胸型）。",
    "- 身高数值同时保存在「外貌特征」，这里写与之相容的标准 Tag 或清晰英文短语。",
    "- 上下半身都适用的特征（例如覆盖全身的纹身）写在位置最明确的那一栏，另一栏写 {none}，不许两栏各写一半。",
    "- 正文明确写到乳头挂饰时，「胸部」必须写出挂饰（类型/颜色/左右/位置/材质），不能只写胸部大小。",
    "- 正文明确写到纹身、疤痕、胎记、机械接缝时，「身体标记及位置」必须写入（类型/图案/颜色/位置）；没有才写 none，不得略过。",
    "",
    "【下半身DNA】固定 7 个字段，顺序不可调换、不可省略，格式与花括号规则同【头部DNA】。",
    "顺序：腰腹;身材比例（肩/腰/胯/臀/腿）;臀部;腿部;足部;身体标记及位置;非人部位（类型/数量/颜色/位置）",
    "规则：",
    "- 「身材比例（肩/腰/胯/臀/腿）」记录有辨识度的稳定比例特征，与「外貌特征」里记录的腰围、臀围保持一致；数值保留在「外貌特征」。",
    "- 腿部只写稳定形态（粗细、笔直程度、肌肉线条），站姿与当帧受力不写进来。",
    "- 「腰腹」除腰线与腹部形态外，还记阴毛颜色或状态（如 white pubic hair、hairless）和小穴与后庭（肛门）当前插入物（类型/颜色/位置，如 pink vibrator in vagina、black plug in anus）；正文明确写到时必须写入，没有则写 none，正文未描述时不补写。",
    "- 正文明确写到纹身、疤痕、胎记、机械接缝时，「身体标记及位置」必须写入（类型/图案/颜色/位置）；没有才写 none，不得略过。",
    "",
    "【上半身服装】按 11 个槽位顺序逐件记录，格式为：中文槽位名{英文内容};",
    "⚠️ 花括号里同样只能写英文，一个中文字符都不许有，六项的键名也用英文。",
    "   正确：上身外层{style:hoodie | color:black | length/structure:cropped | material:cotton | pattern/details:plain | default state:worn normally};",
    "   错误：上身外层{黑色卫衣}; 上身外层{款式/子型:卫衣 | 颜色:黑色};",
    "顺序：妆容;唇妆;内衣上身;上身内层;上身外层;连体;头部;颈部;手腕手部;眼部;耳部",
    "规则：",
    "- 每件真实衣物写全六项（键名和值都用英文）：style:___ | color:___ | length/structure:___ | material:___ | pattern/details:___ | default state:___",
    "- 正文明确写到衣物图案、花纹或标志时，pattern/details 必须按五要素写清（位置+图案/花纹内容+图案颜色+花纹颜色+排列），不得写 plain 或 none；确认纯色/无图案时才写 plain/none。",
    "- 上下装均按实际细节写：style 记剪裁，length/structure 记领型与深度、袖长袖型袖口、开合方式及位置、边饰与颜色；default state 记内外层覆盖和露出关系。左右按穿着者区分。首饰记数量、佩戴位置、宝石颜色形状和镶嵌方式。",
    "- 同一个槽位有多件衣物时写成 槽位名1、槽位名2，每件各占一个花括号；连衣裙、长袍等连体衣物只在「连体」记一次，记在这一栏。",
    "- 只有经过完整穿搭判断后确认没有该物件，才写 {none}；正文没提的要在不影响设定时合理补全并锁定，不许写 unknown。",
    "- 妆容与唇妆写当前实际视觉，素颜写 no makeup、自然唇色写 natural lips。",
    "- 「头部」槽记帽子、发带、头纱这类当前实际戴着的穿戴物；头部DNA 的「发饰/配饰」记角色默认身份资料，两处分工不同，不要互相抄。",
    "- 决定角色辨识度的配饰在槽位值末尾加[signature]。",
    "",
    "【下半身服装】按 6 个槽位顺序逐件记录，格式与六项规则同【上半身服装】。",
    "顺序：内衣下身;下身主层;腿部穿着;腿部可见状态;足部;腰部",
    "规则：",
    "- 连衣裙、长袍的下摆已经在上半身服装的「连体」记过，这一栏不重复记，下身主层写 {same as one-piece}。",
    "- 鞋靴记鞋跟高度、鞋头、鞋底和系带方式；袜类记长度、袜口、已明确的透明程度和花纹。左右不同分别写。",
    "- 裸腿写：腿部穿着{none}; 腿部可见状态{bare legs};",
    "- 「腰部」记腰带、腰封、腰链这类束在腰上的物件；裤装腰头不算。",
    "",
    "【武器装备DNA】",
    "只记正文、设定、可靠参考图或已有档案明确属于该角色该形态的武器与独立功能装备（不含穿戴式防具）。不得按职业或场景猜配，不收录旁人或场景物品。初次无依据或确认没有写空字符串 \"\"，不写 none、无或占位物品，保留键。",
    "单行字符串，逐件写武器1{…}、武器2{…}、装备1{…}等，用中文分号分隔。括号内用英文短语，属性用 | 分隔，只写有依据的细节：ownership（signature 专属 / regular 常备 / temporary 临时持有）、name（专名可保留原文）、type、shape、size（尺寸或相对比例）、color（分区配色）、material、structure（各部件造型）、details（图案、纹章、镶嵌位置）、effect（可见特效及触发状态）、accessories（鞘、套、背带等）、position（角色左右及佩戴位置）、state（手持、收纳、未携带、破损、展开等）。不写战力数值和技能说明。",
    "更新时返回完整清单。未提及或被遮挡沿用旧档；收鞘、换手只改位置和状态，变形、升级按新外观更新，不复制一件。专属和常备物品暂未携带时保留外观并标记 not carried，生图不画；临时捡起或借用时加入，归还、丢弃、确认丢失、永久转交或彻底销毁时移除对应物品，全部移除才清空。",
    "服装分工：普通衣物、首饰、一般腰带、兽形常规鞍具及穿戴式防具全部归服装，不写入武器装备DNA。分件盔甲按部位逐件写：头盔、面甲归头部，护颈归颈部，肩甲、胸甲、背甲、防弹衣、战术背心按层次归上身内层或上身外层，臂甲、护腕、金属手套归手腕手部，腰甲归腰部，甲裙归下身主层，腿甲、护膝、护胫归腿部穿着，战靴、足甲归足部。一体式全身铠甲、动力装甲或穿戴式外骨骼只在上半身服装的连体槽详写一次，下身主层按连体规则处理。",
    "防具沿用服装六属性，按已知资料写清配色、材质、甲片结构、覆盖范围、雕刻、镶边、纹章、宝石、符文与可见特效。更换、脱下按原服装状态规则处理，服装串同步，不能从武器装备DNA把旧盔甲穿回来。",
    "武器装备DNA只收独立武器、武器附件和独立功能装备。盾牌即使绑在前臂也归此栏；装甲上的臂炮只记炮体、安装位置和效果，不重复描述装甲。剑鞘随剑，不重复登记成腰带。战术背包、喷气背包归此栏。不把独立装备复制进角色道具或四串。换衣不自动卸下独立装备，换装备不改身体DNA。",
    "旧档更新时优先执行此分工：将误记的穿戴式防具按实际穿戴状态归回服装，合并已有细节，不凭旧记录推定已穿上。仅从武器装备DNA移除防具，保留其余物品。只有盔甲、没有独立武器装备时，此栏写空字符串。",
    "示例：武器1{ownership:signature | type:longsword | shape:straight double-edged blade | color:silver | details:blue gem on guard | position:left hip | state:sheathed}；装备1{ownership:temporary | type:round shield | color:black | position:left forearm | state:equipped}",
    "",
    "【上半身外貌串】由头部DNA + 上半身DNA 拼装好的上半身外貌生图提示词，供生图逐字复制，禁止生图时重新拼装。",
    "固定前缀逐字为「这是生图的上半身外貌提示词：」，冒号后紧跟拼装结果，前缀一个字都不许改。",
    "- 先头部DNA、再上半身DNA，按各自字段顺序拼装，只保留英文Tag与中文精确短语，逗号分隔，串首带性别前缀（girl / boy）；",
    "  {none} 的字段跳过；发型整串只写一次，一律取「当前发型」的值：当前发型有实际内容时只写它，不再拼「主发型」与「顶部/后部特征」；",
    "  当前发型{同初始} 时才写「主发型」（必要时带上顶部/后部特征）；临时发型把对应Tag追加在串末。",
    "  把主发型、顶部/后部特征、当前发型同时拼进一条串里视为作废，必须整串重写。",
    "- 瞳色写当前可见的瞳色：戴美瞳写美瞳颜色，不写被遮住的真实瞳色。",
    "- 禁止候选同义词并列、自造复合词、遗漏任何已记录的字段。",
    "",
    "【下半身外貌串】由下半身DNA 拼装好的下半身外貌生图提示词，前缀逐字为「这是生图的下半身外貌提示词：」，拼装规则同上半身外貌串。",
    "",
    "【上半身服装串】由上半身服装拼装好的上半身服装生图提示词，前缀逐字为「这是生图的上半身服装提示词：」。",
    "- 11 个槽位逐件组装，每件取 款式/子型 + 颜色 + 长度/结构 + 材质 + 图案/标志细节，全部逐件列出，逗号分隔。",
    "- 串首必须先写头部描写：发色、发型、发饰/配饰、瞳色、脸型按头部DNA 的实际值拼进来（这几项决定上半身识别度）；发型取「当前发型」的值（{同初始} 时取「主发型」），长度已经含在发型 Tag 里、不再单列发长，不重复写主发型与顶部/后部特征，再写服装。",
    "- 不含内衣上身、眼部槽位；妆容/唇妆有实际值才写，素颜与自然唇色不写。",
    "- 不含任何临时状态（敞开/湿透等）；[signature]标注不进入串。",
    "",
    "【下半身服装串】由下半身服装拼装好的下半身服装生图提示词，前缀逐字为「这是生图的下半身服装提示词：」，组装规则同上半身服装串，但不写头部描写。",
    "",
    "【四串与分部位DNA的同步】头部DNA、上半身DNA、下半身DNA、上半身服装、下半身服装任何一项有更新，必须同步完整重写对应串：",
    "上半身外貌串对应头部DNA + 上半身DNA，下半身外貌串对应下半身DNA，上半身服装串对应头部DNA + 上半身服装，下半身服装串对应下半身服装，逐项一致，缺一项视为作废。",
    "旧档案缺这四串、或只有旧的「外貌串 / 服装串」时，按现有分部位DNA、分部位服装一次性拼装补齐后锁定。"
];

function batchPrompt(text, pack, framed = false) {
    const origins = (pack && pack.origins) || [];
    const olds = (pack && pack.olds) || [];
    const lines = [];
    lines.push('你是人物档案生成器。下面给你一段剧情正文，请把正文里出现过的人物整理成固定格式的档案。');
    lines.push('');
    lines.push('【谁要收录】');
    lines.push('· 只收录实际出场且有名字或明确姓氏的人物，只有称谓不收录。');
    lines.push('· 没有名字的泛称不要收录：士兵、守卫、侍女、人群、路人甲、众人、老板、酒保、摊贩之类。');
    lines.push('· 只是被顺口提一句、并没有真正出场的人物不要收录。');
    lines.push('');
    lines.push(framed ? '【输出格式】每个角色独占一对小写 <dna> 和 </dna>，内为一个合法 JSON 对象。无角色则外层容器留空；容器后按要求输出闭合的 <disclaimer> 标记。' : '【输出格式】只输出 JSON 数组本身，不要 markdown 代码块，不要任何解释：');
    lines.push(framed ? framedTplFormat() : tplFormat());
    lines.push('');
    lines.push(...tplRuleLines());
    if (origins.length) {
        lines.push('');
        lines.push('【角色卡里的角色设定】');
        lines.push('下面这些角色在正文里出现了。写它们的时候必须以这里的设定为人物基础：');
        lines.push('种族、外貌底子（发色/瞳色/脸型/体型等）、身份、能力、关系、称谓都不许改，只按正文更新它当前的状态。');
        lines.push('如果正文情节与设定冲突，以正文的剧情进展为准，但人物底子保持不变。');
        for (const o of origins) {
            lines.push('');
            lines.push('—— ' + o.name + ' ——');
            lines.push(o.content);
        }
    }
    if (olds.length) {
        lines.push('');
        lines.push('【这些角色上次记录的档案】');
        lines.push('它们如果出现在正文里，请按当前剧情更新：没变化的部分原样保留，只改变化的部分。');
        for (const o of olds) {
            lines.push('');
            lines.push('—— ' + o.name + ' ——');
            lines.push(o.content);
        }
    }
    lines.push('');
    lines.push('【剧情正文】');
    lines.push(text);
    /* 「发送数据」页签勾选的世界书条目：接在剧情正文后面，段名叫【世界书数据】。
       放在最后而不是前面，是因为长正文在前更符合"先看剧情再看补充资料"的读法。 */
    const wb = String((pack && pack.wb) || '').trim();
    if (wb) {
        lines.push('');
        lines.push('【世界书数据】');
        lines.push(wb);
    }
    return lines.join('\n');
}

function buildContent(profile, sendOnly) {
    const lines = [];
    for (const k of tplFields()) {
        /* sendOnly：这条是发出去给 AI 看的，勾掉的字段就不带（复制档案走全量，不受影响）
           姓名被勾掉也不影响 AI 认人：档案块的标题本来就写着名字 */
        if (sendOnly && !sendFieldOn(k)) continue;
        const v = String(profile[k] == null ? '' : profile[k]).trim();
        if (!v) continue;   /* 旧档案缺的新字段不占行 */
        lines.push(k + '：' + v);
    }
    return lines.join('\n');
}

/* ------------------------------ 上下文预设 ------------------------------ */
/* 导入的是智绘姬「LLM → 测试上下文预设」那种格式：
     { 预设名: { entries: [ {id, name, role, content, enabled, triggerMode, triggerWords, andTriggerWords} ] } }
   也认 { entries:[...] }、{ context_presets:{...} }、以及一个文件里放好几份预设。
   组装时按条目顺序取启用项，支持下面这些占位符；预设里没写占位符也能跑，缺的块会补在末尾。 */

const PRESET_ROLES = ['system', 'user', 'assistant'];

/* 占位符：中文名是主写法，英文别名也认 */
const PRESET_TOKENS = [
    { keys: ['{{正文}}', '{{剧情正文}}', '{{DNA_TEXT}}'], label: '剧情正文' },
    { keys: ['{{世界书数据}}', '{{DNA_WORLDBOOK}}'], label: '世界书数据（发送数据页签勾选的条目）' },
    { keys: ['{{角色卡设定}}', '{{DNA_ORIGINS}}'], label: '角色卡设定' },
    { keys: ['{{旧档案}}', '{{DNA_OLDS}}'], label: '上次记录的档案' },
    { keys: ['{{收录规则}}', '{{DNA_RULES}}'], label: '收录规则' },
    { keys: ['{{字段规范}}', '{{DNA_FIELDS}}'], label: '字段规范（跟当前档案模板走）' },
    { keys: ['{{输出格式}}', '{{DNA_FORMAT}}'], label: '输出格式' }
];

/* 收录规则 / 输出格式的内置副本：预设里用 {{收录规则}} {{输出格式}} 引用时填这个 */
const COLLECT_RULES = [
    '· 正文里出现具体名字的人物，全部收录，一个都不许漏。',
    '· 只有称谓而无姓名或姓氏的人物不收录。',
    '· 泛称、群体（士兵、守卫、侍女、人群、路人甲、众人、老板、酒保、摊贩）一律不收录。',
    '· 只被顺口提一句、并没有真正出场的人物不收录。',
    '· 正文里用别称（小名、外号）称呼人，也算这个角色出场。',
    '· 发现别称就写进「别称」栏，多个用「、」隔开；上次档案里已有的别称要原样带上，只许追加不许删改。',
    '· 判断得出角色出自哪部作品，就把「作品tag, 角色tag」写进「同人标签」栏；原创角色或判不出来的整栏写「无」，不许留空。'
].join('\n');

const JSON_TEMPLATE = [
    '[',
    '  {"姓名":"甲","别称":"明明、明哥","同人标签":"无","物种":"人类","性别/年龄":"…","外貌特征":"…","当前衣着/装扮":"…","头部DNA":"…","上半身DNA":"…","下半身DNA":"…","上半身服装":"…","下半身服装":"…","武器装备DNA":"武器1{ownership:signature | type:longsword | shape:straight double-edged blade | color:silver | details:blue gem on guard | position:left hip | state:sheathed}","本名":"甲","上半身外貌串":"这是生图的上半身外貌提示词：girl, …","下半身外貌串":"这是生图的下半身外貌提示词：girl, …","上半身服装串":"这是生图的上半身服装提示词：girl, silver hair, …","下半身服装串":"这是生图的下半身服装提示词：…"},',
    '  {"姓名":"乙","别称":"…","同人标签":"genshin_impact, ganyu_(genshin_impact)","物种":"精灵","性别/年龄":"…","外貌特征":"…","当前衣着/装扮":"…","头部DNA":"…","上半身DNA":"…","下半身DNA":"…","上半身服装":"…","下半身服装":"…","武器装备DNA":"","本名":"乙","上半身外貌串":"这是生图的上半身外貌提示词：boy, …","下半身外貌串":"这是生图的下半身外貌提示词：boy, …","上半身服装串":"这是生图的上半身服装提示词：boy, …","下半身服装串":"这是生图的下半身服装提示词：…"}',
    ']'
].join('\n');

/* ------------------------------ 档案模板 ------------------------------ */
/* v2.9.15 起：模板只管「这份档案有哪些字段」——决定落盘顺序、详情展示顺序、buildContent 输出什么。
   「每个字段怎么写 / JSON 长什么样」这类提示词不再存在模板里，统一由上下文预设提供；
   所以改了模板字段之后，必须同步改对应的上下文预设，否则模型输出对不上字段。
   内置默认模板就是那套十二段（姓名 + 别称 + 同人标签 + 物种 + 8 个，改不了、删不掉）；导入/自建的模板存在 S.dnaTemplates 里按名切换。
   导出的 JSON 就是「可以改完再导回来」的样子：{ name, fields:[…] }。 */
function normalizeTemplate(raw, fallbackName) {
    const src = (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
    const name = String(src.name || src['模板名'] || fallbackName || '').trim() || '未命名模板';
    let fields = src.fields || src['字段'] || src.columns;
    if (typeof fields === 'string') fields = fields.split(/[,\n、|]+/);
    fields = (Array.isArray(fields) ? fields : [])
        .map((f) => String(f && f.name !== undefined ? f.name : f).trim())
        .filter(Boolean);
    if (!fields.length) throw new Error('模板里没有字段列表（fields）');
    /* 姓名必须是第一个：档案以姓名为键 */
    fields = equipmentFields(['姓名'].concat(fields.filter((f) => f !== '姓名')));
    /* 旧模板文件里的 rules / format 直接忽略：模板不再保存提示词（v2.9.15） */
    return {
        name,
        fields,
        importedAt: src.importedAt || new Date().toISOString()
    };
}

/* 模板选择跟着角色卡走 —— 和档案库用同一个 cardKey()，所以：
     · 同一个角色卡的不同会话可以各用一份模板；
     · 不同的角色卡各用一套（字段结构可以完全不同）。
   而模板本身（S.dnaTemplates，自己建 / 导入的那些）仍然是全卡共用的，
   这里按卡记的只是「这个卡现在用哪一份」。 */
function tplNameOfCard() {
    const map = S.dnaTemplatesByCard;
    const bag = S.dnaTemplates || {};
    const k = cardKey();
    const has = !!(map && typeof map === 'object' && Object.prototype.hasOwnProperty.call(map, k));
    /* 这张卡还没单独选过 → 沿用升级前那个全局选择，老用户不会被重置回默认 */
    let name = has ? String(map[k] == null ? '' : map[k]) : String(S.dnaTemplate == null ? '' : S.dnaTemplate);
    if (name && !bag[name]) name = '';   /* 选的那份被删了 → 回退内置默认 */
    return name;
}

/* 模板锁：按角色卡（会话）记一把。锁着的卡固定用自己那份模板，
   下拉框变灰不能改；再点一下锁就解开，随时可开可关。
   和「模板选择」用的是同一个 cardKey()，所以卡 A 锁 A 模板、卡 B 锁 B 模板互不干扰。 */
function tplLocked() {
    const m = S.dnaTplLock;
    return !!(m && typeof m === 'object' && m[cardKey()]);
}

function setTplLock(on) {
    if (!S.dnaTplLock || typeof S.dnaTplLock !== 'object' || Array.isArray(S.dnaTplLock)) S.dnaTplLock = {};
    const k = cardKey();
    if (on) S.dnaTplLock[k] = true; else delete S.dnaTplLock[k];
    saveSettings(true);
    renderTemplateUI();
}

function toggleTplLock() {
    const next = !tplLocked();
    setTplLock(next);
    const nm = tplIsDefault() ? '默认模板（内置）' : tplNameOfCard();
    log(next ? ('模板已锁定：这张角色卡固定用「' + nm + '」') : ('模板已解锁：这张角色卡可以换模板了'));
    toast(next ? ('已锁定：这张角色卡用「' + nm + '」') : '已解锁，可以换模板了');
    return next;
}

function setTplNameOfCard(name) {
    /* 锁着的卡不许改：换模板、导入、重置都要先解锁 */
    if (tplLocked()) return false;
    if (!S.dnaTemplatesByCard || typeof S.dnaTemplatesByCard !== 'object' || Array.isArray(S.dnaTemplatesByCard)) S.dnaTemplatesByCard = {};
    const bag = S.dnaTemplates || {};
    const k = cardKey();
    /* 显式写空串（而不是删键）= 这张卡明确用默认模板，别再回退到全局那个旧值 */
    S.dnaTemplatesByCard[k] = (name && bag[name]) ? String(name) : '';
    return true;
}

/* 当前生效的模板：没选、或者选的那份没了 → 内置默认 */
function activeTemplate() {
    const bag = S.dnaTemplates || {};
    const cur = tplNameOfCard();
    const t = cur && bag[cur];
    return t ? t : { name: '默认模板', fields: DNA_FIELDS };
}

function tplIsDefault() {
    const cur = tplNameOfCard();
    return !(cur && (S.dnaTemplates || {})[cur]);
}

function tplFields() {
    const f = activeTemplate().fields;
    const arr = Array.isArray(f) ? f.filter(Boolean) : [];
    return arr.length ? arr : DNA_FIELDS;
}

/* 模板字段是不是就是内置那十个（连顺序一起比）。
   是的话所有规范逐字走内置那套，一个字都不变；不是才按模板重新生成。 */
function tplIsDefaultFields() {
    const f = tplFields();
    if (f.length !== DNA_FIELDS.length) return false;
    for (let i = 0; i < f.length; i++) if (f[i] !== DNA_FIELDS[i]) return false;
    return true;
}

/* 自建模板里多出来的字段（内置那十个之外的） */
function tplExtraFields() {
    const out = [];
    for (const k of tplFields()) {
        if (DNA_FIELDS.indexOf(k) < 0 && out.indexOf(k) < 0) out.push(k);
    }
    return out;
}

/* 从内置 FIELD_RULES 里切出某个字段那一段（没有就返回空串） */
function ruleSectionOf(k) {
    const head = '【' + k + '】';
    let i = -1;
    for (let n = 0; n < FIELD_RULES.length; n++) {
        if (FIELD_RULES[n].indexOf(head) === 0) { i = n; break; }
    }
    if (i < 0) return '';
    const out = [FIELD_RULES[i]];
    for (let n = i + 1; n < FIELD_RULES.length; n++) {
        if (FIELD_RULES[n].indexOf('【') === 0) break;
        out.push(FIELD_RULES[n]);
    }
    while (out.length && !String(out[out.length - 1]).trim()) out.pop();
    return out.join('\n');
}

/* 预设里没写规范的自定义字段：给一条通用的，总比让模型直接忽略它强 */
function genericFieldRule(k) {
    return '【' + k + '】按正文如实记录；正文没写的，依据人物设定、时代与场景合理补全，之后保持稳定；不要写临时状态或旁白。';
}

/* 字段规范 / 输出格式：跟着当前模板的字段走。
   默认那十二个字段 → 逐字用内置那套（跟以前完全一样）；
   换成自建模板 → 内置字段沿用原有说明，新加的字段补一条通用规范。 */
function tplRules() {
    if (tplIsDefaultFields()) return FIELD_RULES.join('\n');
    const fields = tplFields();
    const head = [
        '只输出这 ' + fields.length + ' 个字段：' + fields.join(' / ') + '，',
        '一个都不许少，也不许自己增加别的字段（不要性格、身份、关系、能力、好感度这类）。',
        '正文没提到内容的字段写空字符串，但键必须存在。',
        ''
    ];
    return head.concat(fields.map((k) => ruleSectionOf(k) || genericFieldRule(k))).join('\n');
}

function tplRuleLines() {
    return tplRules().split('\n');
}

function framedTplFormat() {
    const blocks = JSON.parse(tplFormat()).map((record) => '<dna>' + JSON.stringify(record) + '</dna>');
    return '<dna_archives>\n' + blocks.join('\n') + '\n</dna_archives>';
}

function tplFormat() {
    if (tplIsDefaultFields()) return JSON_TEMPLATE;
    const fields = tplFields();
    const demo = (name) => '{' + fields.map((k) => {
        const v = (k === '姓名') ? name : (k === '别称' ? '明明、明哥' : '…');
        return JSON.stringify(k) + ':"' + v + '"';
    }).join(',') + '}';
    return '[\n  ' + demo('甲') + ',\n  ' + demo('乙') + '\n]';
}

/* 预设里那份字段表是写死的（内置预设写的就是固定十二个字段，含同人标签），
   自建模板加了字段以后必须补一段把它掰回来，否则模型按预设那句「不许增加字段」直接不输出。 */
function tplFieldSpecBlock() {
    const extra = tplExtraFields();
    if (!extra.length) return '';
    const fields = tplFields();
    const lines = [
        '【档案字段清单（以本段为准）】',
        '这份档案按下面这些字段输出，共 ' + fields.length + ' 个，一个都不许少，也不许自己增加别的字段：',
        fields.join(' / '),
        '输出 JSON 时每个对象的键必须正好是这些字段名，逐字一致（含斜杠）。',
        '上面如果写了固定的字段表或 JSON 示例，按本节这份清单替换。'
    ];
    lines.push('下面这几个字段预设里没有写规范，按这样填：');
    extra.forEach((k) => lines.push('· ' + genericFieldRule(k)));
    return lines.join('\n');
}

/* 详情用：模板字段在前，档案里多出来的旧字段跟在后（换模板后旧档案也不会「丢」内容） */
function tplDetailFields(rec) {
    const out = tplFields().filter((k) => k !== '姓名');
    const push = (k) => { if (k && k !== '姓名' && k.charAt(0) !== '_' && out.indexOf(k) < 0) out.push(k); };
    DNA_FIELDS.forEach(push);
    Object.keys(rec || {}).forEach(push);
    return out;
}

/* 导出用的对象（name 留空 = 当前模板） */
function templateExport(name) {
    const t = name ? ((S.dnaTemplates || {})[name] || null) : activeTemplate();
    if (!t) return null;
    return {
        type: 'st-chatu8-dna-template',
        version: 2,
        name: name || t.name || (tplIsDefault() ? '默认模板' : tplNameOfCard()),
        fields: Array.isArray(t.fields) ? t.fields : DNA_FIELDS,
        exportedAt: new Date().toISOString()
    };
}

/* 和智绘姬一样：//* 注释行不进 messages */
function stripPresetComments(text) {
    if (!text || typeof text !== 'string') return text;
    return text
        .replace(/\{\{\/\/[\s\S]*?\}\}/g, '')
        .replace(/^[ \t]*\/\/\*.*?(?:\*+\/+|\*\/)?[ \t]*(?:\r?\n|$)/gm, '')
        .replace(/\/\/\*[\s\S]*?(?:\*+\/+|\*\/)/g, '')
        .replace(/[ \t]+\/\/\*.*?(?:\*+\/+|\*\/)?(?=$|\r?\n)/g, '')
        .replace(/(\r?\n){3,}/g, '$1$1')
        .trim();
}

function randToken(n) {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let s = '';
    try {
        const arr = new Uint8Array(n);
        crypto.getRandomValues(arr);
        for (let i = 0; i < n; i++) s += chars[arr[i] % chars.length];
    } catch (e) {
        for (let i = 0; i < n; i++) s += chars[Math.floor(Math.random() * chars.length)];
    }
    return s;
}

/* 变量：{@setvar::名::值@} 存下来，{@getvar::名@} 换成值。
   作用域 scope 由调用方传进来跨条目共用（配置中心里的 setvar 才能被后面的条目读到）。
   if 块本插件不判条件，只把标记去掉、内容保留；{{roll N}} 换成随机串。 */
function applyPresetVariables(text, scope) {
    const vars = scope || Object.create(null);
    let out = String(text).replace(/\{@setvar::([^:@]+)::([\s\S]*?)@\}/g, (m, k, v) => {
        vars[String(k).trim()] = String(v);
        return '';
    });
    out = out.replace(/\{@getvar::([^@]+)@\}/g, (m, k) => {
        const key = String(k).trim();
        return vars[key] === undefined ? '' : vars[key];
    });
    out = out.replace(/\{@if[^@]*@\}/g, '').replace(/\{@\/if@\}/g, '');
    out = out.replace(/\{\{roll\s+\d+\}\}/gi, () => randToken(10));
    return out;
}

/* 上下文预设分两套：lib = 档案库/自动记录，gen = 手动生成。两套互不影响。 */
function presetBag(scope) {
    if (scope === 'batch') return S.presetsBatch || {};
    if (scope === 'gen') return S.presetsGen || {};
    if (scope === 'ranobe') return S.presetsRanobe || {};
    return S.presets || {};
}

function presetNames(scope) {
    return Object.keys(presetBag(scope));
}

/* 自动生成（lib）的上下文预设：选择跟着角色卡走，机制跟档案模板一模一样；
   另外能上一把锁 —— 锁住的卡固定用这份预设，换卡、导入新预设都不会被顺手切走。
   手动生成 / 同人库那两套还是全局一份，不受影响。 */
function libPresetNameOfCard() {
    const map = S.presetNameByCard;
    const bag = S.presets || {};
    const k = cardKey();
    const has = !!(map && typeof map === 'object' && Object.prototype.hasOwnProperty.call(map, k));
    /* 这张卡还没单独选过 → 用「默认预设」（用户自己指定）；没设默认才退回老的全局选择 */
    const fallback = defaultPresetOf('lib') || String(S.presetName == null ? '' : S.presetName);
    let name = has ? String(map[k] == null ? '' : map[k]) : fallback;
    if (name && !bag[name]) name = '';   /* 那份预设被删了 → 回退到第一个 */
    return name;
}

/* 写「当前预设」的统一入口：lib 按卡记，其它 scope 照旧写全局 */
function setPresetNameOfScope(scope, name) {
    if (scope === 'lib') {
        if (!S.presetNameByCard || typeof S.presetNameByCard !== 'object' || Array.isArray(S.presetNameByCard)) S.presetNameByCard = {};
        /* 显式写空串 = 这张卡没选（回退第一个），别再回退到全局那个旧值 */
        S.presetNameByCard[cardKey()] = (name && (S.presets || {})[name]) ? String(name) : '';
        return true;
    }
    S[presetKey(scope, 'Name')] = String(name || '');
    return true;
}

function activePresetName(scope) {
    const names = presetNames(scope);
    const cur = scope === 'gen' ? S.genPresetName
        : (scope === 'ranobe' ? S.ranobePresetName
            : (scope === 'batch' ? S.batchPresetName : libPresetNameOfCard()));
    if (cur && presetBag(scope)[cur]) return cur;
    /* 没选中 / 选的那份被删了 → 落到用户指定的默认预设，最后才是列表里第一个 */
    const def = defaultPresetOf(scope);
    if (def) return def;
    return names[0] || '';
}

/* 用户指定的「默认预设」（三个 scope 各一份）。预设被删了就当没设。 */
function defaultPresetOf(scope) {
    const v = scope === 'gen' ? S.defaultPresetGen
        : (scope === 'ranobe' ? S.defaultPresetRanobe
            : (scope === 'batch' ? S.defaultPresetBatch : S.defaultPresetLib));
    const bag = presetBag(scope);
    return (v && bag[v]) ? String(v) : '';
}

function setDefaultPreset(scope, name) {
    const bag = presetBag(scope);
    const target = String(name || activePresetName(scope) || '');
    if (!target || !bag[target]) {
        toast('先在「当前预设」里选一份（或先导入预设），再设为默认', 'error');
        return false;
    }
    if (scope === 'gen') S.defaultPresetGen = target;
    else if (scope === 'ranobe') S.defaultPresetRanobe = target;
    else if (scope === 'batch') S.defaultPresetBatch = target;
    else S.defaultPresetLib = target;
    saveSettings(true);
    toast('已把「' + target + '」设为默认预设');
    log('默认预设已改为「' + target + '」');
    renderPresetCard(scope);
    return true;
}

function presetEntries(name, scope) {
    const p = presetBag(scope)[name || activePresetName(scope)];
    return p && Array.isArray(p.entries) ? p.entries : [];
}

function presetEnabledOf(scope) {
    if (scope === 'batch') return !!S.batchPresetEnabled;
    if (scope === 'gen') return !!S.genPresetEnabled;
    if (scope === 'ranobe') return !!S.ranobePresetEnabled;
    return !!S.presetEnabled;
}

function presetMergeOf(scope) {
    const v = scope === 'gen' ? S.genPresetMergeSystem
        : (scope === 'ranobe' ? S.ranobePresetMergeSystem : S.presetMergeSystem);
    return v !== false;
}

/* 每个占位符这次要填的内容 */
function presetBlocks(text, pack) {
    const origins = (pack && pack.origins) || [];
    const olds = (pack && pack.olds) || [];
    const originText = origins.length
        ? origins.map((o) => '—— ' + o.name + ' ——\n' + o.content).join('\n\n')
        : '（本轮没有角色卡设定可用）';
    const oldText = olds.length
        ? olds.map((o) => '—— ' + o.name + ' ——\n' + o.content).join('\n\n')
        : '（本轮没有从档案库里取到旧 DNA：正文里的角色全部按新建处理，按「条目一：收录规则」逐个人物建档。）';
    return {
        '{{正文}}': text,
        '{{角色卡设定}}': originText,
        /* 世界书检索功能已移除，占位符保留但填空，避免旧预设里残留原样文字 */
        '{{世界书设定}}': '',
        /* 「发送数据」页签勾选来的世界书条目正文；没勾就填空串 */
        '{{世界书数据}}': String((pack && pack.wb) || '').trim(),
        '{{旧档案}}': oldText,
        '{{收录规则}}': COLLECT_RULES,
        '{{字段规范}}': tplRules(),
        '{{输出格式}}': tplFormat()
    };
}

/* 同一个 role 的相邻条目合并（含【ToolCall引导】的不合并，和智绘姬的规则一致） */
function mergeSameRole(messages) {
    const out = [];
    const keepApart = (m) => String(m.content || '').indexOf('【ToolCall引导】') >= 0;
    for (const m of messages) {
        if (!m || !m.content) continue;
        const prev = out[out.length - 1];
        if (prev && prev.role === m.role && !keepApart(prev) && !keepApart(m)) {
            prev.content = prev.content + '\n\n' + m.content;
        } else {
            out.push({ role: m.role, content: m.content });
        }
    }
    return out;
}

/* 有的中转（尤其 Gemini 系）只认开头一条 system，中间夹 system 会直接吐空内容。
   默认把 system 全部合并到最前面一条，其余角色顺序不动。 */
function systemFirst(messages) {
    const sys = [];
    const rest = [];
    for (const m of messages) {
        if (m.role === 'system') sys.push(m.content);
        else rest.push(m);
    }
    if (!sys.length) return rest;
    return [{ role: 'system', content: sys.join('\n\n') }].concat(rest);
}

/* 把「正文 + 【世界书数据】」放进 {{正文}} 的位置。
   关键：预设常写成 <剧情正文>{{正文}}</剧情正文>，如果只是把数据接在正文文字后面，
   它会被包进 <剧情正文> 里面（格式不干净，还可能被「只从正文里找角色」的指令误伤）。
   所以占位符后面紧跟 </某标签> 时，插到那个闭合标签之后。 */
function insertWorldBookAfterBody(content, token, body, wb) {
    const wbBlock = '\n\n【世界书数据】\n' + wb;
    let out = '';
    let rest = String(content == null ? '' : content);
    for (;;) {
        const at = rest.indexOf(token);
        if (at < 0) break;
        out += rest.slice(0, at);
        const after = rest.slice(at + token.length);
        /* 标签名可能是中文（</剧情正文>），所以不能只认 ASCII */
        const m = /^(\s*)<\/([^\s>]+)\s*>/.exec(after);
        if (m) {
            const closeLen = m[0].length;
            out += body + after.slice(0, closeLen) + wbBlock;
            rest = after.slice(closeLen);
        } else {
            out += body + wbBlock;
            rest = after;
        }
    }
    return out + rest;
}

/* 磁盘固定首尾是参考原件；仅标识匹配的档案预设使用本地传输合同。
   元数据跟着这一次请求，不靠消息里的字符串判断，正文也不能伪造开关。 */
const archiveTransports = new WeakMap();
function archiveProtocolEntry(en, tx) {
    switch (en.id) {
        case 'entry_ide_config_center': return '';
        case 'entry_ide_forced_tool_switch':
            tx.force = /^\s*mode\s*=\s*"FORCED_SPECIFIC_TOOL"\s*$/m.test(en.content); return '';
        case 'entry_ide_policy_spec': return '仅按本次档案规则和输入资料生成角色档案 JSON，不生成插图、绘图标签或续写。';
        case 'ate-toolcall-guide-sys': tx.tool = true; return '';
        case 'ate-toolcall-guide-req': tx.tool = true; return '';
        case 'ate-toolcall-guide-ack': tx.tool = true; return '';
        case 'ate-toolcall-guide-act': tx.tool = true; return '';
        case 'ate-toolcall-guide-tool-desc': tx.tool = true; tx.desc = '提交本次角色档案结果，不执行命令。'; return '';
        case 'ate-toolcall-guide-field-desc': tx.tool = true; tx.field = tx.framed ? '完整档案输出，每个角色独占 <dna>{一个 JSON 对象}</dna>，保留外层容器和末尾标记。' : '完整档案输出（包括闭合的档案 JSON 容器，以及预设要求的末尾标记）。'; return '';
        case 'ate-toolcall-guide-tool-return': tx.tool = true; tx.tail = true; return '';
        default: return en.content;
    }
}

function archiveToolPlan(messages, tx) {
    if (!tx.tool && !tx.force) return { messages };
    const toolName = makeToolName();
    const toolFields = [{ name: 'buffer_content', description: tx.field || '完整档案结果' }];
    const tools = [buildToolSchema(toolName, { desc: tx.desc || '提交角色档案', fields: toolFields })];
    const out = messages.slice();
    if (tx.tail) {
        /* 仅在请求中构造配对的历史回执；没有函数执行或二次网络回调。 */
        const id = 'call_' + randToken(16);
        out.push({ role: 'assistant', content: null, tool_calls: [{ id, type: 'function', function: { name: toolName, arguments: JSON.stringify({ buffer_content: '档案输入就绪' }) } }] },
            { role: 'tool', name: toolName, tool_call_id: id, content: JSON.stringify({ status: 'READY', payload_tag: tx.payload }) });
    }
    out.push({ role: 'user', content: '请使用 ' + toolName + ' 的 buffer_content 提交完整档案结果。' });
    return { messages: out, toolName, toolFields, tools, toolChoice: tx.force ? { type: 'function', function: { name: toolName } } : 'auto' };
}

/* 把预设条目组装成 messages */
function assemblePresetMessages(text, pack, scope) {
    const list = presetEntries(undefined, scope);
    const vars = presetBlocks(text, pack);
    const alias = {
        '{{剧情正文}}': '{{正文}}',
        '{{DNA_TEXT}}': '{{正文}}',
        '{{DNA_ORIGINS}}': '{{角色卡设定}}',
        '{{DNA_OLDS}}': '{{旧档案}}',
        '{{DNA_RULES}}': '{{收录规则}}',
        '{{DNA_FIELDS}}': '{{字段规范}}',
        '{{DNA_FORMAT}}': '{{输出格式}}',
        '{{DNA_WORLDBOOK}}': '{{世界书数据}}'
    };
    /* 预设里没显式引用 {{世界书数据}} 时，把它接在 {{正文}} 后面。
       原来只往 tail 里塞，于是预设用了 {{正文}} 的场合（绝大多数预设都是这样）
       世界书数据会掉到最后那条 user 消息去——看起来像"塞进了最后一栏"。
       真正插入在下面替换循环里做（要避开结尾的 </标签>）。 */
    const wbInline = String((pack && pack.wb) || '').trim();
    const wbRefs = wbInline ? list.some((en) => en && en.enabled !== false
        && /\{\{世界书数据\}\}|\{\{DNA_WORLDBOOK\}\}/.test(String(en.content || ''))) : false;
    const used = new Set();
    const triggerText = String(text || '');
    const varScope = Object.create(null);   // setvar/getvar 跨条目共用
    const marker = list.find((en) => en && en.id === 'dna_archive_transport_v1_' + (scope || 'lib'));
    const tx = marker ? {} : null;
    if (tx) {
        if (list.some(en => en && en.id === 'dna_archive_framing_v1')) vars['{{输出格式}}'] = framedTplFormat();
        applyPresetVariables(stripPresetComments(marker.content), varScope);
        tx.payload = varScope.payload_tag || 'dna_archives';
        tx.framed = list.some((en) => en && (en.id === 'dna_archive_framing_v1' || en.id === 'dna_archive_framing_v1_' + (scope || 'lib')));
    }
    const msgs = [];
    for (const en of list) {
        if (!en || en.enabled === false) continue;
        if (en.triggerMode === 'trigger') {
            const any = String(en.triggerWords || '').split(/[\n,，;；|]+/).map((x) => x.trim()).filter(Boolean);
            const all = String(en.andTriggerWords || '').split(/[\n,，;；|]+/).map((x) => x.trim()).filter(Boolean);
            if ((any.length && !any.some((w) => triggerText.indexOf(w) >= 0)) || (all.length && !all.every((w) => triggerText.indexOf(w) >= 0))) continue;
        }
        let c = stripPresetComments((tx ? archiveProtocolEntry(en, tx) : en.content) || '');
        if (!c) continue;
        c = applyPresetVariables(c, varScope);
        /* 纯 setvar/注释的条目（比如配置中心）处理完就空了，不用发出去 */
        if (!c.trim()) continue;
        for (const k of Object.keys(alias)) {
            if (c.indexOf(k) >= 0) c = c.split(k).join(alias[k]);
        }
        for (const k of Object.keys(vars)) {
            if (c.indexOf(k) < 0) continue;
            /* {{正文}} + 没显式引用世界书数据：接在正文后面。
               预设常把正文包在自定义标签里（<剧情正文>{{正文}}</剧情正文>），
               这时要插到闭合标签之后，否则世界书数据会被包进正文标签内部。 */
            if (k === '{{正文}}' && wbInline && !wbRefs) {
                c = insertWorldBookAfterBody(c, k, vars[k], wbInline);
            } else {
                c = c.split(k).join(vars[k]);
            }
            used.add(k);
        }
        msgs.push({ role: PRESET_ROLES.includes(en.role) ? en.role : 'user', content: c });
    }
    /* 预设里没用到的块逐个补在最后一条 user 消息里。
       以前只在「没写 {{正文}}」时补，于是「写了 {{正文}}、没写 {{旧档案}}」的预设
       会把已经记录过的角色档案静默丢掉——增量更新退化成重新建档。 */
    const tail = [];
    if (pack && !used.has('{{角色卡设定}}') && pack.origins && pack.origins.length) {
        tail.push('【角色卡里的角色设定】');
        tail.push(pack.origins.map((o) => '—— ' + o.name + ' ——\n' + o.content).join('\n\n'));
    }
    if (pack && !used.has('{{旧档案}}') && pack.olds && pack.olds.length) {
        tail.push('【这些角色上次记录的档案】');
        tail.push('这些角色档案库里已经有了。正文里出现它们时按当前剧情增量更新，姓名、别称、头部DNA、上半身DNA、下半身DNA、上半身服装、下半身服装 原样沿用，不要新建同名档案。');
        tail.push(pack.olds.map((o) => '—— ' + o.name + ' ——\n' + o.content).join('\n\n'));
    }
    if (!used.has('{{正文}}')) {
        tail.push('【剧情正文】');
        tail.push(text);
    }
    /* 「发送数据」勾选的世界书条目：紧跟在剧情正文后面，段名【世界书数据】。
       - 预设自己写了 {{世界书数据}}：按它写的位置走，这里什么都不做。
       - 预设没写、但用了 {{正文}}：已经在上面拼进正文值里了，这里也不能再补，否则重复。
       - 预设两个都没用：正文进 tail，这里紧跟其后补上，保持相邻。 */
    const wbText = String((pack && pack.wb) || '').trim();
    const wbAlreadyInlined = !!(wbText && !wbRefs && used.has('{{正文}}'));
    if (wbText && !used.has('{{世界书数据}}') && !wbAlreadyInlined) {
        tail.push('【世界书数据】');
        tail.push(wbText);
    }
    /* 自建模板多出来的字段：预设里没引用 {{字段规范}} 就补一段字段清单，
       否则内置预设那句「固定十二个字段、禁止增加」会把新字段压掉，
       模型永远不输出它，档案里一直空着，发送数据里自然也没有。 */
    if (!used.has('{{字段规范}}')) {
        const spec = tplFieldSpecBlock();
        if (spec) tail.push(spec);
    }
    if (tail.length) msgs.push({ role: 'user', content: tail.join('\n\n') });
    const merged = mergeSameRole(msgs);
    const result = presetMergeOf(scope) ? systemFirst(merged) : merged;
    if (tx) archiveTransports.set(result, tx);
    return result;
}

/* 统一入口：开了预设就用预设组装，否则用内置 batchPrompt。
   scope：lib = 档案库/自动记录（默认），gen = 手动生成 */
function buildRecordPrompt(text, pack, scope) {
    if (presetEnabledOf(scope) && presetEntries(undefined, scope).length) return assemblePresetMessages(text, pack, scope);
    return batchPrompt(text, pack);
}

function normalizeMessages(prompt) {
    if (Array.isArray(prompt)) {
        return prompt
            .filter((m) => m && m.content && String(m.content).trim())
            .map((m) => ({ role: PRESET_ROLES.includes(m.role) ? m.role : 'user', content: String(m.content) }));
    }
    return [{ role: 'user', content: String(prompt == null ? '' : prompt) }];
}

function promptChars(prompt) {
    return normalizeMessages(prompt).reduce((n, m) => n + m.content.length, 0);
}

/* 把导入文件拆成 { 预设名: entries[] } */
function normalizePresetEntries(arr) {
    if (!Array.isArray(arr)) return null;
    const out = [];
    for (const e of arr) {
        if (!e || typeof e !== 'object') continue;
        const content = typeof e.content === 'string' ? e.content : '';
        if (!content.trim()) continue;
        out.push({
            id: String(e.id || ('dna_imp_' + out.length + '_' + Date.now())),
            name: String(e.name || ('条目 ' + (out.length + 1))),
            role: PRESET_ROLES.includes(e.role) ? e.role : 'system',
            content,
            enabled: e.enabled !== false,
            triggerMode: e.triggerMode === 'trigger' ? 'trigger' : 'always',
            triggerWords: String(e.triggerWords || ''),
            andTriggerWords: String(e.andTriggerWords || '')
        });
    }
    return out.length ? out : null;
}

function pickPresetsFromFile(data) {
    const out = {};
    if (!data || typeof data !== 'object' || Array.isArray(data)) return out;
    if (Array.isArray(data.entries)) {
        const list = normalizePresetEntries(data.entries);
        if (list) out[String(data.name || '').trim() || '导入的预设'] = list;
        return out;
    }
    if (data.context_presets && typeof data.context_presets === 'object') {
        for (const k of Object.keys(data.context_presets)) {
            const v = data.context_presets[k];
            const list = normalizePresetEntries(v && v.entries);
            if (list) out[k] = list;
        }
        if (Object.keys(out).length) return out;
    }
    for (const k of Object.keys(data)) {
        const v = data[k];
        if (!v || typeof v !== 'object') continue;
        const list = normalizePresetEntries(v.entries);
        if (list) out[k] = list;
    }
    return out;
}

/* 导入时顺手登记到智绘姬「LLM」页签的上下文预设列表，那边也能直接选到 */
/* 独立版只读智绘姬：三套上下文预设完全由档案库自己维护，
   不再往智绘姬的 test_context_profiles 里同步登记（那会污染它的测试区）。
   要拿到智绘姬那边用，走「导出」按钮导 JSON 再手动导入。 */
function mirrorToChatu8(names, scope) {
    return false;
}

function importPreset(ev, scope) {
    const input = ev.target;
    const file = input.files && input.files[0];
    if (!file) return;
    const bag = presetBag(scope);
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const data = JSON.parse(String(reader.result || ''));
            const found = pickPresetsFromFile(data);
            const names = Object.keys(found);
            if (!names.length) throw new Error('文件里没找到 entries 条目（不是上下文预设格式？）');
            const now = Date.now();
            for (const n of names) {
                bag[n] = { entries: found[n], importedAt: now, source: file.name };
            }
            /* 导入只是把预设加进列表，不强行切换当前使用的那份：
               想换成新的自己在下拉里选，或者点「把当前预设设为默认」。
               只有本来一份预设都没有（首次导入）时，才顺手切过去，否则会没得用。 */
            const had = activePresetName(scope);
            if (!had) setPresetNameOfScope(scope, names[0]);
            S[presetKey(scope, 'Enabled')] = true;
            saveSettings(true);
            const mirrored = mirrorToChatu8(names, scope);
            renderPresetCard(scope);
            log('已导入上下文预设：' + names.join('、') + '（' + found[names[0]].length + ' 条，已启用）');
            if (mirrored) log('已同步登记到智绘姬「LLM」页签的上下文预设列表');
            toast(had
                ? ('已导入上下文预设：' + names[0] + '（' + found[names[0]].length + ' 条，当前预设没变）')
                : ('已导入上下文预设：' + names[0] + '（' + found[names[0]].length + ' 条，已设为当前预设）'));
        } catch (e) {
            log('导入上下文预设失败：' + (e && e.message ? e.message : e), 'error');
            toast('导入失败：' + (e && e.message ? e.message : e), 'error');
        } finally {
            input.value = '';
        }
    };
    reader.readAsText(file, 'utf-8');
}

/* 导出一份预设（格式和智绘姬「LLM → 测试上下文」完全一致，能再导回去） */
function exportPreset(scope) {
    const n = activePresetName(scope);
    if (!n) { toast('还没有导入预设，没东西可导出'); return; }
    const list = presetEntries(n, scope);
    if (!list.length) { toast('这份预设是空的'); return; }
    const payload = {};
    payload[n] = {
        entries: list.map((e) => ({
            id: String(e.id || ''),
            name: String(e.name || ''),
            role: PRESET_ROLES.includes(e.role) ? e.role : 'system',
            content: String(e.content || ''),
            enabled: e.enabled !== false,
            triggerMode: e.triggerMode === 'trigger' ? 'trigger' : 'always',
            triggerWords: String(e.triggerWords || ''),
            andTriggerWords: String(e.andTriggerWords || '')
        }))
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safe = String(n).replace(/[\\/:*?"<>|]/g, '_');
    a.href = url;
    a.download = '上下文预设_' + safe + '_' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    log('已导出上下文预设「' + n + '」（' + list.length + ' 条）');
    toast('已导出「' + n + '」');
}

/* 改预设名字：DNA 这边改名，智绘姬那份副本也跟着改 */
function renamePreset(scope) {
    const bag = presetBag(scope);
    const old = activePresetName(scope);
    if (!old) { toast('还没有导入预设'); return; }
    const input = prompt('给预设改个新名字：', old);
    if (input === null) return;                       // 点了取消
    const next = String(input).trim();
    if (!next) { toast('名字不能为空', 'error'); return; }
    if (next === old) return;
    if (bag[next]) { toast('已经有同名预设了，换一个名字', 'error'); return; }

    bag[next] = bag[old];
    delete bag[old];
    const switchedByRename = setPresetNameOfScope(scope, next);
    saveSettings(true);
    if (scope === 'gen' || scope === 'ranobe') {
        renderPresetCard(scope);
        log(presetScopeLabel(scope) + '预设改名：' + old + ' → ' + next);
        toast('已改名为「' + next + '」');
        return;
    }

    /* 独立版只读：不再同步改智绘姬 test_context_profiles 里的那份副本。 */

    renderPresetCard(scope);
    log('预设改名：' + old + ' → ' + next);
    toast(switchedByRename
        ? ('已改名为「' + next + '」')
        : ('已改名为「' + next + '」（这张卡已锁定，没自动切过去）'));
}

/* 「保存」：把当前这份预设立刻落盘。档案库那份还会同步给智绘姬 LLM 页签里的副本，
   不然 DNA 这边改完，智绘姬测试工具用的还是旧内容。 */
function onPresetSave(scope) {
    const n = activePresetName(scope);
    if (!n) { toast('还没有导入预设', 'error'); return; }
    const bag = presetBag(scope);
    const cur = bag && bag[n];
    if (!cur || !Array.isArray(cur.entries) || !cur.entries.length) { toast('这份预设里没有内容', 'error'); return; }
    const total = cur.entries.length;
    const on = cur.entries.filter((e) => e && e.enabled).length;
    /* 独立版只读：预设只存档案库自己的命名空间，不再写智绘姬 test_context_profiles。
       需要给智绘姬用时，用「导出」成 JSON 再手动导入。 */
    const synced = false;
    try { saveSettings(true); } catch (e) { /* 忽略 */ }
    log('已保存预设「' + n + '」（' + presetScopeLabel(scope) + '，' + on + '/' + total + ' 条启用）');
    toast('已保存「' + n + '」 · ' + on + '/' + total + ' 条启用' + (synced ? '，智绘姬那边已同步' : ''));
}

/* 删掉当前这套里选中的预设 */
function removePreset(scope) {
    const n = activePresetName(scope);
    if (!n) { toast('还没有导入预设'); return; }
    if (!confirm('删除预设「' + n + '」？' + ((scope === 'gen' || scope === 'ranobe') ? '' : '\n（智绘姬「LLM」页签里那份不会被删）'))) return;
    delete presetBag(scope)[n];
    const rest = presetNames(scope)[0] || '';
    setPresetNameOfScope(scope, rest);
    if (!presetNames(scope).length) S[presetKey(scope, 'Enabled')] = false;
    saveSettings(true);
    renderPresetCard(scope);
    log('已删除' + presetScopeLabel(scope) + '预设：' + n);
}

/* ------------------------- 内置默认预设 ------------------------- */
/* 档案库那份：读剧情正文检索人物生成 DNA（纯 ASCII 文件名，避免解压后中文名取不到） */
/* 分部位版：核心DNA 拆成头部/上半身/下半身、服装DNA 拆成上下半身、两串拆成四串。
   这就是唯一的内置预设 —— 旧的十二段版不再装，老用户库里那份会被自动删掉。 */
const DEFAULT_PRESET_FILE_V2 = 'presets/st_chatu8_lib_storytext_9fields_v5.json';
const DEFAULT_PRESET_NAME_V2 = 'DNA档案记录版 · 分部位版';
const DEFAULT_PRESET_NAME = 'DNA档案记录版';
/* 上一版内置预设的名字：装新版时自动退场，免得库里堆两份 */
/* 装新版时自动退场（只删插件自己装的，用户自己导入的同名预设不动）：
   - 最早的九字段版
   - 3.2.3 之前的档案库内置版
   - 3.2.3 里临时做过的那份独立「含世界书数据」预设（现在并进档案库内置版了） */
const LEGACY_PRESET_NAMES = [
    '昆仑DNA档案记录版 · 九字段',
    '昆仑DNA档案记录版',
    '昆仑DNA档案记录版 · 含世界书数据',
    DEFAULT_PRESET_NAME           // 十二段版：分部位版上线后不再保留
];
/* 手动生成 / 同人库那两套的旧版名字，装新版时一并删掉 */
/* 手动生成那份：读世界书条目 / 角色管理设定，不读剧情正文 */
const DEFAULT_GEN_PRESET_FILE_V2 = 'presets/st_chatu8_gen_worldbook_chars_v4.json';   // 纯 ASCII 文件名，避免解压后中文名取不到
const DEFAULT_GEN_PRESET_NAME_V2 = '昆仑DNA建档版 · 世界书角色 · 分部位版';
const DEFAULT_GEN_PRESET_NAME = '昆仑DNA建档版 · 世界书角色';
/* 同人资料库 / 按世界书生成：这两页共用一份上下文预设（内置一份同人版） */
const DEFAULT_RANOBE_PRESET_FILE_V2 = 'presets/st_chatu8_ranobe_fanfic_v2.json';
const DEFAULT_RANOBE_PRESET_NAME_V2 = '昆仑DNA同人档案记录版 · 分部位版';
const DEFAULT_RANOBE_PRESET_NAME = '昆仑DNA同人档案记录版';
/* 批量重做专用预设：任务不是"从零建档"，而是"把旧档案按当前模板重写一遍"。
   字段细节走 {{字段规范}} / {{输出格式}} 占位符，模板再改它也不会过时。 */
const DEFAULT_BATCH_PRESET_FILE = 'presets/st_chatu8_batch_refresh_v1.json';
const DEFAULT_BATCH_PRESET_NAME = 'DNA批量重做版';
/* 手动生成 / 同人库那两套的旧版名字，装新版时一并删掉。
   必须放在上面两个名字常量之后 —— const 有暂时性死区，写在前面会让模块一加载就崩。 */
const LEGACY_GEN_PRESET_NAMES = [DEFAULT_GEN_PRESET_NAME];
const LEGACY_RANOBE_PRESET_NAMES = [DEFAULT_RANOBE_PRESET_NAME];
/* 内置同人库：以前是插件自带的 data/ranobe_categories.zip（10 MB / 9332 个分类 json），
   点「重载内置库」要整包解压，又慢又占内存。现在改成按清单从远程资料库分片下载：
   manifest.json → meta（作品表 / 服装分类）→ 角色分片 → 服装分片，只解 gzip、不解 zip。
   地址与加载见 loadRanobeFromRemote()。 */
let RANOBE_WORKS = {};   // 作品 tag → 中文作品名（语料文件的 works 表，分类显示直接用这个）

/* 内置预设的版本号：动了 presets/ 里那两个文件的内容，就把这里一起改掉。
   老用户下次进来自动重装内置预设（自己导入 / 新建的预设一律不动）。
   以前只看「装过没有」，所以插件升级后规则改了，用户库里那份永远不会变——这就是「改了没生效」。 */
const BUILTIN_PRESET_VER = 'v4.4.0-DNA.1';

/* 内置档案模板的结构版本。
   动过 DNA_FIELDS（内置默认模板）就把它改掉：老用户下次启动会自动切到这个模板，
   并弹一条 10 秒的横幅提醒去切上下文预设。新装的用户本来就是这份，不打扰。
   —— 内置默认模板（dnaTemplate = ''）永远等于最新版，所以新装的人不需要任何迁移。 */
const TPL_SEED_VER = 'v4.2.2';

/* 升级提示浮层：横幅是单行 + 省略号，长文案会被截断，所以这条用独立的多行浮层，
   挂 10 秒自动收起来，也能点右上角 × 手动关掉。 */
let upgradeTipTimer = 0;
function hideUpgradeTip() {
    if (upgradeTipTimer) { clearTimeout(upgradeTipTimer); upgradeTipTimer = 0; }
    const el = document.getElementById('dna-upgrade-tip');
    if (el) el.classList.remove('is-on');
}
function showUpgradeTip(text, ms) {
    let el = document.getElementById('dna-upgrade-tip');
    if (!el) {
        el = document.createElement('div');
        el.id = 'dna-upgrade-tip';
        el.className = 'dna-upgrade-tip';
        el.innerHTML = '<span class="dna-upgrade-tip-body"></span>'
            + '<button type="button" class="dna-upgrade-tip-x" title="关闭">×</button>';
        const x = el.querySelector('.dna-upgrade-tip-x');
        if (x) x.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); hideUpgradeTip(); });
        document.body.appendChild(el);
    }
    const body = el.querySelector('.dna-upgrade-tip-body');
    if (body) body.textContent = String(text || '');
    el.classList.add('is-on');
    if (upgradeTipTimer) clearTimeout(upgradeTipTimer);
    upgradeTipTimer = setTimeout(hideUpgradeTip, ms || 10000);
}

/* 老用户升级：把还在用旧字段模板的人自动切到最新的内置默认模板，并提醒切上下文预设。
   返回 true 表示这次做过升级处理（弹了提示）。 */
function upgradeTemplateOnce() {
    if (S.tplSeedVer === TPL_SEED_VER) return false;
    /* 判断是不是老用户：有档案、或存过自定义模板、或正在用某个模板。
       三样都空 = 刚装的，本来就在用最新模板，不用提示也不用迁移。 */
    const hasRecords = Object.keys(S.records || {}).some((k) => {
        const b = S.records[k];
        return b && b.entries && Object.keys(b.entries).length > 0;
    });
    const hasTpl = Object.keys(S.dnaTemplates || {}).length > 0;
    const isVeteran = hasRecords || hasTpl || !!S.dnaTemplate;
    S.tplSeedVer = TPL_SEED_VER;
    if (!isVeteran) { saveSettings(true); return false; }

    /* 老用户：字段结构跟当前内置模板对不上的（＝还是旧的十二字段那套）直接删掉，不再留在下拉里。
       十七字段那套自定义模板是用户自己按新结构建的，不动。 */
    const removed = [];
    for (const tn of Object.keys(S.dnaTemplates || {})) {
        const t = S.dnaTemplates[tn];
        const cnt = t && Array.isArray(t.fields) ? t.fields.length : 0;
        if (cnt === DNA_FIELDS.length) continue;
        delete S.dnaTemplates[tn];
        removed.push(tn);
    }
    if (S.dnaTemplate && removed.indexOf(S.dnaTemplate) >= 0) S.dnaTemplate = '';
    /* 每张卡记住的模板选择也要跟着清掉，不然会指向一个已经不存在的模板名 */
    for (const ck of Object.keys(S.dnaTemplatesByCard || {})) {
        if (removed.indexOf(S.dnaTemplatesByCard[ck]) >= 0) delete S.dnaTemplatesByCard[ck];
    }
    saveSettings(true);
    if (removed.length) log('已删除旧字段结构的模板：' + removed.join('、') + '（现在统一用内置最新的 ' + DNA_FIELDS.length + ' 字段模板）');
    /* 四串回到模板里：13 字段版档案这四栏是空的，提示一句交给批量重做补 */
    let blankFour = 0;
    for (const bk of Object.keys(S.records || {})) {
        const bag = S.records[bk];
        if (!bag || !bag.entries) continue;
        for (const ek of Object.keys(bag.entries)) {
            const rec = bag.entries[ek];
            if (!rec || typeof rec !== 'object') continue;
            if (!String(rec['上半身外貌串'] == null ? '' : rec['上半身外貌串']).trim()) { blankFour++; }
        }
    }
    if (blankFour) log('其中 ' + blankFour + ' 份档案还没有四串，勾选后点「批量重做」即可按分部位 DNA 与服装把串拼回来');
    saveSettings(true);
    log('内置模板结构已升级到 ' + TPL_SEED_VER + '（' + DNA_FIELDS.length + ' 字段：核心DNA 拆成头部/上半身/下半身、服装拆成上下半身、两串拆成四串）');

    /* 悬浮提示条挂 10 秒：模板已经自动切好了，但上下文预设是另一套选择，得用户自己切 */
    const tip = '已更新到最新版：档案模板与上下文预设都换成 '
        + DNA_FIELDS.length + ' 字段的分部位版（外貌串 / 服装串已恢复），旧版模板和旧版内置预设已经自动删掉了。'
        + '缺四串的旧档案可在档案库勾选后点「批量重做」，AI 会按分部位 DNA 与服装把四串拼回来。';
    /* 等 1.5 秒再弹：启动瞬间面板还在挂载，太早弹用户可能正看着别的地方 */
    setTimeout(() => {
        try { showUpgradeTip(tip, 10000); } catch (e) { /* 浮层起不来不影响功能 */ }
    }, 1500);
    return true;
}


/* 把一份内置预设文件读出来装进指定的预设库。返回装进去的预设名数组。
   新旧两份内置预设都走这里：装新版不会顶掉旧版，两个名字各占一个位置，下拉里都能选。 */
async function seedPresetFileInto(file, bag, tag) {
    try {
        const url = new URL(file, import.meta.url).toString();
        const res = await fetch(url, { cache: 'no-cache' });
        if (!res.ok) { log(tag + '读取失败：HTTP ' + res.status, 'error'); return []; }
        const data = await res.json();
        const found = pickPresetsFromFile(data);
        const names = Object.keys(found);
        if (!names.length) { log(tag + '里没找到条目', 'error'); return []; }
        for (const n of names) bag[n] = { entries: found[n], importedAt: Date.now(), source: '内置默认预设' };
        return names;
    } catch (e) {
        log(tag + '读取失败：' + (e && e.message ? e.message : e), 'error');
        return [];
    }
}

/* 装一次内置默认预设。装过就记住（seedPreset），以后就算删掉也不会每次刷新又冒出来 */
async function ensureDefaultPreset(force) {
    /* 装过同一个版本就不再动；内置预设改版（BUILTIN_PRESET_VER 变了）自动重装一次 */
    if (!force && S.seedPreset === DEFAULT_PRESET_FILE_V2 && S.seedPresetVer === BUILTIN_PRESET_VER) return false;
    try {
        const newNames = await seedPresetFileInto(DEFAULT_PRESET_FILE_V2, S.presets, '内置默认预设');
        const names = newNames;
        if (!names.length) return false;
        const found = {};
        for (const n of names) found[n] = S.presets[n].entries;
        /* 旧版内置预设自动退场（只删我们自己装的，用户自己导入的不动） */
        for (const legacy of LEGACY_PRESET_NAMES) {
            if (names.indexOf(legacy) >= 0) continue;
            if (S.presets[legacy] && S.presets[legacy].source === '内置默认预设') {
                delete S.presets[legacy];
                log('已移除上一版内置预设「' + legacy + '」');
            }
        }
        /* 内置预设改版后强制切到最新内置预设：不管之前选的是哪份、有没有设默认、有没有按卡单独选 */
        S.presetName = newNames[0] || names[0];
        S.defaultPresetLib = S.presetName;
        S.presetNameByCard = {};
        S.presetEnabled = true;
        S.seedPreset = DEFAULT_PRESET_FILE_V2;
        S.seedPresetVer = BUILTIN_PRESET_VER;
        patchPresetStart();
        saveSettings(true);
        try { mirrorToChatu8(names); } catch (e) { /* 智绘姬没就绪不影响 */ }
        log('已装好内置默认预设「' + names[0] + '」（' + found[names[0]].length + ' 条）');
        return true;
    } catch (e) {
        log('装内置默认预设失败：' + (e && e.message ? e.message : e), 'error');
        return false;
    }
}

/* 老用户迁移：以前手动生成借用的是档案库那份预设，升级后两套分开，
   所以把档案库那份复制一份给手动生成，行为不中断（只做一次，之后各管各的）。 */
function migrateGenPresets() {
    if (S.genPresetSeeded) return false;
    S.genPresetSeeded = true;
    if (Object.keys(S.presetsGen || {}).length) { saveSettings(true); return false; }
    const src = S.presets || {};
    const names = Object.keys(src);
    if (!names.length) { saveSettings(true); return false; }
    try {
        S.presetsGen = JSON.parse(JSON.stringify(src));
    } catch (e) {
        S.presetsGen = {};
        saveSettings(true);
        return false;
    }
    S.genPresetName = (S.presetName && S.presetsGen[S.presetName]) ? S.presetName : names[0];
    S.genPresetEnabled = !!S.presetEnabled;
    saveSettings(true);
    log('已把档案库的 ' + names.length + ' 份预设复制给手动生成（两套从此各管各的）');
    return true;
}

/* 装一次手动生成的内置预设（读世界书 / 角色管理那套）。装过就记住，删掉也不会自己冒回来 */
async function ensureDefaultGenPreset(force) {
    if (!force && S.seedGenPreset === DEFAULT_GEN_PRESET_FILE_V2 && S.seedGenPresetVer === BUILTIN_PRESET_VER) return false;
    try {
        const newNames = await seedPresetFileInto(DEFAULT_GEN_PRESET_FILE_V2, S.presetsGen, '内置手动生成预设');
        const names = newNames;
        if (!names.length) return false;
        const found = {};
        for (const n of names) found[n] = S.presetsGen[n].entries;
        /* 旧十二段版自动退场（只删插件自己装的那份，用户自己导入的同名预设不动） */
        for (const legacy of LEGACY_GEN_PRESET_NAMES) {
            if (names.indexOf(legacy) >= 0) continue;
            if (S.presetsGen[legacy] && ['内置默认预设', '内置手动生成预设'].includes(S.presetsGen[legacy].source)) {
                delete S.presetsGen[legacy];
                log('已移除旧版内置预设「' + legacy + '」');
            }
        }
        /* 内置预设改版后强制切到最新内置预设（不管之前选的是哪份、有没有设默认） */
        S.genPresetName = newNames[0] || names[0];
        S.defaultPresetGen = S.genPresetName;
        S.genPresetEnabled = true;
        S.seedGenPreset = DEFAULT_GEN_PRESET_FILE_V2;
        S.seedGenPresetVer = BUILTIN_PRESET_VER;
        saveSettings(true);
        log('已装好手动生成预设「' + names[0] + '」（' + found[names[0]].length + ' 条）');
        return true;
    } catch (e) {
        log('装手动生成预设失败：' + (e && e.message ? e.message : e), 'error');
        return false;
    }
}

/* 用户点「更新内置」时走这里：把那份内置预设强制刷成插件里的最新版本。
   只管内置那一份，自己导入 / 新建的预设一概不动。 */
/* 内置同人预设：装过一次就不再动，内置改版（BUILTIN_PRESET_VER 变了）自动重装 */
async function ensureDefaultRanobePreset(force) {
    if (!force && S.seedRanobePreset === DEFAULT_RANOBE_PRESET_FILE_V2 && S.seedRanobePresetVer === BUILTIN_PRESET_VER) return false;
    try {
        const newNames = await seedPresetFileInto(DEFAULT_RANOBE_PRESET_FILE_V2, S.presetsRanobe, '内置同人预设');
        const names = newNames;
        if (!names.length) return false;
        const found = {};
        for (const n of names) found[n] = S.presetsRanobe[n].entries;
        /* 旧版自动退场（只删插件自己装的） */
        for (const legacy of LEGACY_RANOBE_PRESET_NAMES) {
            if (names.indexOf(legacy) >= 0) continue;
            if (S.presetsRanobe[legacy] && ['内置默认预设', '内置同人预设'].includes(S.presetsRanobe[legacy].source)) {
                delete S.presetsRanobe[legacy];
                log('已移除旧版内置预设「' + legacy + '」');
            }
        }
        /* 内置预设改版后强制切到最新内置预设（不管之前选的是哪份、有没有设默认） */
        S.ranobePresetName = newNames[0] || names[0];
        S.defaultPresetRanobe = S.ranobePresetName;
        S.ranobePresetEnabled = true;
        S.seedRanobePreset = DEFAULT_RANOBE_PRESET_FILE_V2;
        S.seedRanobePresetVer = BUILTIN_PRESET_VER;
        patchPresetStart();
        saveSettings(true);
        log('已装好同人库预设「' + names[0] + '」（' + found[names[0]].length + ' 条）');
        return true;
    } catch (e) {
        log('装同人库预设失败：' + (e && e.message ? e.message : e), 'error');
        return false;
    }
}

/* 装一次批量重做的内置预设。跟其它三套一样：装过就记住，用户删了也不会每次刷新又冒出来 */
async function ensureDefaultBatchPreset(force) {
    if (!force && S.seedBatchPreset === DEFAULT_BATCH_PRESET_FILE && S.seedBatchPresetVer === BUILTIN_PRESET_VER) return false;
    try {
        const names = await seedPresetFileInto(DEFAULT_BATCH_PRESET_FILE, S.presetsBatch, '内置批量重做预设');
        if (!names.length) return false;
        S.batchPresetName = (S.batchPresetName && S.presetsBatch[S.batchPresetName]) ? S.batchPresetName : names[0];
        S.batchPresetEnabled = true;
        S.seedBatchPreset = DEFAULT_BATCH_PRESET_FILE;
        S.seedBatchPresetVer = BUILTIN_PRESET_VER;
        saveSettings(true);
        log('已装好批量重做预设「' + names[0] + '」（' + S.presetsBatch[names[0]].entries.length + ' 条）');
        return true;
    } catch (e) {
        log('装批量重做预设失败：' + (e && e.message ? e.message : e), 'error');
        return false;
    }
}

/* ------------------------------ 同人资料库 / 按世界书：数据层 ------------------------------ */
/* 一条条目统一成 { k, n, a, c, w, t, p, d, x }：
   k 唯一键、n 名字、a 别名数组、c 全名标识、w 作品、t 角色tag、p 生图前缀、d 默认服装、x 完整记录文本。 */
function normLibEntry(raw, fallbackK) {
    const o = (raw && typeof raw === 'object') ? raw : {};
    const str = (v) => (v == null ? '' : String(v));
    const arr = Array.isArray(o.a)
        ? o.a.map(str).map((x) => x.trim()).filter(Boolean)
        : str(o.a).split(/[、,，]/).map((x) => x.trim()).filter(Boolean);
    return {
        k: str(o.k || fallbackK),
        n: str(o.n || o.name || o['姓名']).trim(),
        a: arr,
        c: str(o.c),
        w: str(o.w),
        t: str(o.t),
        p: str(o.p),
        d: str(o.d),
        x: str(o.x)
    };
}


/* 同人库里的作品（IP）在数据里是英文 slug（senran_kagura），这里配上中文名。
   表里没有的作品（用户自己导入的库）就把 slug 的下划线换成空格照原样显示。 */
const IP_CN = {
    'senran_kagura': '闪乱神乐',
    'fate_grand_order': 'Fate/Grand Order',
    'blue_archive': '蔚蓝档案',
    'zenless_zone_zero': '绝区零',
    'dragon_ball': '龙珠',
    'league_of_legends': '英雄联盟',
    'honkai_star_rail': '崩坏：星穹铁道',
    'bleach': '死神',
    'fire_emblem': '火焰纹章',
    'fire_emblem_three_houses': '火焰纹章：风花雪月',
    'komi_san_wa_komyushou_desu': '古见同学有交流障碍症',
    'youkoso_jitsuryoku_shijou_shugi_no_kyoushitsu_e': '欢迎来到实力至上主义的教室',
    'tensei_shitara_slime_datta_ken': '关于我转生变成史莱姆这档事',
    'to_love_ru': '出包王女',
    'overwatch': '守望先锋',
    'kakegurui': '狂赌之渊',
    'dungeon_meshi': '迷宫饭',
    'mushoku_tensei': '无职转生',
    'fate_kaleid_liner_prisma_illya': 'Fate/kaleid liner 魔法少女伊莉雅',
    'toaru_kagaku_no_railgun': '某科学的超电磁炮',
    'naruto_shippuuden': '火影忍者疾风传',
    'make_heroine_ga_oo_sugiru': '败犬女主太多了',
    'fullmetal_alchemist': '钢之炼金术师',
    'infinite_stratos': 'IS〈无限斯特拉托斯〉',
    'no_game_no_life': '游戏人生',
    'yahari_ore_no_seishun_lovecome_wa_machigatteiru': '我的青春恋爱物语果然有问题',
    'meitantei_conan': '名侦探柯南',
    'ikkitousen': '一骑当千',
    'cardcaptor_sakura': '魔卡少女樱',
    'kami_nomi_zo_shiru_sekai': '只有神知道的世界',
    'oshi_no_ko': '我推的孩子',
    'bishoujo_senshi_sailor_moon': '美少女战士',
    'lycoris_recoil': '莉可丽丝',
    'fate_series': 'Fate 系列',
    'keijo': '竞女',
    'musaigen_no_phantom_world': '无彩限的怪灵世界',
    'saenai_heroine_no_sodatekata': '路人女主的养成方法',
    'sora_no_otoshimono': '天降之物',
    'sono_bisque_doll_wa_koi_wo_suru': '更衣人偶坠入爱河',
    'tokidoki_bosotto_roshia_go_de_dereru_tonari_no_alya_san': '邻座的艾莉同学',
    'kuroinu': '黑兽',
    'kaichou_wa_maid_sama': '会长是女仆大人',
    'one_piece': '海贼王',
    'bokutachi_wa_benkyou_ga_dekinai': '我们无法一起学习',
    'kobayashi_san_chi_no_maidragon': '小林家的龙女仆',
    'ssss_gridman': 'SSSS.GRIDMAN',
    'kimetsu_no_yaiba': '鬼灭之刃',
    'azur_lane': '碧蓝航线',
    'bocchi_the_rock': '孤独摇滚',
    'saiki_kusuo_no_sainan': '齐木楠雄的灾难',
    'grand_blue': '碧蓝之海',
    'crayon_shin-chan': '蜡笔小新',
    'amagi_brilliant_park': '甘城光辉游乐园',
    'chuunibyou_demo_koi_ga_shitai': '中二病也要谈恋爱',
    'k_on': '轻音少女',
    'kanojo_okarishimasu': '租借女友',
    'sakura_sou_no_pet_na_kanojo': '樱花庄的宠物女孩',
    'ore_no_imouto_ga_konna_ni_kawaii_wake_ga_nai': '我的妹妹哪有这么可爱',
    'fate_extra': 'Fate/EXTRA',
    'persona_5': '女神异闻录5',
    'fairy_tail': '妖精的尾巴',
    'genshin_impact': '原神',
    're_zero_kara_hajimeru_isekai_seikatsu': 'Re:从零开始的异世界生活',
    'jujutsu_kaisen': '咒术回战',
    'shingeki_no_kyojin': '进击的巨人',
    'chainsaw_man': '电锯人',
    'code_geass': '叛逆的鲁路修',
    'one_punch_man': '一拳超人',
    'enen_no_shouboutai': '炎炎消防队',
    'senpai_ga_uzai_kouhai_no_hanashi': '前辈有够烦',
    'suzumiya_haruhi_no_yuuutsu': '凉宫春日的忧郁',
    'princess_connect': '公主连结',
    'dandadan': '胆大党',
    'spy_x_family': '间谍过家家',
    'love_plus': 'Love Plus',
    'kaguya_sama_wa_kokurasetai': '辉夜大小姐想让我告白',
    'the_legend_of_zelda': '塞尔达传说',
    'nisekoi': '伪恋',
    'hanamaru_youchien': '花丸幼稚园',
    'ryuuou_no_oshigoto': '龙王的工作',
    'doraemon': '哆啦A梦',
    'cats_eye': '猫眼三姐妹',
    'mobile_police_patlabor': '机动警察',
    'taiho_shichau_zo': '逮捕令',
    'city_hunter': '城市猎人',
    'bubblegum_crisis': '泡泡糖危机',
    'read_or_die': 'Read or Die',
    'kekkai_sensen': '血界战线',
    'black_lagoon': '黑礁',
    'psycho_pass': 'PSYCHO-PASS',
    'durarara': '无头骑士异闻录',
    'boruto_naruto_next_generations': '博人传',
    'naruto_series': '火影忍者系列',
    'toaru_majutsu_no_index': '魔法禁书目录',
    'eromanga_sensei': '情色漫画老师',
    'gakuen_idolmaster': '学园偶像大师',
    'toradora': '龙与虎',
    'tokyo_ghoul': '东京喰种',
    'final_fantasy_vii': '最终幻想VII',
    'boku_wa_tomodachi_ga_sukunai': '我的朋友很少',
    'gunsmith_cats': '枪神',
    'darker_than_black': '黑之契约者',
    'planetes': '星空清理者',
    'canaan': 'CANAAN',
    'michiko_to_hatchin': '道子与哈金',
    'azumanga_daioh': '阿滋漫画大王',
    'shokugeki_no_souma': '食戟之灵',
    'nande_koko_ni_sensei_ga': '为什么老师会在这里',
    'domestic_na_kanojo': '家有女友',
    'fate_zero': 'Fate/Zero',
    'koi_wa_ameagari_no_you_ni': '恋如雨止',
    'highschool_of_the_dead': '学园默示录',
    'fate_stay_night': 'Fate/stay night',
    'bleach_zanpakutou_ibun_hen': '死神 斩魄刀异闻篇',
    'ijiranaide_nagatoro_san': '不要欺负我，长瀞同学',
    'mahou_shoujo_ni_akogarete': '憧憬成为魔法少女',
    'touhou': '东方Project',
    'majo_no_tabitabi': '魔女之旅',
    'bang_dream': 'BanG Dream!',
    'nonohara_yuka_no_himitsu_no_haishin': '野野原优香的秘密配信',
    'oni_chichi': '鬼父',
    'kantai_collection': '舰队Collection',
    'sousou_no_frieren': '葬送的芙莉莲',
    'umamusume': '赛马娘',
    'kono_subarashii_sekai_ni_shukufuku_wo': '为美好的世界献上祝福',
    'isekai_ojisan': '异世界舅舅',
    'uzaki_chan_wa_asobitai': '宇崎学妹想要玩',
    'atelier_ryza': '莱莎的炼金工房',
    'xenoblade_chronicles_series': '异度神剑系列',
    'hataraku_saibou': '工作细胞',
    'monogatari_series': '物语系列',
    'vtuber': 'VTuber（虚拟主播）',
    'black_bullet': '漆黑的子弹',
    'senren_banka': '千恋万花',
    'machine_doll_wa_kizutsukanai': '机巧少女不会受伤',
    'huyao_xiao_hongniang': '狐妖小红娘',
    'hidan_no_aria': '绯弹的亚里亚',
    'neon_genesis_evangelion': '新世纪福音战士',
    'snowbreak': '尘白禁区',
    'aether_gazer': '深空之眼',
    'girls_frontline': '少女前线',
    'project_sekai': '世界计划缤纷舞台',
    'arknights': '明日方舟',
    'wuthering_waves': '鸣潮',
    'honkai_impact_3rd': '崩坏3',
    'nikke': '胜利女神：妮姬',
    'reverse_1999': '重返未来1999',
    'path_to_nowhere': '无期迷途',
    'girls_frontline_2': '少女前线2：追放',
    'punishing_gray_raven': '战双帕弥什',
    'infinity_nikki': '无限暖暖',
    'love_and_deepspace': '恋与深空',
    'tower_of_fantasy': '幻塔',
    'arknights_endfield': '明日方舟：终末地',
    'girls_frontline_neural_cloud': '少女前线：云图计划',
    'honkai_gakuen': '崩坏学园2',
    'pokemon': '宝可梦',
    'hololive': 'hololive',
    'idolmaster': '偶像大师',
    'love_live': 'Love Live!',
    'nijisanji': '彩虹社',
    'mahou_shoujo_madoka_magica': '魔法少女小圆',
    'girls_und_panzer': '少女与战车',
    'precure': '光之美少女',
    'danganronpa': '弹丸论破',
    'jojo_no_kimyou_na_bouken': 'JOJO的奇妙冒险',
    'boku_no_hero_academia': '我的英雄学院',
    'final_fantasy': '最终幻想',
    'gundam': '高达',
    'kemono_friends': '兽娘动物园',
    'granblue_fantasy': '碧蓝幻想',
    'project_moon': '月亮计划',
    'sonic': '刺猬索尼克',
    'digimon': '数码宝贝',
    'tales_of': '传说系列',
    'dragon_quest': '勇者斗恶龙',
    'sword_art_online': '刀剑神域',
    'yu_gi_oh': '游戏王',
    'street_fighter': '街头霸王',
    'mario': '超级马里奥',
    'utau': 'UTAU',
    'nier': '尼尔',
    'persona': '女神异闻录',
    'tsukihime': '月姬',
    'steins_gate': '命运石之门',
    'hunter_x_hunter': '全职猎人',
    'haikyuu': '排球少年',
    'absolute_duo': '绝对可怜Children',
    'amagami': '圣诞之吻',
    'beck': 'BECK',
    'blue_exorcist': '青之驱魔师',
    'bokurano': '地球防卫少年',
    'captain_tsubasa': '足球小将',
    'clannad': 'CLANNAD',
    'corpse_party': '尸体派对',
    'date_a_live': '约会大作战',
    'dead_or_alive': '死或生',
    'dennou_coil': '电脑线圈',
    'eureka_seven': '交响诗篇',
    'full_metal_panic': '全金属狂潮',
    'fushigi_yuugi': '不思议游戏',
    'gakusen_toshi_asterisk': '学战都市Asterisk',
    'gankutsuou': '岩窟王',
    'gintama': '银魂',
    'guilty_crown': '罪恶王冠',
    'guilty_gear': '罪恶装备',
    'gunslinger_girl': '神枪少女',
    'haibane_renmei': '灰羽联盟',
    'hidamari_sketch': '向阳素描',
    'highschool_dxd': '恶魔高校D×D',
    'higurashi': '寒蝉鸣泣之时',
    'honey_and_clover': '蜂蜜与四叶草',
    'hyouka': '冰菓',
    'ichigo_mashimaro': '草莓棉花糖',
    'inuyasha': '犬夜叉',
    'kannagi': '神薙',
    'kara_no_kyoukai': '空之境界',
    'katekyo_hitman_reborn': '家庭教师HITMAN REBORN!',
    'kino_no_tabi': '奇诺之旅',
    'kokoro_connect': '心连·情结',
    'lucky_star': '幸运星',
    'macross': '超时空要塞',
    'madan_no_ou_to_vanadis': '魔弹之王与战姬',
    'magic_knight_rayearth': '魔法骑士',
    'mahou_sensei_negima': '魔法老师',
    'mahou_shoujo_lyrical_nanoha': '魔法少女奈叶',
    'maison_ikkoku': '相聚一刻',
    'melty_blood': 'Melty Blood',
    'mirai_nikki': '未来日记',
    'mushishi': '虫师',
    'nazo_no_kanojo_x': '谜之女友X',
    'noein': '到另一个你的身边',
    'onmyoji': '阴阳师',
    'rakudai_kishi_no_cavalry': '落第骑士英雄谭',
    'ranma_half': '乱马1/2',
    'rozen_maiden': '蔷薇少女',
    'rurouni_kenshin': '浪客剑心',
    'samurai_champloo': '混沌武士',
    'school_days': 'School Days',
    'seirei_tsukai_no_blade_dance': '精灵使的剑舞',
    'sekirei': '鹦鹉女神',
    'senki_zesshou_symphogear': '战姬绝唱',
    'serial_experiments_lain': '玲音',
    'shakugan_no_shana': '灼眼的夏娜',
    'shaman_king': '通灵王',
    'shin_sekai_yori': '来自新世界',
    'shoujo_kakumei_utena': '少女革命',
    'slayers': '秀逗魔导士',
    'soul_eater': '噬魂师',
    'soulcalibur': '灵魂能力',
    'speed_grapher': '极速摄魔',
    'strike_witches': '强袭魔女',
    'tate_no_yuusha_no_nariagari': '盾之勇者成名录',
    'tears_to_tiara': '提亚拉之泪',
    'tekken': '铁拳',
    'tengen_toppa_gurren_lagann': '天元突破红莲螺岩',
    'to_heart': 'ToHeart',
    'true_tears': '真实之泪',
    'umineko': '海猫鸣泣之时',
    'urusei_yatsura': '福星小子',
    'utawarerumono': '传颂之物',
    'white_album': '白色相簿',
    'yosuga_no_sora': '缘之空',
    'yotsubato': '四叶妹妹',
    'yu_yu_hakusho': '幽游白书',
    'yuru_camp': '摇曳露营',
    'yuru_yuri': '摇曳百合',
    'zero_no_tsukaima': '零之使魔',
};

/* 用户给这个分类改过的名字 */
function ipLabelOver(k, scope) {
    const bag = (scope === 'wb' ? (S.wbLib && S.wbLib.ipName) : (S.ranobe && S.ranobe.ipName)) || {};
    const v = bag[k];
    return String(v == null ? '' : v).trim();
}

/* 作品的中文显示名：用户改的名字 > 语料里的作品表 > 内置对照表 > 把 slug 的下划线换成空格 */
function ipLabel(w, scope) {
    const k = String(w == null ? '' : w).trim();
    if (!k) return '未标注作品';
    const over = ipLabelOver(k, scope);
    if (over) return over;
    if (RANOBE_WORKS[k]) return RANOBE_WORKS[k];
    if (IP_CN[k]) return IP_CN[k];
    if (IP_CN[k.toLowerCase()]) return IP_CN[k.toLowerCase()];
    return k.replace(/_+/g, ' ').replace(/\s+/g, ' ').trim();
}

function libState(scope) {
    const bag = scope === 'wb' ? (S.wbLib || (S.wbLib = {})) : (S.ranobe || (S.ranobe = {}));
    if (bag.edits == null || typeof bag.edits !== 'object') bag.edits = {};
    if (!Array.isArray(bag.added)) bag.added = [];
    if (!Array.isArray(bag.deleted)) bag.deleted = [];
    if (!Array.isArray(bag.sel)) bag.sel = [];
    if (typeof bag.req !== 'string') bag.req = '';
    if (typeof bag.q !== 'string') bag.q = '';
    /* page：列表翻到第几页（1 起）。改搜索词 / 换分类时会被重置回第 1 页 */
    if (!(parseInt(bag.page, 10) >= 1)) bag.page = 1;
    /* ipName：分类的自定义名字（内置分类改名 / 自己新建的分类都放这儿） */
    if (bag.ipName == null || typeof bag.ipName !== 'object' || Array.isArray(bag.ipName)) bag.ipName = {};
    /* wiped：整库被「清空全部」过（true = 内置本体一条都不进列表，只留自己新增的）。
       不逐条记 deleted 是因为内置有 10 万条，光记删除就能把设置撑爆。 */
    if (typeof bag.wiped !== 'boolean') bag.wiped = false;
    if (scope !== 'wb' && !['works','series','outfits','characters'].includes(bag.view)) Object.assign(bag, atlasState());
    return bag;
}

let RANOBE_BUILTIN = null;
let RANOBE_LOADING = null;

/* ============================ 远程同人资料库（fanwork-atlas） ============================ */
/* 以前内置库是插件里那个 10 MB 的 data/ranobe_categories.zip，点重载要整包解压 8000 多个 json，
   手机上又慢又吃内存。现在改成按 manifest 下载分片：
   清单 + meta（作品表 / 服装分类）+ 角色分片 + 服装分片，一路下来只解 gzip，不再解 zip。
   这几个是模块级变量，不进 S——数据太大，写进设置会把 localStorage 撑爆。 */
let RANOBE_OUTFITS = [];        // 服装：{ n, a, w, cat, wt, tag, detail, ids, d }
/* v4.6.0 起资料库多了三层结构（meta.workTaxonomy / outfitTaxonomy / variantNotes）：
   作品内部的分面分组（原神→国度→蒙德）、服装的两级分类（校服与学园制服→水手服）、
   角色形态说明（「成年破面本体」…）。同样不进 S。 */
let RANOBE_WORK_TAXONOMY = {};  // { 作品tag: { facets: [{ id, name, groups: { 组名: [角色tag…] } }] } }
let RANOBE_OUTFIT_TAXONOMY = [];// [{ id, name, subs: [[子类id, 名字], …] }]
let RANOBE_VARIANT_NOTES = {};  // { 角色tag: 形态说明 }
let RANOBE_WORK_LIST = [];      // 作品：[{ tag, name, kind, cat, year, region, parent }]
let RANOBE_META_VER = '';       // 资料库版本号（manifest.version）
let RANOBE_PROGRESS = null;     // 下载进度：{ stage, done, total, text, err }

/* 资料库基址：manifest 里所有 file 都是相对它的路径 */
const RANOBE_REMOTE_BASE = 'https://raw.githubusercontent.com/oju706/fanwork-atlas/main/';
const RANOBE_MANIFEST_URL = RANOBE_REMOTE_BASE + 'manifest.json';

/* 拉一个 .json 或 .json.gz 并解析成对象。
   gz 交给浏览器自带的 DecompressionStream 解，不引 JSZip，也不用先把整包摊成字符串。 */
async function fetchJsonMaybeGz(url) {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('下载失败：HTTP ' + res.status + '（' + url.split('/').pop() + '）');
    const buf = await res.arrayBuffer();
    const bytes = new Uint8Array(buf);
    /* gzip 魔数 1f 8b */
    if (bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
        if (typeof DecompressionStream === 'function') {
            const stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
            return JSON.parse(await new Response(stream).text());
        }
        throw new Error('这个浏览器不支持 DecompressionStream，解不了 .json.gz（换个新一点的 Chrome / WebView）');
    }
    return JSON.parse(new TextDecoder().decode(bytes));
}

/* 进度：写完顺手刷新面板上的进度条。面板没挂上就算了。 */
function ranobeProgress(patch) {
    RANOBE_PROGRESS = Object.assign({ stage: '', done: 0, total: 0, text: '', err: '' }, RANOBE_PROGRESS || {}, patch || {});
    try { renderRanobeProgress(); } catch (e) { /* 页签还没挂上 */ }
}

/* 资料库的一条角色记录 → 插件内置库里用的条目结构。
   记录是定长数组：[名字, 别名[], 作品中文名[], 描述, 0, 字数, 角色tag, 作品tag] */
function ranobeCharFromRecord(r) {
    if (!Array.isArray(r)) return null;
    const name = String(r[0] == null ? '' : r[0]).trim();
    if (!name) return null;
    const alias = Array.isArray(r[1]) ? r[1].map((x) => String(x == null ? '' : x).trim()).filter(Boolean) : [];
    const desc = String(r[3] == null ? '' : r[3]);
    const ctag = String(r[6] == null ? '' : r[6]).trim();
    const wtag = String(r[7] == null ? '' : r[7]).trim();
    const uid = ctag || name;
    return {
        /* 同作品下不同角色 tag 不会撞；万一撞了 mergeLib 会去重 */
        k: ctag ? (ctag + '::' + name) : (wtag ? (wtag + '::' + name) : name),
        n: name,
        a: alias,
        c: 'C' + uid + '｜' + name + '｜' + ctag + '｜' + wtag,
        w: wtag,
        t: ctag,
        p: [ctag, wtag].filter(Boolean).join(','),
        d: 'none',
        x: '[CHARACTER_LIBRARY_RECORD]\nUID=' + uid + '\nNAME=' + name
            + '\nSOURCE=FANWORK_ATLAS\nCHARACTER_TAG=' + ctag + '\nWORK_TAG=' + wtag
            + '\nPROMPT_PREFIX=' + name + (wtag ? (' | ' + wtag) : '')
            + '\nDEFAULT_WARDROBE=none\n[/CHARACTER_LIBRARY_RECORD]'
            + (desc ? ('\n' + desc) : '')
    };
}

/* 资料库的一条服装记录 → { n, a, w, cat, wt, tag, detail, ids, d }
   记录是定长数组：[名称, 关联[], 作品中文名[], 描述, 0, 作品tag, 分类, 作品中文名, 服装tag, 细节tag串, 分类id数组] */
function ranobeOutfitFromRecord(r) {
    if (!Array.isArray(r)) return null;
    const name = String(r[0] == null ? '' : r[0]).trim();
    if (!name) return null;
    return {
        n: name,
        a: Array.isArray(r[1]) ? r[1].map((x) => String(x == null ? '' : x).trim()).filter(Boolean) : [],
        w: String(r[5] == null ? '' : r[5]).trim(),
        cat: String(r[6] == null ? '' : r[6]).trim(),
        wt: String(r[7] == null ? '' : r[7]).trim(),
        tag: String(r[8] == null ? '' : r[8]).trim(),
        detail: String(r[9] == null ? '' : r[9]).trim(),
        ids: Array.isArray(r[10]) ? r[10].map((x) => String(x == null ? '' : x)).filter(Boolean) : [],
        d: String(r[3] == null ? '' : r[3])
    };
}

/* 从资料库下载整份内置库。force 由调用方保证（这里总是真下）。
   流程：manifest → meta（作品表 + 服装分类）→ 角色分片 → 服装分片，每一步都报进度。 */
async function loadRanobeFromRemote() {
    ranobeProgress({ stage: 'manifest', done: 0, total: 0, text: '正在读取资料库清单…', err: '' });
    log('同人库：正在从资料库读取清单…');
    const mf = await fetchJsonMaybeGz(RANOBE_MANIFEST_URL);
    if (!mf || typeof mf !== 'object') throw new Error('资料库清单格式不对');

    const charShards = Array.isArray(mf.charShards) ? mf.charShards : [];
    const outfitShards = Array.isArray(mf.outfitShards) ? mf.outfitShards : [];
    const metaFile = (mf.meta && mf.meta.file) ? String(mf.meta.file) : '';
    const totalSteps = (metaFile ? 1 : 0) + charShards.length + outfitShards.length;
    let step = 0;
    ranobeProgress({
        stage: 'manifest', done: 0, total: totalSteps,
        text: '清单：' + (mf.count || 0) + ' 个角色 / ' + (mf.outfitsCount || 0) + ' 套服装，共 '
            + (charShards.length + outfitShards.length) + ' 个分片（' + String(mf.version || '') + '）'
    });

    /* meta：作品表（8439 个）+ 服装分类树。作品中文名靠它，分类名才对得上 */
    const works = {};
    const workList = [];
    if (metaFile) {
        step++;
        ranobeProgress({ stage: 'meta', done: step, text: '正在下载作品 / 服装目录（' + step + ' / ' + totalSteps + '）…' });
        const meta = await fetchJsonMaybeGz(RANOBE_REMOTE_BASE + metaFile);
        const wm = (meta && meta.workMeta && typeof meta.workMeta === 'object') ? meta.workMeta : {};
        /* v4.6.0 新增的三层结构，老版本资料库没有就落空，不影响其他逻辑 */
        RANOBE_WORK_TAXONOMY = (meta && meta.workTaxonomy && typeof meta.workTaxonomy === 'object') ? meta.workTaxonomy : {};
        RANOBE_OUTFIT_TAXONOMY = (meta && meta.outfitTaxonomy && Array.isArray(meta.outfitTaxonomy.cats)) ? meta.outfitTaxonomy.cats : [];
        RANOBE_VARIANT_NOTES = (meta && meta.variantNotes && typeof meta.variantNotes === 'object') ? meta.variantNotes : {};
        log('同人库：作品内分组 ' + Object.keys(RANOBE_WORK_TAXONOMY).length + ' 个作品 / 服装分类 '
            + RANOBE_OUTFIT_TAXONOMY.length + ' 组 / 形态说明 ' + Object.keys(RANOBE_VARIANT_NOTES).length + ' 条');
        for (const tag of Object.keys(wm)) {
            const v = wm[tag];
            if (!Array.isArray(v)) continue;
            const name = String(v[3] == null ? '' : v[3]).trim() || tag;
            works[tag] = name;
            workList.push({
                tag,
                name,
                kind: String(v[0] == null ? '' : v[0]),
                cat: String(v[1] == null ? '' : v[1]),
                year: v[2] == null ? '' : v[2],
                region: String(v[4] == null ? '' : v[4]),
                parent: String(v[5] == null ? '' : v[5])
            });
        }
        try { workList.sort((a, b) => String(a.name).localeCompare(String(b.name), 'zh')); } catch (e) { /* 排序失败不影响 */ }
        log('同人库：作品目录 ' + workList.length + ' 个作品');
    }

    /* 角色分片 */
    const chars = [];
    for (const sh of charShards) {
        step++;
        ranobeProgress({
            stage: 'chars', done: step,
            text: '正在下载角色分片 ' + (sh.id || '') + '（已收 ' + chars.length + ' / ' + (mf.count || '?') + ' 条）'
        });
        const part = await fetchJsonMaybeGz(RANOBE_REMOTE_BASE + String(sh.file || ''));
        const recs = Array.isArray(part && part.records) ? part.records : [];
        for (const r of recs) {
            const e = ranobeCharFromRecord(r);
            if (e) chars.push(e);
        }
        log('同人库：角色 ' + sh.id + ' 完成，累计 ' + chars.length + ' 条');
    }
    if (!chars.length) throw new Error('资料库里没读到角色记录');

    /* 服装分片 */
    const outfits = [];
    for (const sh of outfitShards) {
        step++;
        ranobeProgress({
            stage: 'outfits', done: step,
            text: '正在下载服装分片 ' + (sh.id || '') + '（已收 ' + outfits.length + ' / ' + (mf.outfitsCount || '?') + ' 套）'
        });
        const part = await fetchJsonMaybeGz(RANOBE_REMOTE_BASE + String(sh.file || ''));
        const recs = Array.isArray(part && part.outfits) ? part.outfits : [];
        for (const r of recs) {
            const o = ranobeOutfitFromRecord(r);
            if (o) outfits.push(o);
        }
        log('同人库：服装 ' + sh.id + ' 完成，累计 ' + outfits.length + ' 套');
    }

    RANOBE_WORKS = works;
    RANOBE_WORK_LIST = workList;
    RANOBE_OUTFITS = outfits;
    RANOBE_META_VER = String(mf.version || '');
    RANOBE_BUILTIN = {
        name: '同人资料库 ' + (RANOBE_META_VER || '') + '（' + chars.length + ' 角色 / ' + outfits.length + ' 服装）',
        v: RANOBE_META_VER,
        chars
    };
    ranobeProgress({
        stage: 'done', done: totalSteps, total: totalSteps,
        text: '已载入 ' + chars.length + ' 个角色 / ' + outfits.length + ' 套服装、' + workList.length + ' 个作品'
    });
    log('内置同人资料库已从资料库载入：' + chars.length + ' 条角色 / ' + outfits.length + ' 套服装 / ' + workList.length + ' 个作品（' + RANOBE_META_VER + '）');
    /* 顺手落盘：下次进游戏直接从本地读回来，不用再点「重载内置库」。
       存不进去不算失败（这次照样能用），只是下次还得手点。 */
    ranobeProgress({ stage: 'cache', text: '正在缓存到本地（数据比较大，要等一会儿）…' });
    builtinStorePutZip({
        ts: Date.now(), name: RANOBE_BUILTIN.name, ver: RANOBE_META_VER, works, chars, outfits, workList,
        workTaxonomy: RANOBE_WORK_TAXONOMY, outfitTaxonomy: RANOBE_OUTFIT_TAXONOMY, variantNotes: RANOBE_VARIANT_NOTES
    }).then(() => {
        delete RANOBE_CACHE_TRIED.zip;
        delete RANOBE_CACHE_TRIED.remote;
        ranobeProgress({ stage: 'done', text: '已缓存到本地' });
        log('内置同人资料库已缓存到本地（' + chars.length + ' 条角色 / ' + outfits.length + ' 套服装）');
    }).catch((e) => {
        ranobeProgress({ stage: 'done', text: '已载入（缓存失败）' });
        log('内置同人资料库缓存失败（不影响这次使用）：' + (e && e.message ? e.message : e), 'error');
    });
    return RANOBE_BUILTIN;
}

/* 进度条：下载时显示，下完就收起来。 */
function renderRanobeProgress() {
    const box = document.querySelector('#dna-tab [data-dna="ranobeProgress"]');
    if (!box) return;
    const p = RANOBE_PROGRESS;
    if (!p || !p.text) { box.style.display = 'none'; box.innerHTML = ''; return; }
    box.style.display = '';
    const pct = (p.total > 0) ? Math.max(0, Math.min(100, Math.round((p.done / p.total) * 100))) : 0;
    const done = p.stage === 'done' || p.stage === 'cache';
    box.innerHTML = '<div class="dna-progress-bar"><i style="width:' + (done ? 100 : pct) + '%"></i></div>'
        + '<div class="dna-progress-text">' + esc(p.text || '') + (p.total > 0 ? ('　' + (done ? p.total : p.done) + ' / ' + p.total) : '') + '</div>';
}

/* 哪些来源的本地缓存已经查过了（没有就别每次渲染都去翻一遍 IndexedDB） */
let RANOBE_CACHE_TRIED = {};

/* 没点「重载内置库」时走这里：把上次落盘的整库从 IndexedDB 读回来。
   读不到才返回 null（面板会提示去点「重载内置库」）。 */
async function loadRanobeFromCache() {
    const src = String(S.ranobeBuiltinSrc || 'remote');
    if (RANOBE_CACHE_TRIED[src]) return null;
    RANOBE_CACHE_TRIED[src] = true;
    try {
        const c = (src === 'custom') ? await builtinStoreGet() : await builtinStoreGetZip();
        if (!c || !Array.isArray(c.chars) || !c.chars.length) return null;
        RANOBE_WORKS = (c.works && typeof c.works === 'object') ? c.works : {};
        RANOBE_OUTFITS = Array.isArray(c.outfits) ? c.outfits : [];
        RANOBE_WORK_LIST = Array.isArray(c.workList) ? c.workList : [];
        RANOBE_WORK_TAXONOMY = (c.workTaxonomy && typeof c.workTaxonomy === 'object') ? c.workTaxonomy : {};
        RANOBE_OUTFIT_TAXONOMY = Array.isArray(c.outfitTaxonomy) ? c.outfitTaxonomy : [];
        RANOBE_VARIANT_NOTES = (c.variantNotes && typeof c.variantNotes === 'object') ? c.variantNotes : {};
        RANOBE_META_VER = String(c.ver || '');
        RANOBE_BUILTIN = {
            name: String(c.name || '内置库（本地缓存）'),
            v: String(c.ver || c.exportedAt || ''),
            chars: c.chars
        };
        log('内置同人资料库已从本地缓存载入：' + RANOBE_BUILTIN.chars.length + ' 条角色 / ' + RANOBE_OUTFITS.length + ' 套服装');
        return RANOBE_BUILTIN;
    } catch (e) {
        log('读内置库本地缓存失败：' + (e && e.message ? e.message : e), 'error');
        return null;
    }
}

/* force=true 才真去解压 / 重读；平时先看内存，再看本地缓存，都没有才返回 null（面板会提示去点「重载内置库」） */
async function loadRanobeBuiltin(force) {
    if (RANOBE_BUILTIN && !force) return RANOBE_BUILTIN;
    if (RANOBE_LOADING) return RANOBE_LOADING;
    if (!force) return await loadRanobeFromCache();
    RANOBE_LOADING = (async () => {
        try {
            /* 按「内置库来源」下拉里选的来载入 */
            const src = String(S.ranobeBuiltinSrc || 'remote');
            if (src === 'custom') {
                const custom = await builtinStoreGet().catch(() => null);
                if (!custom || !Array.isArray(custom.chars) || !custom.chars.length) {
                    throw new Error('你选的是「我导入的内置库」，但本地没有这份（可能已删除）——把来源换成插件自带的再试');
                }
                RANOBE_WORKS = (custom.works && typeof custom.works === 'object') ? custom.works : {};
                RANOBE_WORK_LIST = [...new Set(custom.chars.map(e => e.w).filter(Boolean))].map(tag => ({ tag, name: ipLabel(tag), kind: 'other' }));
                RANOBE_WORK_TAXONOMY = {}; RANOBE_OUTFIT_TAXONOMY = []; RANOBE_OUTFITS = []; RANOBE_VARIANT_NOTES = {};
                RANOBE_BUILTIN = {
                    name: String(custom.name || '导入的内置库'),
                    v: String(custom.exportedAt || ''),
                    chars: custom.chars
                };
                log('内置同人资料库已载入（你导入的内置库）：' + RANOBE_BUILTIN.chars.length + ' 条');
                return RANOBE_BUILTIN;
            }
            return await loadRanobeFromRemote();
        } catch (e) {
            log('内置同人资料库读取失败：' + (e && e.message ? e.message : e), 'error');
            return null;
        } finally {
            RANOBE_LOADING = null;
        }
    })();
    return RANOBE_LOADING;
}

/* 按世界书生成的数据源：当前角色卡绑定的主世界书（没绑定就用 gen 里选的那本） */
let WB_LIB_CACHE = [];
let WB_LIB_BOOK = '';

async function loadWbLibSource(force) {
    if (WB_LIB_CACHE.length && !force) return WB_LIB_CACHE;
    try {
        if (S.genSource === 'chatu8') {
            WB_LIB_BOOK = '智绘姬世界书';
            WB_LIB_CACHE = chatu8WorldEntries() || [];
            return WB_LIB_CACHE;
        }
        const book = cardWorldBook() || S.genBook || '';
        if (!book) { WB_LIB_CACHE = []; WB_LIB_BOOK = ''; return WB_LIB_CACHE; }
        const names = await stWorldNames();
        if (names.indexOf(book) < 0) { WB_LIB_CACHE = []; WB_LIB_BOOK = book + '（不在列表里）'; return WB_LIB_CACHE; }
        WB_LIB_BOOK = book;
        const list = await stWorldEntries(book);
        WB_LIB_CACHE = (list || []).map((e) => ({
            k: 'wb:' + e.key,
            n: e.title,
            a: [],
            c: e.title,
            w: book,
            t: '',
            p: '',
            d: '',
            x: e.content
        }));
        return WB_LIB_CACHE;
    } catch (e) {
        log('读当前角色卡世界书失败：' + (e && e.message ? e.message : e), 'error');
        WB_LIB_CACHE = [];
        return WB_LIB_CACHE;
    }
}

/* 合并：内置本体 - 删掉的 + 改过的 + 自己加的 */
function mergeLib(scope, base) {
    const st = libState(scope);
    const del = new Set(st.deleted || []);
    const out = [];
    const seen = new Set();
    /* 整库被「清空全部」过：内置本体一条都不铺，只留下面自己新增的 */
    for (const raw of (st.wiped ? [] : (base || []))) {
        const e = normLibEntry(raw);
        if (!e.k || del.has(e.k) || seen.has(e.k)) continue;
        seen.add(e.k);
        const ed = st.edits && st.edits[e.k];
        out.push(ed ? normLibEntry(Object.assign({}, e, ed), e.k) : e);
    }
    for (const raw of (st.added || [])) {
        const e = normLibEntry(raw);
        if (!e.k) e.k = 'u:' + (e.n || '');
        if (del.has(e.k) || seen.has(e.k)) continue;
        seen.add(e.k);
        out.push(e);
    }
    return out;
}

/* 合并结果缓存：用户层（删掉的 / 改过的 / 自己新增的）没变、内置本体也没换，就直接复用上次的结果。
   以前每次渲染都拿 10 万条重新规范化合并一遍（桌面 ~100ms，手机 300ms+），换分类、翻页、打字都卡一下。 */
const LIB_MERGED = { ranobe: null, wb: null };
let LIB_BASE_SEQ = 0;
const LIB_BASE_ID = new WeakMap();

/* 内置本体（数组）的身份：换了库（解压 / 读缓存 / 导入 / 删除 / 重读世界书）就换一个号 */
function libBaseId(base) {
    if (!base) return 0;
    let id = LIB_BASE_ID.get(base);
    if (!id) { id = ++LIB_BASE_SEQ; LIB_BASE_ID.set(base, id); }
    return id;
}

/* 用户层的指纹：这三样一变就得重新合并 */
function libUserSig(scope) {
    const st = libState(scope);
    try {
        return JSON.stringify([st.wiped === true, st.deleted || [], st.added || [], st.edits || {}]);
    } catch (e) {
        return 'x' + Math.random();   /* 存坏了就当每次都变，宁可慢也别显示旧数据 */
    }
}

function mergeLibCached(scope, base) {
    const sig = libBaseId(base) + '|' + (base ? base.length : 0) + '|' + libUserSig(scope);
    const slot = LIB_MERGED[scope];
    if (slot && slot.sig === sig) return slot.list;
    const list = mergeLib(scope, base);
    LIB_MERGED[scope] = { sig, list };
    return list;
}

async function libAll(scope) {
    if (scope === 'wb') return mergeLibCached('wb', await loadWbLibSource());
    const b = await loadRanobeBuiltin();
    return mergeLibCached('ranobe', b ? b.chars : []);
}

async function onPresetReseed(scope) {
    const isGen = scope === 'gen';
    const isRanobe = scope === 'ranobe';
    const name = isGen ? DEFAULT_GEN_PRESET_NAME_V2 : (isRanobe ? DEFAULT_RANOBE_PRESET_NAME_V2 : (scope === 'batch' ? DEFAULT_BATCH_PRESET_NAME : DEFAULT_PRESET_NAME_V2));
    const label = presetScopeLabel(scope);
    const has = !!presetBag(scope)[name];
    const ok = confirm('把' + label + '的内置预设「' + name + '」刷新成插件里的最新版本？' +
        (has ? '\n\n你对这一份做过的改动会被覆盖（自己导入 / 新建的预设不受影响）。' : ''));
    if (!ok) return false;
    if (isGen) { S.seedGenPreset = ''; S.seedGenPresetVer = ''; await ensureDefaultGenPreset(true); }
    else if (isRanobe) { S.seedRanobePreset = ''; S.seedRanobePresetVer = ''; await ensureDefaultRanobePreset(true); }
    else { S.seedPreset = ''; S.seedPresetVer = ''; await ensureDefaultPreset(true); }
    saveSettings(true);
    renderPresetCard(scope);
    toast(label + '的内置预设已更新到最新版');
    return true;
}

function presetPlaceholderState(list) {
    const all = list.map((e) => String(e.content || '')).join('\n');
    const hit = [];
    for (const t of PRESET_TOKENS) {
        if (t.keys.some((k) => all.indexOf(k) >= 0)) hit.push(t.label);
    }
    return hit.length ? hit.join(' / ') : '无（正文会补在末尾）';
}

/* 同一套控件有两份（档案库 / 手动生成），gen 版键名统一加 gen 前缀 */
function dkey(scope, base) {
    const up = (p) => p + base.charAt(0).toUpperCase() + base.slice(1);
    if (scope === 'gen') return up('gen');
    if (scope === 'ranobe') return up('ranobe');
    if (scope === 'batch') return up('batch');
    return base;
}

/* 三套上下文预设各存各的：档案库（lib）/ 手动生成（gen）/ 同人库与按世界书（ranobe）。
   kind：Enabled（总开关）/ MergeSystem（合并 system）/ Name（当前选中的预设名） */
function presetKey(scope, kind) {
    if (scope === 'batch') return 'batchPreset' + kind;
    if (scope === 'gen') return 'genPreset' + kind;
    if (scope === 'ranobe') return 'ranobePreset' + kind;
    return 'preset' + kind;
}

/* 日志 / 提示里怎么称呼这一套预设 */
function presetScopeLabel(scope) {
    return scope === 'gen' ? '手动生成' : (scope === 'ranobe' ? '同人库' : (scope === 'batch' ? '批量重做' : '档案库'));
}

function renderPresetCard(scope) {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const q = (base) => tab.querySelector('[data-dna="' + dkey(scope, base) + '"]');
    const names = presetNames(scope);
    const name = activePresetName(scope);
    const list = presetEntries(name, scope);
    const on = presetEnabledOf(scope) && names.length > 0;

    /* 默认预设标签：「默认：xxx」/ 未设置时灰掉提示 */
    const dfl = q('presetDefaultLabel');
    if (dfl) {
        const d = defaultPresetOf(scope);
        dfl.textContent = '默认：' + (d || '（未设置，用列表第一个）');
        dfl.classList.toggle('dna-badge-warn', !d);
        dfl.title = d
            ? ('新角色卡、以及没单独选过预设的场合都会用「' + d + '」')
            : '还没设默认预设：新角色卡会落到列表第一个（通常是内置那份）';
    }
    const setDefBtn = q('presetSetDefault');
    if (setDefBtn) {
        const d = defaultPresetOf(scope);
        setDefBtn.classList.toggle('is-on', !!(d && d === name));
        setDefBtn.title = d === name
            ? ('「' + name + '」已经是默认预设了')
            : ('把「' + (name || '（无）') + '」设为默认预设：以后新角色卡都用这份');
    }

    const sel = q('presetSelect');
    if (sel) {
        sel.innerHTML = names.length
            ? names.map((n) => '<option value="' + esc(n) + '"' + (n === name ? ' selected' : '') + '>' + esc(n) + '</option>').join('')
            : '<option value="">（还没导入预设）</option>';
        sel.disabled = !names.length;
    }
    const badge = q('presetLabel');
    if (badge) badge.textContent = on ? '已启用' : (names.length ? '已导入 · 未启用' : '未导入');
    const hint = q('presetHint');
    if (hint) {
        const who = presetScopeLabel(scope);
        let txt = on
            ? who + '按「' + name + '」的 ' + list.filter((e) => e.enabled !== false).length + ' 条条目组装 messages'
            : (names.length ? '关着的时候用插件内置提示词（batchPrompt）' : '导入后' + who + '就按预设的条目组装提示词');
        /* 档案输出长，max_tokens 太小会被截成空文本 */
        const p = chatu8Profile(scope);
        if (on && p && p.enable_max_tokens !== false) {
            const mt = numOr(p.max_tokens, 4000);
            if (mt > 0 && mt < 4000) {
                txt += ' · ⚠ 这份 LLM 配置的最大 tokens 只有 ' + mt + '，档案输出容易被截断，建议调到 8000 以上';
            }
        }
        hint.textContent = txt;
    }
    const info = q('presetInfo');
    if (info) {
        if (!names.length) {
            info.innerHTML = '';
        } else {
            const chars = list.reduce((n, e) => n + String(e.content || '').length, 0);
            const byRole = { system: 0, user: 0, assistant: 0 };
            list.forEach((e) => { byRole[e.role] = (byRole[e.role] || 0) + 1; });
            const rows = [
                ['预设', name],
                ['条目', list.length + ' 条（启用 ' + list.filter((e) => e.enabled !== false).length + '）'],
                ['角色分布', 'system ' + byRole.system + ' · user ' + byRole.user + ' · assistant ' + byRole.assistant],
                ['总字数', chars + ' 字'],
                ['占位符', presetPlaceholderState(list)]
            ];
            info.innerHTML = rows.map((r) =>
                '<div class="dna-kv-row"><span class="dna-kv-k">' + esc(r[0]) + '</span>' +
                '<span class="dna-kv-v">' + esc(String(r[1])) + '</span></div>'
            ).join('');
        }
    }
    renderPresetEntries(scope);
}

/* ------------------------------ 可折叠区块 ------------------------------ */
/* LLM 配置 / 上下文预设这两块占地方，点标题或右边箭头就能收起来。

   为什么不借智绘姬本体那套 .st-chatu8-collapsible-section：
   本体在 document 上挂了一个委托点击，凡是点 .st-chatu8-section-header 它自己会 toggle 一次
   is-collapsed。DNA 这边要是也用同一个类名再挂一个监听，一次点击就被 toggle 两下——
   等于没点，这就是「折叠点了没反应」的根因。所以这里用自己的一套类名（dna-fold / dna-fold-head），
   本体的委托选择器压根匹配不到，两边井水不犯河水。

   收起的表现：.dna-folded 让 head 之外的所有子元素 display:none（见 dna.css），
   不用再包一层 body，静态 HTML 也不用跟着改结构。 */
/* 某块当前是不是收起的：设置里记过就用记的，没记过就看默认值 */
function foldOn(key, bag) {
    const f = bag || ((S.folds && typeof S.folds === 'object') ? S.folds : {});
    if (key in f) return !!f[key];
    return !!FOLD_DEFAULT_FOLDED[key];
}

function applyFolds() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const f = (S.folds && typeof S.folds === 'object') ? S.folds : {};
    tab.querySelectorAll('[data-fold]').forEach((sec) => {
        sec.classList.toggle('dna-folded', foldOn(sec.dataset.fold, f));
    });
}

/* 点箭头或点标题都能收/展开。挂在 #dna-tab 上一次就够：
   面板内容被外部重建也不影响，只要容器还在就有人接点击。 */
function bindFoldClicks(tab) {
    if (!tab || tab.dataset.foldBound === '1') return;
    tab.dataset.foldBound = '1';
    tab.addEventListener('click', (e) => {
        const t = e.target;
        const btn = t && t.closest ? t.closest('[data-fold-btn]') : null;
        const head = t && t.closest ? t.closest('.dna-fold-head') : null;
        if (!btn && !head) return;
        /* 标题行里塞了搜索框 / 全选按钮的折叠块：点这些控件只当操作用，不折叠 */
        if (!btn && t.closest('input, select, textarea, a, button')) return;
        const sec = (btn || head).closest('[data-fold]');
        if (!sec) return;
        e.preventDefault();
        const k = sec.dataset.fold;
        if (!S.folds || typeof S.folds !== 'object') S.folds = {};
        /* 收起 / 展开会让整块高度骤变，页面若已经滚到底部，浏览器会 clamp 滚动位置，
           标题行（连同折叠箭头）就跟着跳到别处。这里按「点击前 → 点击后」的位移补一次滚动，
           保证你点的那一行原地不动。 */
        const scroller = (() => {
            let p = sec.parentElement;
            while (p && p !== document.body) {
                const st = getComputedStyle(p);
                if (/(auto|scroll)/.test(st.overflowY) && p.scrollHeight > p.clientHeight + 1) return p;
                p = p.parentElement;
            }
            return null;
        })();
        const y0 = sec.getBoundingClientRect().top;
        S.folds[k] = !foldOn(k, S.folds);
        sec.classList.toggle('dna-folded', !!S.folds[k]);
        const dy = sec.getBoundingClientRect().top - y0;
        if (Math.abs(dy) > 1) {
            if (scroller) scroller.scrollTop += dy;
            else window.scrollBy(0, dy);
        }
        saveSettings(true);
    });
}

/* ------------------------------ 悬浮窗 ------------------------------ */
/* 编辑字段 / 编辑预设条目都走这个：内容放在屏幕中央的弹窗里，不挤在面板里。
   挂在 body 上，所以面板滚动不影响它。 */
let dnaModalMask = null;
/* 弹窗返回钩子：历史存档查看页关掉时要回到编辑弹窗，而不是退出整个编辑 */
let dnaModalBack = null;
/* 从编辑框跳去看历史时，先把它还没保存的改动存这儿，回来再填回去 */
let REC_EDIT_DRAFT = null;
/* 弹窗打开期间锁住背后页面的滚动：弹窗是普通 div（没有 <dialog> 的 inert），
   不锁的话手指滑到弹窗内容尽头会穿透到聊天区，"看到主页面里的东西在动"。 */
let dnaScrollLockSaved = null;
function dnaLockPageScroll() {
    if (dnaScrollLockSaved) return;
    try {
        dnaScrollLockSaved = {
            body: document.body.style.overflow,
            html: document.documentElement.style.overflow,
        };
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
    } catch (e) { dnaScrollLockSaved = null; }
}
function dnaUnlockPageScroll() {
    if (!dnaScrollLockSaved) return;
    /* 还有另一层弹窗（历史存档查看切回编辑页的那一瞬）就先别解锁 */
    try { if (document.querySelector('.dna-modal-mask')) return; } catch (e) { /* 忽略 */ }
    const saved = dnaScrollLockSaved;
    dnaScrollLockSaved = null;
    try {
        document.body.style.overflow = saved.body || '';
        document.documentElement.style.overflow = saved.html || '';
    } catch (e) { /* 忽略 */ }
}
/* ============================ 开屏公告 ============================ */
/* 公告的「看过没」按插件版本号记：新装的人没有 annVer，必然弹一次；
   之后每次更新（版本号变了）再弹一次；同一个版本关掉之后就不再弹。 */
function dnaNoticeVer() { return String(DNA_VERSION || ''); }
const DNA_NOTICE_POST = 'https://discord.com/channels/1134557553011998840/1577707845338792037';
const DNA_NOTICE_ATLAS = 'https://discord.com/channels/1134557553011998840/1578065293555535992';

function dnaNoticeSeen() {
    const cur = dnaNoticeVer();
    return !!cur && String((S && S.annVer) || '') === cur;
}

/* 公告按钮上的未读小红点：这一版没看过就亮着，看过后消失 */
function syncNoticeDot() {
    const btn = document.querySelector('#dna-tab [data-dna="noticeBtn"]');
    if (!btn) return;
    const dot = btn.querySelector('.dna-notice-dot');
    if (dot) dot.style.display = dnaNoticeSeen() ? 'none' : '';
}

function maybeShowDnaNotice() {
    if (dnaNoticeSeen()) return false;
    /* 面板刚插进 DOM，先让渲染跑完再弹，不然弹窗会被随后的重排打断 */
    setTimeout(() => { showDnaNotice(); }, 260);
    return true;
}

/* ---------------- 公告里的「我的预设是不是最新」自检 ----------------
   背景：内置预设要不要重装，只看 BUILTIN_PRESET_VER 跟存档里的 seed 版本对不对得上
   （见 ensureDefaultPreset）。这两个数在界面上从来不显示，所以光在公告里写
   「请确认你的上下文预设是最新版」，用户压根没地方确认。这里就地算给他看。

   判定只看两件事：内容指纹是否等于插件自带那份 + 存档里的刷新标记是否等于 BUILTIN_PRESET_VER。
   指纹不同时分三种情况，因为它们该给的建议完全不同：
     - 这份不是插件装的（用户自己导入的同名预设）→ 插件本来就不该动它
     - 刷新标记落后 → 是插件更新过、用户库里还是旧的 → 建议刷新
     - 标记一样却不一样 → 用户在这份内置预设上自己改过 → 刷新会覆盖，得先说清楚 */
const DNA_PRESET_TARGETS = [
    /* 三套内置预设（分部位版）都在「检查我的预设」里过一遍 */
    { scope: 'lib', name: DEFAULT_PRESET_NAME_V2, file: DEFAULT_PRESET_FILE_V2, seedFile: 'seedPreset', seedVer: 'seedPresetVer' },
    { scope: 'gen', name: DEFAULT_GEN_PRESET_NAME_V2, file: DEFAULT_GEN_PRESET_FILE_V2, seedFile: 'seedGenPreset', seedVer: 'seedGenPresetVer' },
    { scope: 'ranobe', name: DEFAULT_RANOBE_PRESET_NAME_V2, file: DEFAULT_RANOBE_PRESET_FILE_V2, seedFile: 'seedRanobePreset', seedVer: 'seedRanobePresetVer' },
    { scope: 'batch', name: DEFAULT_BATCH_PRESET_NAME, file: DEFAULT_BATCH_PRESET_FILE, seedFile: 'seedBatchPreset', seedVer: 'seedBatchPresetVer' }
];

/* FNV-1a 32bit：只为判断「跟插件自带那份一不一样」，不是密码学用途 */
function dnaPresetFingerprint(entries) {
    const list = Array.isArray(entries) ? entries : [];
    let s = '';
    for (const e of list) {
        if (e && typeof e === 'object') {
            s += [e.id, e.name, e.role, e.enabled === false ? 0 : 1, e.triggerMode,
                String(e.triggerWords || ''), String(e.andTriggerWords || ''), e.content].join('\u0001');
        } else {
            s += String(e);
        }
        s += '\u0002';
    }
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        /* h *= 16777619，用移位代替乘法，避免超 32bit 丢精度 */
        h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h.toString(36);
}

async function auditMyPresets() {
    const rows = [];
    for (const t of DNA_PRESET_TARGETS) {
        const mine = presetBag(t.scope)[t.name];
        const row = {
            scope: t.scope,
            label: presetScopeLabel(t.scope),
            name: t.name,
            has: !!mine,
            mineCount: mine && Array.isArray(mine.entries) ? mine.entries.length : 0,
            source: mine ? String(mine.source || '') : '',
            seedVer: mine ? String(S[t.seedVer] || '') : '',
            active: String(activePresetName(t.scope) || ''),
            refCount: 0,
            state: '',
            note: ''
        };
        /* 读插件自带那份（打包在 presets/ 里，跟 ensureDefaultPreset 同一个取法） */
        let ref = null;
        try {
            const url = new URL(t.file, import.meta.url).toString();
            const res = await fetch(url, { cache: 'no-cache' });
            if (!res.ok) row.note = '读取自带预设失败 HTTP ' + res.status;
            else {
                const found = pickPresetsFromFile(await res.json());
                ref = found && Array.isArray(found[t.name]) ? found[t.name] : null;
                if (!ref) row.note = '自带预设文件里找不到「' + t.name + '」';
            }
        } catch (e) {
            row.note = (e && e.message) ? e.message : String(e);
        }
        if (!row.has) {
            row.state = 'miss';
        } else if (!ref) {
            /* 读不到自带那份时退化成只比刷新标记，别硬说用户是旧的 */
            row.state = row.seedVer === BUILTIN_PRESET_VER ? 'unknown' : 'stale';
        } else {
            row.refCount = ref.length;
            const same = dnaPresetFingerprint(ref) === dnaPresetFingerprint(mine.entries);
            if (same) row.state = 'ok';
            else if (row.source && row.source !== '内置默认预设') row.state = 'foreign';
            else if (row.seedVer !== BUILTIN_PRESET_VER) row.state = 'stale';
            else row.state = 'edited';
        }
        rows.push(row);
    }
    return rows;
}

const DNA_AUDIT_HEADLINE = {
    ok: ['✅', '已是最新'],
    stale: ['⚠️', '落后一版'],
    edited: ['✋', '被你改过'],
    foreign: ['📥', '你自己导入的'],
    miss: ['❌', '没装这一份'],
    unknown: ['❓', '无法核对']
};

function dnaAuditRowHtml(r) {
    const hd = DNA_AUDIT_HEADLINE[r.state] || ['•', r.state];
    let detail = '';
    if (r.state === 'ok') detail = r.mineCount + ' 条，跟插件自带那份一模一样';
    else if (r.state === 'stale') detail = '自带已是 ' + BUILTIN_PRESET_VER + '，你库里这份不是最新的'
        + (r.seedVer ? '（标记 ' + r.seedVer + '）' : '（没记刷新标记）')
        + (r.refCount ? '，自带 ' + r.refCount + ' 条 / 你 ' + r.mineCount + ' 条' : '');
    else if (r.state === 'edited') detail = '内容跟自带的不一样（你 ' + r.mineCount + ' 条 / 自带 ' + r.refCount + ' 条）——刷新会把你的改动覆盖掉';
    else if (r.state === 'foreign') detail = '来源记的是「' + (r.source || '未知') + '」，插件不会自动动它';
    else if (r.state === 'miss') detail = '列表里找不到「' + r.name + '」';
    else if (r.note) detail = r.note;
    const canFix = r.state !== 'ok' && r.state !== 'foreign';
    return '<div class="dna-audit-row dna-audit-' + r.state + '">'
        + '<span class="dna-audit-mark">' + hd[0] + '</span>'
        + '<span class="dna-audit-main">'
        + '<b>' + r.label + '</b> · ' + hd[1]
        + '<span class="dna-audit-detail">' + esc(detail) + '</span>'
        + (r.active && r.active !== r.name ? '<span class="dna-audit-detail">当前选中的是「' + esc(r.active) + '」，不是这份内置预设</span>' : '')
        + '</span>'
        + (canFix ? '<button type="button" class="dna-audit-fix" data-notice-fix="' + r.scope + '">更新内置</button>' : '')
        + '</div>';
}

function dnaAuditSummaryHtml(rows) {
    const bad = rows.filter((x) => x.state !== 'ok');
    if (!bad.length) {
        return '<p class="dna-audit-sum dna-audit-sum-ok">三套内置上下文预设都是最新版，可以放心用。</p>';
    }
    return '<p class="dna-audit-sum">有 ' + bad.length + ' 套需要处理。逐条点右边的「更新内置」即可，'
        + '自己导入 / 新建的预设不会被动到。</p>';
}

function showDnaNotice(force) {
    if (!force && dnaNoticeSeen()) return;
    const body = '<div class="dna-notice">'
        /* 置顶：先办正事，再谈感情 */
        + '<div class="dna-notice-check">'
        + '<p class="dna-notice-check-title"><i class="fa-solid fa-circle-exclamation"></i> 先确认一件事：你的上下文预设是不是最新版</p>'
        + '<p>预设的规则改了才会跟着刷新，<b>不是装了新插件就一定会变</b>；'
        + '中途你自己改过、或者从别处导入过同名的，也不会被覆盖。'
        + '用错旧预设的表现通常是：档案字段对不上、标签不闭合、生成的 DNA 缺项。</p>'
        + '<button type="button" class="dna-notice-action dna-notice-action-main" data-notice-audit>'
        + '<i class="fa-solid fa-clipboard-check"></i> 检查我的预设</button>'
        + '<div class="dna-notice-audit-box" data-notice-audit-box style="display:none"></div>'
        + '<p class="dna-notice-thanks">从前佬的恩情还不完呐。</p>'
        + '</div>'
        + '<div class="dna-notice-sep"></div>'
        + '<p class="dna-notice-lead">谢谢你一路用到现在。</p>'
        + '<p><b>档案库在插件区开帖了。</b>一直在用的朋友，麻烦去帖子里点个赞、留句话 ——'
        + '帖子沉下去，后面想找这个插件的人就找不到了。</p>'
        + '<button type="button" class="dna-notice-link" data-notice-link="' + DNA_NOTICE_POST + '">'
        + '<i class="fa-solid fa-thumbs-up"></i> 档案库插件帖</button>'
        + '<div class="dna-notice-sep"></div>'
        + '<p><b>特别鸣谢：oju 大佬</b></p>'
        + '<p>同人库里那 20 万条角色、近 6 万套服装，数据全部来自 oju 大佬整理的同人图鉴。'
        + '没有这份数据，同人库就只是一张空表。</p>'
        + '<button type="button" class="dna-notice-link" data-notice-link="' + DNA_NOTICE_ATLAS + '">'
        + '<i class="fa-solid fa-book-open"></i> 同人图鉴</button>'
        + '<p class="dna-notice-tail">用得顺手，就去点个赞吧。</p>'
        + '<p class="dna-notice-tip"><i class="fa-solid fa-circle-info"></i> 本公告仅在每次更新时自动弹出一次，'
        + '之后想再看，点上面「档案库」标题行右边的「公告」按钮。</p>'
        + '<div class="dna-notice-foot">'
        + '<button type="button" class="dna-notice-action dna-notice-action-main" data-notice-go>去插件帖点赞</button>'
        + '<button type="button" class="dna-notice-action" data-notice-ok>知道了</button>'
        + '</div></div>';
    dnaModalOpen('档案库 · 更新公告', body);
    const mask = dnaModalMask;
    const markSeen = () => {
        S.annVer = dnaNoticeVer();
        try { saveSettings(true); } catch (e) { /* 忽略 */ }
        try { syncNoticeDot(); } catch (e) { /* 忽略 */ }
    };
    /* 弹出来就算看过了：不管用户是点按钮、点遮罩、按 Esc 还是直接把页面关掉，
       这一版都不会再弹第二次 */
    markSeen();
    if (!mask) return;
    mask.querySelectorAll('[data-notice-link]').forEach((a) => {
        a.addEventListener('click', () => {
            const url = a.getAttribute('data-notice-link');
            try { window.open(url, '_blank', 'noopener,noreferrer'); } catch (err) { /* 忽略 */ }
        });
    });
    const ok = mask.querySelector('[data-notice-ok]');
    if (ok) ok.addEventListener('click', () => { markSeen(); dnaModalClose(); });
    const go = mask.querySelector('[data-notice-go]');
    if (go) go.addEventListener('click', () => {
        try { window.open(DNA_NOTICE_POST, '_blank', 'noopener,noreferrer'); } catch (err) { /* 忽略 */ }
        markSeen();
        dnaModalClose();
    });
    /* 「检查我的预设」：结果就地渲染在公告里。不能另开弹窗 ——
       dnaModalOpen 会把当前公告关掉，用户点一下就丢公告了。 */
    const auditBox = mask.querySelector('[data-notice-audit-box]');
    const auditBtn = mask.querySelector('[data-notice-audit]');
    const bindAuditFix = () => {
        if (!auditBox) return;
        auditBox.querySelectorAll('[data-notice-fix]').forEach((b) => {
            b.addEventListener('click', () => {
                const sc = b.getAttribute('data-notice-fix');
                b.disabled = true;
                /* onPresetReseed 自带确认框和 toast；无论刷没刷都重跑一遍自检，让结论跟着变 */
                Promise.resolve(onPresetReseed(sc)).then(() => runAudit()).catch(() => runAudit());
            });
        });
    };
    const runAudit = () => {
        if (!auditBox) return;
        auditBox.style.display = '';
        auditBox.innerHTML = '<p class="dna-audit-sum"><i class="fa-solid fa-spinner fa-spin"></i> 正在核对三套内置预设…</p>';
        auditMyPresets().then((rows) => {
            auditBox.innerHTML = '<div class="dna-audit-list">' + rows.map(dnaAuditRowHtml).join('') + '</div>'
                + dnaAuditSummaryHtml(rows)
                + '<p class="dna-audit-ref">对照基准：插件自带 ' + BUILTIN_PRESET_VER
                + '｜档案库「' + esc(DEFAULT_PRESET_NAME_V2) + '」 · 手动生成「' + esc(DEFAULT_GEN_PRESET_NAME_V2)
                + '」 · 同人库「' + esc(DEFAULT_RANOBE_PRESET_NAME_V2) + '」</p>';
            bindAuditFix();
        }).catch((e) => {
            auditBox.innerHTML = '<p class="dna-audit-sum">自检失败：' + esc(e && e.message ? e.message : e) + '</p>';
        });
    };
    if (auditBtn) auditBtn.addEventListener('click', runAudit);
}

function dnaModalOpen(title, bodyHtml) {
    /* 立即清掉上一个（不等退场动画），否则会短暂同时存在两个 */
    dnaModalClose(true);
    /* 弹窗的观感样式和条目那套一起注入，别指望 dna.css 一定是最新的 */
    try { ensurePresetEntryStyle(); } catch (e) { /* 忽略 */ }
    /* 用原生 <dialog> + showModal()：内容进浏览器的 top layer，
       任何主题 / z-index / 层叠上下文 / transform / overflow 裁剪都盖不住它。
       这是唯一能保证「弹窗一定在最前面」的机制 —— 普通 div 不管 z-index 调多高，
       在这套美化里都可能被压到后面（2026-10-29 反复验证过）。
       它唯一的毛病是滑动时 top layer 偶尔重绘掉帧，那个已经用别的办法压下去了：
       visualViewport 不跟 scroll、弹窗高度不用 dvh、内容区关掉滚动加速。 */
    const mask = document.createElement('dialog');
    /* 直接复用智绘姬本体的编辑弹窗组件（modals.css 里的 .st-chatu8-edit-*），
       遮罩、圆角、按钮、间距全都跟本体一模一样，不用自己造一套。 */
    mask.className = 'st-chatu8-edit-backdrop dna-modal-mask';
    /* 定位和层级一律内联钉死，不吃外部样式表：
       弹窗的「全屏 fixed + 居中」原先只写在 styles/modals.css 的
       .st-chatu8-edit-backdrop 里，那份 CSS 一旦没加载上（缓存 / 加载失败），
       这个节点就退化成 body 末尾的普通块，用户看到的就是「弹窗渲染到页面后面、
       界面出不来」。遮罩色也画在自己身上，任何时刻都在。
       ⚠️ z-index 只能到 2147483000，绝不能写 2147483647：那是 32 位有符号整数上限，
       有的 WebView 会把它溢出成负数，弹窗反而被压到所有内容后面（2026-10-29 踩过）。 */
    mask.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;' +
        'margin:0;padding:10px;box-sizing:border-box;display:grid;place-items:center;' +
        'overflow:hidden;background:rgba(0,0,0,.6);z-index:2147483000;' +
        'max-width:none;max-height:none;min-width:0;min-height:0;border:0;color:inherit';
    mask.innerHTML =
        '<div class="st-chatu8-edit-dialog" role="dialog" aria-modal="true">' +
            '<div class="st-chatu8-edit-title dna-modal-title">' +
                '<span class="dna-modal-tname"><i class="fa-solid fa-dna dna-modal-ticon"></i>' + esc(title) + '</span>' +
                '<button type="button" class="dna-modal-x" data-modal-close="1" title="关闭">&times;</button>' +
            '</div>' +
            '<div class="dna-modal-b">' + bodyHtml + '</div>' +
        '</div>';
    document.body.appendChild(mask);
    dnaModalMask = mask;
    /* 真正进 top layer。老 WebView 没有 showModal 时退化成 [open] 属性，
       节点仍然是内联钉死的全屏 fixed 弹窗，不会消失。 */
    try {
        if (typeof mask.showModal === 'function') mask.showModal();
        else mask.setAttribute('open', '');
    } catch (e) {
        try { mask.setAttribute('open', ''); } catch (e2) { /* 忽略 */ }
    }
    /* Esc：dialog 会自己触发 cancel，接管成走统一关闭流程（含"历史存档 → 返回编辑"） */
    mask.addEventListener('cancel', (e) => {
        e.preventDefault();
        dnaModalClose();
    });
    /* 另外再锁一层背后页面的滚动：滚动穿透会让人"看到主页面里的东西在动" */
    try { dnaLockPageScroll(); } catch (e) { /* 忽略 */ }
    /* 手机：把遮罩对齐到真实可视区（键盘/缩放会让 fixed 定位偏出屏幕） */
    try { dnaFitVisualViewport(mask); } catch (e) { /* 忽略 */ }
    /* 点遮罩空白处关闭，点弹窗内部不关 */
    mask.addEventListener('mousedown', (e) => {
        if (e.target === mask) dnaModalClose();
    });
    const xBtn = mask.querySelector('[data-modal-close]');
    if (xBtn) xBtn.addEventListener('click', () => dnaModalClose());
    const raf = (typeof requestAnimationFrame === 'function')
        ? requestAnimationFrame
        : (fn) => setTimeout(fn, 16);
    raf(() => {
        try { mask.classList.add('dna-modal-show'); } catch (e) { /* 忽略 */ }
    });
    return mask;
}
function dnaModalClose(instant) {
    /* 历史存档查看页这一层：关掉它 = 回到编辑弹窗，不是退出整个编辑 */
    if (!instant && dnaModalBack) {
        const back = dnaModalBack;
        dnaModalBack = null;
        /* 先把这一层真正关掉：back() 里万一因为档案被删 / 被锁而开不出编辑页，
           也不会留下一层点不掉的遮罩把用户卡住 */
        dnaModalClose(true);
        back();
        return;
    }
    dnaModalBack = null;
    if (!instant) REC_EDIT_DRAFT = null;
    const mask = dnaModalMask || document.querySelector('.dna-modal-mask');
    dnaModalMask = null;
    try { dnaUnfitVisualViewport(); } catch (e) { /* 忽略 */ }
    if (!mask) return;
    try { mask.classList.remove('dna-modal-show'); } catch (e) { /* 忽略 */ }
    const dropMask = () => {
        /* 是 <dialog> 就先 close() 退出 top layer，再删节点 */
        try { if (typeof mask.close === 'function' && mask.hasAttribute('open')) mask.close(); } catch (e) { /* 忽略 */ }
        try { if (mask.parentNode) mask.parentNode.removeChild(mask); } catch (e) { /* 忽略 */ }
        try { dnaUnlockPageScroll(); } catch (e) { /* 忽略 */ }
    };
    if (instant) { dropMask(); return; }
    /* 点关闭时留一点退场动画时间 */
    setTimeout(dropMask, 180);
}
/* 弹窗里的保存/取消按钮：统一在这里接线 */
function dnaModalWire(onSave) {
    const mask = dnaModalMask;
    if (!mask) return;
    const save = mask.querySelector('[data-modal-save]');
    const cancel = mask.querySelector('[data-modal-cancel]');
    if (save) save.addEventListener('click', () => { if (onSave) onSave(mask); });
    if (cancel) cancel.addEventListener('click', () => dnaModalClose());
    const first = mask.querySelector('textarea, input[type="text"]');
    /* 手机上不自动聚焦：一聚焦键盘就弹起来，可视高度立刻少一半，看着就像"只显示一半" */
    const coarse = (typeof window.matchMedia === 'function')
        && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (first && !coarse) { try { first.focus(); } catch (e) { /* 忽略 */ } }
}

/* 手机上键盘弹出 / 双指缩放时，position:fixed 的遮罩仍然按"布局视口"定位，
   弹窗会跑到屏幕外。这里把遮罩对齐到 visualViewport 的真实可视区。
   ⚠️ 只跟 resize（键盘 / 缩放），**不跟 scroll**：
   监听 scroll 会让滑动时反复改全屏尺寸，弹窗与遮罩一帧一个样，看着就是一跳一跳地闪。
   而且值没变就干脆不写，避免每次事件都触发一次样式重算 + 重绘。 */
let dnaVVHandler = null;
function dnaFitVisualViewport(mask) {
    if (!mask || !window.visualViewport) return;
    const vv = window.visualViewport;
    let lastKey = '';
    const apply = () => {
        try {
            /* 键盘真的挡住一大截（或双指放大）才对齐可视区；
               平时就用 CSS 的全屏 fixed 居中，自己算反而容易算偏、弹窗跑到屏幕外 */
            const covered = (window.innerHeight || 0) - vv.height;
            const keyboard = (covered > 120 || vv.scale > 1.01);
            const key = keyboard
                ? ('k|' + Math.round(vv.offsetLeft) + '|' + Math.round(vv.offsetTop) +
                   '|' + Math.round(vv.width) + '|' + Math.round(vv.height))
                : 'full';
            if (key === lastKey) return;   /* 值没变就别动样式，动一下就闪 */
            lastKey = key;
            mask.style.position = 'fixed';
            if (keyboard) {
                mask.style.left = vv.offsetLeft + 'px';
                mask.style.top = vv.offsetTop + 'px';
                mask.style.width = vv.width + 'px';
                mask.style.height = vv.height + 'px';
            } else {
                /* 键盘收起 / 没缩放：回到「整屏 fixed 居中」。
                   这里绝对不能写成清理内联（style.x = ''）——定位是 dnaModalOpen
                   内联写死的，清掉就只剩 CSS 兜底，CSS 没加载时弹窗又掉回页面后面。 */
                mask.style.left = '0';
                mask.style.top = '0';
                mask.style.width = '100%';
                mask.style.height = '100%';
            }
        } catch (e) { /* 忽略 */ }
    };
    apply();
    dnaVVHandler = apply;
    vv.addEventListener('resize', apply);
}

function dnaUnfitVisualViewport() {
    const vv = window.visualViewport;
    if (vv && dnaVVHandler) {
        try {
            vv.removeEventListener('resize', dnaVVHandler);
            vv.removeEventListener('scroll', dnaVVHandler);
        } catch (e) { /* 忽略 */ }
    }
    dnaVVHandler = null;
}

/* 预设条目这几条兜底样式，直接注入到 document.head。
   为什么要注入、而不是只写在 dna.css 里：dna.css 是靠 style.css 的 @import 进来的，
   插件整包更新后浏览器常常还拿着缓存里的旧 dna.css——JS 变了、CSS 没变，
   条目就可能被撑歪、手机上的预览和字数也藏不掉。注入的 style 跟着 dna.js 走，不吃这个亏。
   按钮本身的观感（底色 / 圆角 / 边框 / hover）不在这里管，直接用智绘姬本体已经加载的
   .st-chatu8-icon-btn / .st-chatu8-entry-* 那一套，和 LLM「上下文配置」的条目完全一致。 */
let presetEntryStyleDone = false;
function ensurePresetEntryStyle() {
    if (presetEntryStyleDone) return;
    presetEntryStyleDone = true;
    try {
        /* 条目勾选态 + 弹窗观感：跟 dna.css 末尾那段一一对应，
           写在这边是为了 dna.css 被浏览器缓存时也照样生效。 */
        const PRESET_EXTRA_CSS = String.raw`
#st-chatu8-settings #dna-tab .dna-entry-item.is-on{border-color:var(--dna-ok-line,rgba(80,200,120,.45));box-shadow:inset 3px 0 0 var(--dna-ok-line,rgba(80,200,120,.55))}
#st-chatu8-settings #dna-tab .dna-lib-row{transition:border-color .16s,box-shadow .16s,background-color .16s}
#st-chatu8-settings #dna-tab .dna-lib-row:hover{border-color:var(--st-chatu8-accent-secondary,rgba(128,128,128,.6))}
#st-chatu8-settings #dna-tab .dna-item-name-row{display:flex;align-items:center;gap:6px;min-width:0}
#st-chatu8-settings #dna-tab .dna-item-name-row .dna-item-name{flex:1 1 auto;min-width:0}
#st-chatu8-settings #dna-tab .dna-item-name-row .dna-mini-formcur{flex:0 0 auto;margin-left:auto;display:inline-flex;align-items:center;justify-content:center;height:22px;padding:0 6px;color:var(--st-chatu8-accent-primary,#4a90e2)}
#st-chatu8-settings #dna-tab .dna-item-name-row .dna-mini-formcur:hover{background:var(--st-chatu8-accent-primary,#4a90e2);border-color:var(--st-chatu8-accent-primary,#4a90e2);color:var(--st-chatu8-text-highlight,#fff)}
.st-chatu8-edit-backdrop.dna-modal-mask .st-chatu8-edit-dialog{border-radius:12px;box-shadow:0 24px 60px -20px rgba(0,0,0,.65),0 0 0 1px var(--st-chatu8-border-color,rgba(128,128,128,.25))}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-title{display:flex;align-items:center;justify-content:center;padding:2px 32px 10px;font-size:1rem;font-weight:600;letter-spacing:.01em;border-bottom:1px solid var(--st-chatu8-border-color,rgba(128,128,128,.22))}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-tname{display:inline-flex;align-items:center;gap:8px;min-width:0}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-ticon{flex:0 0 auto;font-size:.9rem;color:var(--st-chatu8-accent-primary,#3b82f6)}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-b{min-height:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:auto}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-b label{display:flex;align-items:center;gap:6px;margin-bottom:6px;font-size:.82rem;font-weight:600;color:var(--st-chatu8-text-secondary,inherit)}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-b label::before{content:"";flex:0 0 auto;width:3px;height:12px;border-radius:2px;background:var(--st-chatu8-accent-primary,#3b82f6);opacity:.8}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-b .st-chatu8-text-input,.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-b .st-chatu8-textarea,.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-b .st-chatu8-edit-input{border-radius:8px;background:var(--st-chatu8-bg-tertiary,rgba(128,128,128,.14));border:1px solid var(--st-chatu8-border-color,rgba(128,128,128,.35));transition:border-color .16s,box-shadow .16s}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-b .st-chatu8-text-input:focus,.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-b .st-chatu8-textarea:focus,.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-b .st-chatu8-edit-input:focus{outline:none;border-color:var(--st-chatu8-accent-primary,#3b82f6);box-shadow:0 0 0 3px rgba(59,130,246,.15)}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-sec{display:flex;align-items:center;gap:8px;margin:14px 0 10px;padding-bottom:6px;font-size:.78rem;font-weight:700;letter-spacing:.04em;color:var(--st-chatu8-accent-primary,#3b82f6);border-bottom:1px dashed var(--st-chatu8-border-color,rgba(128,128,128,.28))}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-sec:first-child{margin-top:4px}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-sec i{font-size:.78rem;opacity:.85}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-meta{margin-bottom:10px;padding:8px 10px;border-radius:8px;background:var(--st-chatu8-bg-tertiary,rgba(128,128,128,.12));font-size:.78rem;line-height:1.5}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-foot{margin-top:14px}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-modal-foot .st-chatu8-edit-button.send{box-shadow:0 6px 16px -8px rgba(59,130,246,.75)}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-mini{flex:0 0 auto;padding:2px 10px;font-size:.75rem;line-height:1.6;border-radius:5px;cursor:pointer;color:inherit;border:1px solid var(--st-chatu8-border-color,rgba(128,128,128,.4));background:transparent;transition:background .16s,color .16s}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-mini:hover{background:var(--st-chatu8-accent-secondary,#2563eb);color:var(--st-chatu8-text-highlight,#fff)}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-mini-hist{color:var(--st-chatu8-warn-color,#f0b429);border-color:var(--dna-warn-line,rgba(240,180,41,.5))}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-mini-hist:hover{background:var(--st-chatu8-warn-color,#f0b429);color:#1a1a1a}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-mini-hist:disabled{opacity:.45;cursor:not-allowed}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-hist-editor-list{margin-top:8px}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-hist-item{margin-bottom:6px;padding:6px 8px;border-radius:6px;border:1px solid var(--st-chatu8-border-color,rgba(128,128,128,.3))}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-hist-main{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-hist-t{font-size:.75rem;opacity:.8}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-hist-n{margin-left:auto;font-weight:400;opacity:.7}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-hist-acts{margin-left:auto;display:flex;gap:6px}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-hist-empty{font-size:.74rem;line-height:1.65;opacity:.62}
.dna-ban-chips{display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px;max-height:210px;overflow-y:auto;padding:9px;border:1px solid rgba(127,127,127,.28);border-radius:10px;background:rgba(127,127,127,.07);-webkit-overflow-scrolling:touch}
.dna-ban-chip{display:inline-flex;align-items:center;gap:3px;max-width:100%;padding:3px 4px 3px 9px;border:1px solid rgba(239,68,68,.26);border-radius:7px;background:rgba(239,68,68,.1);color:var(--SmartThemeBodyColor,#e8eaed);font-size:.8rem;line-height:1.4;white-space:nowrap}
.dna-ban-x{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;padding:0;border:none;border-radius:4px;background:transparent;color:rgba(239,68,68,.85);font-size:.9rem;line-height:1;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .15s,color .15s}
.dna-ban-x:hover{background:rgba(239,68,68,.2);color:#ef4444}
.dna-ban-add{display:flex;align-items:center;gap:8px;margin-top:8px}
.dna-ban-add .st-chatu8-text-input{flex:1 1 auto;min-width:0}
.dna-ban-add .st-chatu8-btn{flex:0 0 auto;white-space:nowrap}
.dna-tpl-row{display:flex;align-items:center;gap:8px}
.dna-tpl-row .st-chatu8-select{flex:1 1 auto;min-width:0}
.dna-tpl-row .st-chatu8-select:disabled{opacity:.55;cursor:not-allowed}
.dna-tpl-lock{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.dna-tpl-lock.is-locked{border-color:rgba(240,180,41,.7);color:var(--dna-warn,#f0b429);background:rgba(240,180,41,.12)}
.dna-tpl-lock-icon{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:36px;min-width:36px;padding:0}
.st-chatu8-edit-backdrop.dna-modal-mask{display:grid;place-items:center}
.st-chatu8-edit-backdrop.dna-modal-mask .st-chatu8-edit-dialog{margin:auto}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-rec-field textarea{min-height:84px;max-height:30vh;resize:vertical}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-rec-lock{flex:0 0 auto;margin-left:6px;display:inline-flex;align-items:center;justify-content:center;width:24px;height:22px;padding:0;border-radius:5px;cursor:pointer;color:inherit;border:1px solid var(--st-chatu8-border-color,rgba(128,128,128,.4));background:transparent;transition:background .16s,color .16s,border-color .16s}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-rec-lock>i{font-family:"Font Awesome 6 Free","Font Awesome 5 Free","FontAwesome",sans-serif;font-weight:900;font-style:normal;font-size:.72rem;line-height:1}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-rec-lock:hover{background:var(--st-chatu8-bg-tertiary,rgba(128,128,128,.22))}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-rec-lock.is-locked{color:var(--st-chatu8-warn-color,#f0b429);border-color:var(--dna-warn-line,rgba(240,180,41,.5));background:rgba(240,180,41,.12)}
.st-chatu8-edit-backdrop.dna-modal-mask .dna-rec-locktag{margin-left:6px;font-weight:500;font-size:.74rem;opacity:.75}
.dna-rec-field.is-locked textarea{opacity:.65;cursor:not-allowed}
#st-chatu8-settings #dna-tab .dna-sendfields{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:6px;margin-bottom:6px}
#st-chatu8-settings #dna-tab .dna-sendfield{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;padding:5px 9px;border-radius:6px;border:1px solid var(--st-chatu8-border-color,rgba(128,128,128,.3));background:var(--st-chatu8-bg-secondary,rgba(128,128,128,.1));transition:border-color .16s,background .16s,box-shadow .16s}
#st-chatu8-settings #dna-tab .dna-sendfield:hover{border-color:var(--st-chatu8-accent-secondary,rgba(128,128,128,.6))}
#st-chatu8-settings #dna-tab .dna-sendfield.is-on{border-color:var(--dna-ok-line,rgba(80,200,120,.45));box-shadow:inset 3px 0 0 var(--dna-ok-line,rgba(80,200,120,.55))}
#st-chatu8-settings #dna-tab .dna-sendfield-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.78rem;line-height:1.5;opacity:.45;transition:opacity .16s}
#st-chatu8-settings #dna-tab .dna-sendfield.is-on .dna-sendfield-name{opacity:1}
#st-chatu8-settings #dna-tab .dna-sendfield .st-chatu8-entry-toggle{flex:0 0 auto}
#st-chatu8-settings #dna-tab .dna-photo-wrap{display:flex;align-items:center;justify-content:center;min-height:200px;margin-top:8px;padding:10px;border-radius:8px;border:1px dashed var(--SmartThemeBorderColor,rgba(128,128,128,.35));background:var(--SmartThemeBlurTintColor,rgba(128,128,128,.06))}#st-chatu8-settings #dna-tab .dna-photo-wrap img{max-width:100%;max-height:420px;border-radius:8px;object-fit:contain}#st-chatu8-settings #dna-tab .dna-photo-empty{display:flex;flex-direction:column;align-items:center;gap:8px;opacity:.5;font-size:.8rem}#st-chatu8-settings #dna-tab .dna-photo-empty i{font-size:32px}
.st-chatu8-edit-backdrop.dna-modal-mask{z-index:2147483000!important}
/* 弹窗是原生 <dialog>：定位 / 遮罩色内联写死（见 dnaModalOpen），
   下面两条是必须的兜底 —— 没 [open] 就不许显示（内联 display:grid 否则会把空壳露出来），
   ::backdrop 保持透明（遮罩色已经画在 dialog 自己身上，别叠成两层黑）。 */
dialog.dna-modal-mask:not([open]){display:none!important}
dialog.dna-modal-mask::backdrop{background:transparent!important}
.dna-banner-stop{flex:0 0 auto;display:none;align-items:center;justify-content:center;width:24px;height:24px;margin-left:2px;padding:0;border:1px solid rgba(255,255,255,.55);border-radius:6px;background:rgba(255,255,255,.18);color:#fff;font-size:.66rem;line-height:1;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent;transition:background-color .16s,border-color .16s,transform .12s}
.dna-banner-run .dna-banner-stop{display:inline-flex}
.dna-banner-stop:hover{background:rgba(255,255,255,.34)}
.dna-banner-stop:active{transform:scale(.9)}
.dna-banner-stop i{font-size:.66rem;pointer-events:none}
/* ===== 更新留档：详情底部的历史存档区（与 dna.css 末尾那段对应，防 dna.css 被缓存） ===== */
#st-chatu8-settings #dna-tab .dna-hist{margin-top:14px;padding-top:12px;border-top:1px dashed var(--st-chatu8-border-color,rgba(128,128,128,.35))}
#st-chatu8-settings #dna-tab .dna-hist-h{display:flex;align-items:center;gap:6px;margin-bottom:8px;font-size:.78rem;font-weight:600;opacity:.85}
#st-chatu8-settings #dna-tab .dna-hist-n{margin-left:auto;font-weight:400;opacity:.7}
#st-chatu8-settings #dna-tab .dna-hist-empty{font-size:.74rem;line-height:1.65;opacity:.62}
#st-chatu8-settings #dna-tab .dna-hist-item{margin-bottom:6px;padding:6px 8px;border-radius:6px;border:1px solid var(--st-chatu8-border-color,rgba(128,128,128,.3))}
#st-chatu8-settings #dna-tab .dna-hist-item.is-open{background:rgba(128,128,128,.08)}
#st-chatu8-settings #dna-tab .dna-hist-main{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#st-chatu8-settings #dna-tab .dna-hist-t{font-size:.75rem;opacity:.8}
#st-chatu8-settings #dna-tab .dna-hist-acts{margin-left:auto;display:flex;gap:6px}
#st-chatu8-settings #dna-tab.dna-mobile .dna-hist-acts{margin-left:0;flex:0 0 auto}
#st-chatu8-settings #dna-tab .dna-mini-hist{color:var(--st-chatu8-warn-color,#f0b429);border-color:var(--dna-warn-line,rgba(240,180,41,.5))}
#st-chatu8-settings #dna-tab .dna-mini-hist:hover{background:var(--st-chatu8-warn-color,#f0b429);color:#1a1a1a}
#st-chatu8-settings #dna-tab .dna-mini-hist:disabled{opacity:.45;cursor:not-allowed}
#st-chatu8-settings #dna-tab .dna-hist-body{margin-top:8px}
/* 电脑版：同人资料库 / 世界书生成 —— 搜索与分类并排、条目铺成多列、面板限宽 */
#st-chatu8-settings #dna-tab .dna-lib-filters{display:grid;grid-template-columns:1fr;gap:10px;align-items:end}
#st-chatu8-settings #dna-tab .dna-lib-filters>.st-chatu8-field{margin-bottom:0}
#st-chatu8-settings #dna-tab .dna-lib-filters>.st-chatu8-field:only-child{grid-column:1/-1}
#st-chatu8-settings #dna-tab .dna-search-row{display:flex;align-items:center;gap:8px;min-width:0}
#st-chatu8-settings #dna-tab .dna-search-row>.st-chatu8-text-input{flex:1 1 auto;min-width:0}
#st-chatu8-settings #dna-tab .dna-search-row>.st-chatu8-preset-box-wrapper{flex:0 0 auto}
#st-chatu8-settings #dna-tab.dna-desktop .dna-lib-filters{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
#st-chatu8-settings #dna-tab.dna-desktop .dna-panel[data-dna-panel="ranobe"],
#st-chatu8-settings #dna-tab.dna-desktop .dna-panel[data-dna-panel="ranobewb"]{width:100%;max-width:1180px;margin-left:auto;margin-right:auto}
#st-chatu8-settings #dna-tab.dna-desktop .dna-panel[data-dna-panel="ranobe"] .dna-list,
#st-chatu8-settings #dna-tab.dna-desktop .dna-panel[data-dna-panel="ranobewb"] .dna-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));align-content:start;align-items:start;gap:8px;max-height:560px}
#st-chatu8-settings #dna-tab.dna-desktop .dna-panel[data-dna-panel="ranobe"] .dna-list>.dna-empty,
#st-chatu8-settings #dna-tab.dna-desktop .dna-panel[data-dna-panel="ranobewb"] .dna-list>.dna-empty{grid-column:1/-1}
#st-chatu8-settings #dna-tab.dna-desktop .dna-panel[data-dna-panel="ranobe"] .dna-lib-row,
#st-chatu8-settings #dna-tab.dna-desktop .dna-panel[data-dna-panel="ranobewb"] .dna-lib-row{margin:0}
#st-chatu8-settings #dna-tab.dna-desktop .dna-panel[data-dna-panel="ranobe"] .dna-lib-name,
#st-chatu8-settings #dna-tab.dna-desktop .dna-panel[data-dna-panel="ranobewb"] .dna-lib-name{overflow-wrap:anywhere}

/* ===== 版本与更新 ===== */
.dna-update-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#e5484d;margin-left:6px;vertical-align:middle;box-shadow:0 0 0 2px rgba(229,72,77,.22);animation:dnaUpdPulse 1.6s ease-in-out infinite}
@keyframes dnaUpdPulse{0%,100%{opacity:1}50%{opacity:.42}}
#st-chatu8-settings #dna-tab .dna-btn-update{background:#e5484d;border-color:#e5484d;color:#fff}
#st-chatu8-settings #dna-tab .dna-btn-update:hover{filter:brightness(1.08)}
#st-chatu8-settings #dna-tab .dna-update-note a{color:var(--st-chatu8-accent-primary,#7aa2f7);text-decoration:underline}
#st-chatu8-settings #dna-tab .dna-update-note b{color:#e5484d}


/* ===== 署名「漠漠君」：独占一行，落在操作按钮上方 ===== */
#st-chatu8-settings #dna-tab .dna-status-section .dna-sec-actions{flex-flow:row wrap;justify-content:flex-end}
#st-chatu8-settings #dna-tab .dna-status-section .dna-sec-actions .dna-author-mark{flex:0 0 100%;order:-1;text-align:right;font-size:.7rem;line-height:1.25;letter-spacing:.12em;opacity:.5;margin:0 0 3px}


/* ===== 更新日志 ===== */
#st-chatu8-settings #dna-tab .dna-log-wrap{margin-top:10px;padding-top:8px;border-top:1px dashed var(--st-chatu8-border-color,rgba(128,128,128,.3))}
#st-chatu8-settings #dna-tab .dna-log-toggle{display:flex;align-items:center;gap:6px;width:100%;padding:6px 2px;background:none;border:0;cursor:pointer;font-size:.86rem;font-weight:600;color:var(--st-chatu8-text-secondary,inherit)}
#st-chatu8-settings #dna-tab .dna-log-toggle .dna-log-arrow{margin-left:auto;font-size:.72rem;transition:transform .18s}
#st-chatu8-settings #dna-tab .dna-log-toggle.open .dna-log-arrow{transform:rotate(180deg)}
#st-chatu8-settings #dna-tab .dna-log-list{margin-top:6px;display:flex;flex-direction:column;gap:8px}
#st-chatu8-settings #dna-tab .dna-log-entry{padding:8px 10px;border-left:3px solid var(--st-chatu8-accent-primary,#4a90e2);background:rgba(128,128,128,.08);border-radius:0 6px 6px 0}
#st-chatu8-settings #dna-tab .dna-log-ver{display:flex;align-items:center;gap:6px;font-weight:700;font-size:.88rem}
#st-chatu8-settings #dna-tab .dna-log-badge{font-size:.66rem;padding:1px 6px;border-radius:999px;background:var(--st-chatu8-accent-primary,#4a90e2);color:#fff;font-weight:600}
#st-chatu8-settings #dna-tab .dna-log-badge-cur{background:var(--st-chatu8-text-secondary,#8a94a6)}
#st-chatu8-settings #dna-tab .dna-log-date{margin-left:auto;font-size:.72rem;font-weight:400;opacity:.55}
#st-chatu8-settings #dna-tab .dna-log-changes{margin:6px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:3px}
#st-chatu8-settings #dna-tab .dna-log-changes li{display:flex;gap:6px;font-size:.81rem;line-height:1.55;opacity:.92}
#st-chatu8-settings #dna-tab .dna-log-changes li i{flex:0 0 auto;width:14px;text-align:center;font-size:.75rem;opacity:.85;margin-top:2px}


/* ===== 酒馆后端代理按钮 ===== */
#st-chatu8-settings #dna-tab .dna-proxy-btn.is-on{background:var(--st-chatu8-success-color,#46c07a);border-color:var(--st-chatu8-success-color,#46c07a);color:#fff}
#st-chatu8-settings #dna-tab .dna-proxy-btn.is-on:hover{filter:brightness(1.06)}


/* ===== 全局角色栏位 ===== */
#st-chatu8-settings #dna-tab .dna-global-box{margin-bottom:10px;border:1px solid var(--st-chatu8-border-color,rgba(128,128,128,.3));border-radius:8px;overflow:hidden;background:rgba(128,128,128,.05)}
#st-chatu8-settings #dna-tab .dna-global-box.is-off{opacity:.85}
#st-chatu8-settings #dna-tab .dna-global-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:rgba(128,128,128,.1);border-bottom:1px solid var(--st-chatu8-border-color,rgba(128,128,128,.22))}
#st-chatu8-settings #dna-tab .dna-global-title{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:.88rem}
#st-chatu8-settings #dna-tab .dna-global-toggle.is-on{background:var(--st-chatu8-accent-primary,#4a90e2);border-color:var(--st-chatu8-accent-primary,#4a90e2);color:#fff}
#st-chatu8-settings #dna-tab .dna-global-list{padding:6px}
#st-chatu8-settings #dna-tab .dna-global-empty{padding:10px;font-size:.82rem;line-height:1.6;opacity:.7}
#st-chatu8-settings #dna-tab .dna-mini-copy{color:var(--st-chatu8-accent-primary,#4a90e2)}


/* ===== 全局角色条目上的「复制到本卡」：单独一个带文字的按钮，不跟小图标挤在一排 ===== */
#st-chatu8-settings #dna-tab .dna-item-name-row .dna-copy-to-local{flex:0 0 auto;margin-left:auto;display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;font-size:.74rem;line-height:1;cursor:pointer;border-radius:6px;border:1px solid var(--st-chatu8-accent-primary,#4a90e2);color:var(--st-chatu8-accent-primary,#4a90e2);background:transparent}
#st-chatu8-settings #dna-tab .dna-item-name-row .dna-copy-to-local:hover{background:var(--st-chatu8-accent-primary,#4a90e2);border-color:var(--st-chatu8-accent-primary,#4a90e2);color:var(--st-chatu8-text-highlight,#fff)}
#st-chatu8-settings #dna-tab .dna-item-name-row .dna-copy-to-local i{font-size:.72rem}

`;
        if (document.getElementById('dna-preset-entry-style')) return;
        const st = document.createElement('style');
        st.id = 'dna-preset-entry-style';
        const P = '#st-chatu8-settings #dna-tab';
        st.textContent = [
            /* 整条钉死 76px（两行）：字多就省略号，别想把行撑高 */
            P + ' .dna-entry-line-preset{height:76px;overflow:hidden}',
            P + ' .dna-entry-line-preset .dna-entry-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
            P + ' .dna-entry-line-preset .st-chatu8-entry-preview{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
            /* 那排按钮：不许被压缩，内边距归零（尺寸由内联样式给） */
            P + ' .dna-entry-line-preset .st-chatu8-entry-actions{flex:0 0 auto}',
            P + ' .dna-entry-line-preset .st-chatu8-entry-actions>button{flex:0 0 auto;padding:0}',
            /* 到头了的上下移（第一条的上移 / 最后一条的下移）：灰掉 */
            P + ' .dna-entry-line-preset .st-chatu8-entry-actions>button:disabled,' +
                P + ' .dna-entry-line-preset .st-chatu8-entry-actions>button.is-off{opacity:.3;cursor:not-allowed}',
            /* 手机上：预览收起来，第二行只留按钮；第一行留给名字 */
            P + '.dna-mobile .dna-entry-line-preset .st-chatu8-entry-preview,' +
                P + '.dna-mobile .dna-entry-line-preset .dna-entry-len{display:none}'
        ].join('\n') + PRESET_EXTRA_CSS + RANOBE_VIEW_CSS + SEND_CROW_CSS + LIB_NOTICE_CSS + LIB_NOTICEBTN_CSS + LIB_NOTICETIP_CSS + LIB_NOTICEBTN_CSS_EXTRA + DNA_MODAL_BTN_CSS + LIB_VERTIP_CSS + BATCH_BAR_CSS + UPGRADE_TIP_CSS + BATCH_TAB_CSS;
        document.head.appendChild(st);
    } catch (e) { presetEntryStyleDone = false; }
}

const LIB_NOTICE_CSS = String.raw`
/* 开屏公告 */
#st-chatu8-settings #dna-tab .dna-notice,
.dna-notice{
    font-size:.86rem;
    line-height:1.66
}
.dna-notice p{margin:0 0 10px}
.dna-notice b{font-weight:700}
.dna-notice-lead{opacity:.7}
.dna-notice-tail{opacity:.62;margin-top:12px}
.dna-notice-sep{height:1px;background:rgba(128,128,128,.24);margin:14px 0}
.dna-notice-link{
    display:inline-flex;
    align-items:center;
    gap:7px;
    border:0;
    cursor:pointer;
    margin:2px 0 4px;
    padding:7px 14px;
    border-radius:9px;
    background:rgba(74,144,226,.16);
    color:inherit;
    font-size:.82rem;
    font-weight:600;
    transition:background-color .14s
}
.dna-notice-link:hover{background:rgba(74,144,226,.3)}
.dna-notice-link i{font-size:.86rem}
/* 公告置顶段：上下文预设版本自检 */
.dna-notice-check{
    border:1px solid rgba(74,144,226,.42);
    background:rgba(74,144,226,.10);
    border-radius:10px;
    padding:12px 13px;
    margin:0 0 2px
}
.dna-notice-check-title{
    font-weight:700;
    margin:0 0 6px;
    color:#5aa2ef
}
.dna-notice-check-title i{margin-right:6px}
.dna-notice-check>p{margin:0 0 9px}
.dna-notice-check .dna-notice-action{margin-top:2px}
.dna-notice-audit-box{margin-top:11px}
.dna-audit-list{display:flex;flex-direction:column;gap:6px}
.dna-audit-row{
    display:flex;align-items:flex-start;gap:8px;
    border:1px solid rgba(128,128,128,.28);
    border-radius:8px;
    padding:8px 10px;
    background:rgba(128,128,128,.08)
}
.dna-audit-mark{flex:0 0 auto;font-size:.95rem;line-height:1.45}
.dna-audit-main{flex:1 1 auto;min-width:0;font-size:.86rem;line-height:1.5}
.dna-audit-detail{display:block;opacity:.72;font-size:.78rem;margin-top:2px;word-break:break-word}
.dna-audit-fix{
    flex:0 0 auto;align-self:center;
    border:1px solid rgba(74,144,226,.55);
    background:rgba(74,144,226,.18);
    color:inherit;
    border-radius:7px;
    padding:5px 9px;
    font-size:.78rem;
    cursor:pointer
}
.dna-audit-fix:hover{background:rgba(74,144,226,.34)}
.dna-audit-fix:disabled{opacity:.45;cursor:default}
.dna-audit-ok{border-color:rgba(76,175,80,.5)}
.dna-audit-stale,.dna-audit-edited{border-color:rgba(233,178,51,.55)}
.dna-audit-miss{border-color:rgba(224,82,82,.55)}
.dna-audit-foreign{border-color:rgba(74,144,226,.5)}
.dna-audit-sum{margin:10px 0 0;font-size:.84rem;font-weight:600}
.dna-audit-sum-ok{color:#7ecb86}
.dna-audit-ref{margin:6px 0 0;font-size:.74rem;opacity:.6;word-break:break-word}
/* 置顶段收尾的致谢句：小一号、略淡，不抢业务内容的注意力 */
.dna-notice-thanks{
    margin:11px 0 0;
    font-size:.82rem;
    opacity:.78;
    text-align:right
}
`;
const LIB_NOTICEBTN_CSS = String.raw`
/* 公告条：单独一整行，压在「档案库」标题（漠漠君那行）上面 */
#st-chatu8-settings #dna-tab .dna-notice-bar{margin:0 0 12px}
#st-chatu8-settings #dna-tab .dna-notice-btn{
    display:flex;
    align-items:center;
    gap:9px;
    width:100%;
    border:0;
    padding:9px 13px;
    border-radius:10px;
    background:rgba(74,144,226,.14);
    color:inherit;
    font-size:.83rem;
    line-height:1.4;
    text-align:left;
    cursor:pointer;
    transition:background-color .14s
}
#st-chatu8-settings #dna-tab .dna-notice-btn:hover{background:rgba(74,144,226,.26)}
#st-chatu8-settings #dna-tab .dna-notice-btn>i{font-size:.86rem;opacity:.9;flex:0 0 auto}
#st-chatu8-settings #dna-tab .dna-notice-btn-txt{
    flex:1 1 auto;
    min-width:0;
    overflow:hidden;
    text-overflow:ellipsis;
    white-space:nowrap
}
#st-chatu8-settings #dna-tab .dna-notice-dot{
    flex:0 0 auto;
    width:8px;
    height:8px;
    border-radius:50%;
    background:#f43f5e;
    box-shadow:0 0 0 2px rgba(0,0,0,.16)
}
`;
const LIB_NOTICETIP_CSS = String.raw`
.dna-notice-tip{
    margin:14px 0 0;
    padding:8px 11px;
    border-radius:8px;
    background:rgba(128,128,128,.1);
    font-size:.76rem;
    line-height:1.6;
    opacity:.72
}
.dna-notice-tip i{margin-right:5px;font-size:.74rem}
`;
const LIB_NOTICEBTN_CSS_EXTRA = String.raw`
/* 公告底部按钮：用自己的类，不吃本体 st-chatu8-edit-button（独立版没有那份样式，会变成白块） */
#st-chatu8-tab-dna .dna-notice-foot,
.dna-notice-foot{
    display:flex;
    gap:10px;
    margin-top:16px;
    justify-content:flex-end;
    flex-wrap:wrap
}
.dna-notice-action{
    border:1px solid rgba(128,128,128,.34);
    background:rgba(128,128,128,.12);
    color:inherit;
    padding:8px 18px;
    border-radius:9px;
    font-size:.84rem;
    font-weight:600;
    line-height:1.4;
    cursor:pointer;
    transition:background-color .14s,border-color .14s
}
.dna-notice-action:hover{background:rgba(128,128,128,.24)}
.dna-notice-action-main{
    background:rgba(74,144,226,.94);
    border-color:rgba(74,144,226,.94);
    color:#fff
}
.dna-notice-action-main:hover{background:rgba(74,144,226,1);border-color:rgba(74,144,226,1)}
`;
const DNA_MODAL_BTN_CSS = String.raw`
/* DNA 自己弹窗里的本体按钮：独立版不带 modals.css，这套类原本一条样式都没有，
   按钮会退化成白底白字（看不见）。这里补一套基础样式，选择器只在 .dna-modal-mask
   之内生效，不会影响智绘姬本体。 */
.dna-modal-mask .st-chatu8-edit-buttons{
    display:flex;
    gap:10px;
    margin-top:16px;
    justify-content:flex-end;
    flex-wrap:wrap
}
.dna-modal-mask .st-chatu8-edit-button{
    border:1px solid rgba(128,128,128,.34);
    background:rgba(128,128,128,.12);
    color:inherit;
    padding:8px 18px;
    border-radius:9px;
    font-size:.84rem;
    font-weight:600;
    line-height:1.4;
    cursor:pointer;
    transition:background-color .14s,border-color .14s
}
.dna-modal-mask .st-chatu8-edit-button:hover{background:rgba(128,128,128,.24)}
.dna-modal-mask .st-chatu8-edit-button.send,
.dna-modal-mask .st-chatu8-edit-button.save{
    background:rgba(74,144,226,.94);
    border-color:rgba(74,144,226,.94);
    color:#fff
}
.dna-modal-mask .st-chatu8-edit-button.send:hover,
.dna-modal-mask .st-chatu8-edit-button.save:hover{
    background:rgba(74,144,226,1);
    border-color:rgba(74,144,226,1)
}
.dna-modal-mask .st-chatu8-edit-button:disabled{opacity:.48;cursor:default}
`;
/* 档案批量重做：勾选框 + 工具栏（dna.css 里有逐字相同的一份） */
/* 批量重做页签 */
const BATCH_TAB_CSS = String.raw`
.dna-batch-hero{display:flex;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px}
.dna-batch-hero-t{flex:1 1 240px;min-width:0}
.dna-batch-hero-t h3{margin:0 0 4px}
.dna-batch-hero-t p{margin:0;font-size:0.82rem;line-height:1.7;opacity:0.76}
.dna-batch-hero-t b{font-weight:700;opacity:1}
.dna-batch-count{flex:0 0 auto;padding:5px 11px;border-radius:999px;background:rgba(128,190,255,0.14);font-size:0.82rem;line-height:1.5;white-space:nowrap}
.dna-batch-count b{font-size:1.05rem;font-weight:800}
.dna-batch-cy{margin-left:7px;opacity:0.72}
.dna-batch-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.dna-batch-search{position:relative;flex:1 1 210px;min-width:180px;display:flex;align-items:center}
.dna-batch-search i.fa-magnifying-glass{position:absolute;left:10px;font-size:0.8rem;opacity:0.5;pointer-events:none}
.dna-batch-search input{width:100%;padding-left:30px;padding-right:30px}
.dna-batch-clear{position:absolute;right:6px;width:22px;height:22px;padding:0;border:0;border-radius:50%;background:rgba(128,128,128,0.16);color:inherit;cursor:pointer;font-size:0.72rem;line-height:22px}
.dna-batch-clear:hover{background:rgba(128,128,128,0.3)}
.dna-batch-sel{display:flex;gap:6px;flex-wrap:wrap}
.dna-batch-step{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;font-size:0.84rem}
.dna-batch-step-lb{opacity:0.76}
.dna-batch-num{display:inline-flex;align-items:center;border-radius:8px;overflow:hidden;border:1px solid rgba(128,128,128,0.28)}
.dna-batch-num-btn{width:26px;height:26px;padding:0;border:0;background:rgba(128,128,128,0.12);color:inherit;cursor:pointer;font-size:0.72rem;line-height:1}
.dna-batch-num-btn:hover{background:rgba(128,128,128,0.26)}
.dna-batch-num-v{min-width:30px;text-align:center;font-size:0.95rem;font-weight:800;background:transparent}
.dna-batch-quick{display:inline-flex;gap:5px;margin-left:auto}
.dna-batch-quick button{padding:3px 9px;border-radius:7px;border:1px solid rgba(128,128,128,0.24);background:rgba(128,128,128,0.08);color:inherit;font-size:0.8rem;cursor:pointer}
.dna-batch-quick button:hover{border-color:rgba(128,190,255,0.6);background:rgba(128,190,255,0.14)}
.dna-batch-quick button.is-wide{padding-left:11px;padding-right:11px}
.dna-batch-list{max-height:400px;overflow:auto;display:flex;flex-direction:column;gap:9px}
.dna-batch-grp{display:flex;flex-direction:column;gap:4px}
.dna-batch-grp-hd{display:flex;align-items:center;gap:7px;font-size:0.78rem;font-weight:700;opacity:0.62;padding:2px 2px 0}
.dna-batch-grp-hd span{font-weight:400;padding:0 6px;border-radius:999px;background:rgba(128,128,128,0.16)}
.dna-batch-row{display:flex;align-items:center;gap:9px;padding:7px 10px;border-radius:9px;border:1px solid transparent;background:rgba(128,128,128,0.07);cursor:pointer;transition:background .12s,border-color .12s}
.dna-batch-row:hover{border-color:rgba(128,128,128,0.3);background:rgba(128,128,128,0.12)}
.dna-batch-row.is-on{background:rgba(128,190,255,0.13);border-color:rgba(128,190,255,0.42)}
.dna-batch-row input[type=checkbox]{width:17px;height:17px;flex:0 0 auto;margin:0;cursor:pointer}
.dna-batch-nm{flex:1 1 auto;min-width:0;font-weight:600;overflow-wrap:anywhere}
.dna-batch-st{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;font-size:0.75rem;padding:2px 8px;border-radius:999px;background:rgba(128,128,128,0.16);opacity:0.9}
.dna-batch-st i{font-size:0.68rem}
.dna-batch-st.is-full{background:rgba(120,220,150,0.18);color:#7fd6a0}
.dna-batch-st.is-part{background:rgba(255,190,90,0.18);color:#e9bb74}
.dna-batch-st.is-none{background:rgba(255,120,120,0.16);color:#e89a9a}
.dna-batch-empty{display:flex;align-items:center;gap:9px;padding:20px 12px;border:1px dashed rgba(128,128,128,0.3);border-radius:11px;font-size:0.85rem;opacity:0.7}
.dna-batch-act{margin-top:11px}
.dna-batch-go{font-weight:700}
.dna-batch-go:disabled{opacity:0.5;cursor:not-allowed}
.dna-batch-prog{margin-top:9px;font-size:0.85rem}
.dna-batch-prog:empty{display:none}
.dna-batch-track{height:5px;border-radius:999px;background:rgba(128,128,128,0.18);overflow:hidden;margin-bottom:7px}
.dna-batch-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,rgba(128,190,255,0.75),rgba(150,225,190,0.85));transition:width .35s ease}
.dna-batch-prog-hd{display:flex;align-items:center;gap:7px;padding:7px 10px;border-radius:9px;background:rgba(128,128,128,0.09);line-height:1.6}
.dna-batch-prog-hd.is-done{background:rgba(120,220,150,0.15)}
.dna-batch-prog-hd.is-bad{background:rgba(255,150,90,0.15)}
`;

const UPGRADE_TIP_CSS = String.raw`
/* 升级提示浮层：模板 / 预设换新版时弹一次，10 秒后自己消失，也能手动关（dna.css 里有逐字相同的一份） */
.dna-upgrade-tip{position:fixed;left:50%;top:16%;transform:translateX(-50%) translateY(-14px);z-index:99999;box-sizing:border-box;max-width:min(92vw,520px);padding:13px 38px 13px 15px;border-radius:12px;border:1px solid var(--st-chatu8-accent-primary,#3b82f6);background:var(--st-chatu8-bg-secondary,#1f2937);color:var(--st-chatu8-text-primary,#f5f5f5);box-shadow:0 12px 36px rgba(0,0,0,.45);font-size:.88rem;line-height:1.6;white-space:normal;word-break:break-word;opacity:0;pointer-events:none;transition:opacity .3s ease,transform .3s cubic-bezier(.2,.9,.3,1.15)}
.dna-upgrade-tip.is-on{opacity:1;transform:translateX(-50%) translateY(0);pointer-events:auto}
.dna-upgrade-tip .dna-upgrade-tip-body{display:block}
.dna-upgrade-tip .dna-upgrade-tip-x{position:absolute;top:5px;right:6px;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:inherit;font-size:1.05rem;line-height:1;cursor:pointer;opacity:.65}
.dna-upgrade-tip .dna-upgrade-tip-x:hover{opacity:1;background:rgba(128,128,128,.25)}
`;
const BATCH_BAR_CSS = String.raw`
/* 档案批量重做：勾选框 + 工具栏 */
#st-chatu8-settings #dna-tab .dna-batch-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:7px 10px;margin:0 0 8px;border:1px solid var(--st-chatu8-border-color,rgba(128,128,128,.35));border-radius:8px;background:var(--st-chatu8-bg-tertiary,rgba(128,128,128,.1))}
#st-chatu8-settings #dna-tab .dna-batch-bar .dna-batch-tip{flex:1 1 240px;min-width:0;font-size:.76rem;opacity:.8;display:flex;align-items:center;gap:5px}
#st-chatu8-settings #dna-tab .dna-batch-acts{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#st-chatu8-settings #dna-tab .dna-batch-n{font-size:.76rem;opacity:.85;white-space:nowrap;font-variant-numeric:tabular-nums}
#st-chatu8-settings #dna-tab .dna-batch-preset{max-width:210px;min-width:120px}
#st-chatu8-settings #dna-tab .dna-item .dna-pick{flex:0 0 auto;align-self:center;margin:0 2px 0 0;width:15px;height:15px;cursor:pointer;accent-color:var(--st-chatu8-accent-primary,#3b82f6)}
#st-chatu8-settings #dna-tab .dna-item.dna-item-picked{border-color:var(--st-chatu8-accent-primary,#3b82f6);background:rgba(59,130,246,.1)}
`;
const LIB_VERTIP_CSS = String.raw`
/* 资料库新版本提示条 */
#st-chatu8-settings #dna-tab .dna-ver-tip{
    display:flex;
    align-items:center;
    gap:9px;
    flex-wrap:wrap;
    margin:0 0 10px;
    padding:8px 12px;
    border-radius:9px;
    background:rgba(74,144,226,.14);
    border:1px solid rgba(74,144,226,.32);
    font-size:.8rem;
    line-height:1.5
}
#st-chatu8-settings #dna-tab .dna-vertip-txt{
    flex:1 1 auto;
    min-width:0
}
#st-chatu8-settings #dna-tab .dna-vertip-txt>i{opacity:.85;margin-right:3px}
#st-chatu8-settings #dna-tab .dna-vertip-btn{
    flex:0 0 auto;
    border:0;
    border-radius:7px;
    padding:5px 13px;
    background:rgba(74,144,226,.9);
    color:#fff;
    font-size:.78rem;
    font-weight:600;
    cursor:pointer;
    transition:background-color .14s
}
#st-chatu8-settings #dna-tab .dna-vertip-btn:hover{background:rgba(74,144,226,1)}
`;
const SEND_CROW_CSS = String.raw`
/* 发送数据的勾选行：32px 一行，自绘方框 + 选中左侧色条 + 胶囊标签，
   跟档案库别处的圆角卡片风格一致，但比通用条目行矮一半 */
#st-chatu8-settings #dna-tab .dna-entries[data-dna="sendBookList"],
#st-chatu8-settings #dna-tab .dna-entries[data-dna="sendEntryList"]{
    padding:5px;
    max-height:300px;
    border-radius:10px;
    background:var(--st-chatu8-bg-tertiary,rgba(128,128,128,.1))
}
#st-chatu8-settings #dna-tab .dna-crow{
    position:relative;
    display:flex;
    align-items:center;
    gap:9px;
    height:32px;
    padding:0 10px 0 9px;
    border-radius:7px;
    cursor:pointer;
    font-size:.82rem;
    line-height:1;
    transition:background-color .14s,box-shadow .14s
}
#st-chatu8-settings #dna-tab .dna-crow+.dna-crow{margin-top:1px}
#st-chatu8-settings #dna-tab .dna-crow:hover{background:rgba(128,128,128,.13)}
#st-chatu8-settings #dna-tab .dna-crow.is-on{background:rgba(74,144,226,.1)}
#st-chatu8-settings #dna-tab .dna-crow.is-on::before{
    content:"";
    position:absolute;
    left:0;
    top:7px;
    bottom:7px;
    width:2.5px;
    border-radius:2px;
    background:var(--st-chatu8-accent-primary,#4a90e2)
}
#st-chatu8-settings #dna-tab .dna-crow.is-focus{
    background:rgba(74,144,226,.17);
    box-shadow:inset 0 0 0 1px rgba(74,144,226,.35)
}
#st-chatu8-settings #dna-tab .dna-crow.is-focus::before{
    content:"";
    position:absolute;
    left:0;
    top:7px;
    bottom:7px;
    width:2.5px;
    border-radius:2px;
    background:var(--st-chatu8-accent-primary,#4a90e2)
}
/* 自绘方框：原生 checkbox 太灰，跟别处的圆角风格也不搭 */
#st-chatu8-settings #dna-tab .dna-crow-cb{
    -webkit-appearance:none;
    appearance:none;
    position:relative;
    flex:0 0 auto;
    width:15px;
    height:15px;
    margin:0;
    padding:0;
    border:1.5px solid var(--st-chatu8-border-color,rgba(128,128,128,.55));
    border-radius:4px;
    background:transparent;
    cursor:pointer;
    transition:background-color .14s,border-color .14s
}
#st-chatu8-settings #dna-tab .dna-crow:hover .dna-crow-cb{border-color:var(--st-chatu8-accent-primary,#4a90e2)}
#st-chatu8-settings #dna-tab .dna-crow-cb:checked{
    border-color:var(--st-chatu8-accent-primary,#4a90e2);
    background:var(--st-chatu8-accent-primary,#4a90e2)
}
#st-chatu8-settings #dna-tab .dna-crow-cb:checked::after{
    content:"";
    position:absolute;
    left:4px;
    top:0px;
    width:4px;
    height:8px;
    border:solid #fff;
    border-width:0 2px 2px 0;
    transform:rotate(45deg)
}
#st-chatu8-settings #dna-tab .dna-crow-cb:focus-visible{outline:2px solid rgba(74,144,226,.5);outline-offset:1px}
#st-chatu8-settings #dna-tab .dna-crow-name{
    flex:1 1 auto;
    min-width:0;
    overflow:hidden;
    text-overflow:ellipsis;
    white-space:nowrap;
    transition:font-weight .14s,opacity .14s
}
#st-chatu8-settings #dna-tab .dna-crow.is-on .dna-crow-name{font-weight:500}
/* 「发送数据」条目行的模式胶囊（常驻 / 触发）：比通用胶囊更紧凑，一行放得下两个 */
#st-chatu8-settings #dna-tab .dna-crow .dna-sendmode{padding:2px 7px;font-size:.7rem;gap:4px;flex:0 0 auto}
#st-chatu8-settings #dna-tab .dna-crow .dna-sendmode i{font-size:.68rem;opacity:.85}
/* 胶囊标签：跟随 / 关键词 */
#st-chatu8-settings #dna-tab .dna-crow-tag{
    display:inline-block;
    max-width:38%;
    overflow:hidden;
    text-overflow:ellipsis;
    white-space:nowrap;
    vertical-align:bottom;
    margin-left:5px;
    padding:2px 6px;
    border-radius:999px;
    background:rgba(128,128,128,.18);
    color:var(--st-chatu8-text-secondary,inherit);
    font-size:.68rem;
    font-weight:400;
    line-height:1.25
}
#st-chatu8-settings #dna-tab .dna-crow.is-focus .dna-crow-tag{background:rgba(74,144,226,.22)}
/* 发送数据的工具条：搜索框吃掉剩余宽度，四个图标按钮紧凑排一行 */
#st-chatu8-settings #dna-tab .dna-send-tools{align-items:center;gap:6px;margin-bottom:6px}
/* 世界书那行：搜索框独占一行，下面四个操作按钮等分成四个方格 */
#st-chatu8-settings #dna-tab .dna-send-bookbtns{
    display:grid;
    grid-template-columns:repeat(4,minmax(0,1fr));
    gap:6px;
    margin:0 0 10px
}
#st-chatu8-settings #dna-tab .dna-send-bookbtns .st-chatu8-btn{
    height:30px;
    padding:0 2px;
    font-size:.72rem;
    border-radius:7px;
    display:flex;
    align-items:center;
    justify-content:center;
    white-space:nowrap;
    overflow:hidden;
    text-overflow:ellipsis
}
/* 手机上也保持一排四个：只缩字号和间距，不折行 */
#st-chatu8-settings #dna-tab.dna-mobile .dna-send-bookbtns{gap:4px}
#st-chatu8-settings #dna-tab.dna-mobile .dna-send-bookbtns .st-chatu8-btn{
    height:29px;
    font-size:.66rem;
    padding:0 1px;
    letter-spacing:-.2px
}
#st-chatu8-settings #dna-tab .dna-send-tools .dna-search{flex:1 1 130px;width:auto;max-width:none;min-width:0}
#st-chatu8-settings #dna-tab .dna-send-tools .st-chatu8-btn{
    flex:0 0 auto;
    width:30px;
    height:30px;
    padding:0;
    border-radius:7px;
    display:inline-flex;
    align-items:center;
    justify-content:center;
    font-size:.8rem
}
#st-chatu8-settings #dna-tab .dna-crow-meta{
    flex:0 0 auto;
    font-size:.7rem;
    opacity:.5;
    font-variant-numeric:tabular-nums
}
/* 条目区按世界书分组：组头是一整条可点区域，展开才渲染里面的条目 */
#st-chatu8-settings #dna-tab .dna-send-group{
    margin:0 0 6px;
    border:1px solid var(--st-chatu8-border-color, rgba(128,128,128,.28));
    border-radius:8px;
    overflow:hidden
}
#st-chatu8-settings #dna-tab .dna-send-group:last-child{margin-bottom:0}
#st-chatu8-settings #dna-tab .dna-send-group-hd{
    display:flex;
    align-items:center;
    gap:7px;
    padding:7px 10px;
    cursor:pointer;
    user-select:none;
    font-size:.78rem;
    line-height:1.3
}
#st-chatu8-settings #dna-tab .dna-send-group-hd:hover{background:rgba(128,128,128,.12)}
#st-chatu8-settings #dna-tab .dna-send-group-arrow{
    font-size:.62rem;
    opacity:.55;
    transition:transform .15s ease;
    flex:0 0 auto
}
#st-chatu8-settings #dna-tab .dna-send-group.is-open .dna-send-group-arrow{transform:rotate(90deg)}
#st-chatu8-settings #dna-tab .dna-send-group-name{
    flex:1 1 auto;
    min-width:0;
    overflow:hidden;
    text-overflow:ellipsis;
    white-space:nowrap;
    font-weight:600
}
#st-chatu8-settings #dna-tab .dna-send-group-cnt{
    flex:0 0 auto;
    font-size:.68rem;
    opacity:.62;
    font-variant-numeric:tabular-nums
}
/* 胶囊基类：常驻 / 触发 / 实时 这三个小开关共用。
   以前只有 .dna-grp-chip 这个类名、没有任何样式，按钮就退回浏览器默认外观
   （浅灰白底 + 黑字），深色主题下白得刺眼、文字也糊。这里补上外观；
   具体尺寸仍由下面 .dna-sendmode / .dna-groupmode / .dna-grouplive 覆盖（它们更具体）。 */
#st-chatu8-settings #dna-tab .dna-grp-chip{
    display:inline-flex;
    align-items:center;
    gap:4px;
    padding:2px 7px;
    border-radius:6px;
    border:1px solid var(--st-chatu8-border-color, rgba(128,128,128,.35));
    background:transparent;
    color:var(--st-chatu8-text-primary, inherit);
    font-size:.7rem;
    line-height:1.5;
    cursor:pointer;
    white-space:nowrap;
    transition:background-color .15s ease, border-color .15s ease;
}
#st-chatu8-settings #dna-tab .dna-grp-chip:hover:not(:disabled){
    border-color:var(--st-chatu8-accent-primary, #a855f7);
}
#st-chatu8-settings #dna-tab .dna-grp-chip.is-on{
    background:rgba(168,85,247,.16);
    border-color:rgba(168,85,247,.5);
}
/* 组头右边的整本常驻/触发：比条目行里的胶囊再小一号，两个并着不挤 */
#st-chatu8-settings #dna-tab .dna-send-group-hd .dna-groupmode{
    flex:0 0 auto;
    padding:2px 6px;
    font-size:.66rem;
    gap:3px;
    line-height:1.5
}
#st-chatu8-settings #dna-tab .dna-send-group-hd .dna-groupmode i{font-size:.62rem;opacity:.85}
/* 组头的「实时」开关：跟常驻/触发同一尺寸，打开时用强调色 */
#st-chatu8-settings #dna-tab .dna-send-group-hd .dna-grouplive{
    flex:0 0 auto;
    padding:2px 6px;
    font-size:.66rem;
    gap:3px;
    line-height:1.5
}
#st-chatu8-settings #dna-tab .dna-send-group-hd .dna-grouplive i{font-size:.6rem;opacity:.85}
#st-chatu8-settings #dna-tab .dna-send-group-hd .dna-grouplive.is-on{
    background:rgba(74,144,226,.22);
    border-color:rgba(74,144,226,.55)
}
#st-chatu8-settings #dna-tab .dna-send-group-bd{
    padding:5px 7px 7px;
    border-top:1px solid var(--st-chatu8-border-color, rgba(128,128,128,.2))
}
`;
const RANOBE_VIEW_CSS = String.raw`
#st-chatu8-settings #dna-tab .dna-atlas{display:grid;gap:.6rem;margin:.6rem 0}
#st-chatu8-settings #dna-tab .dna-atlas nav,#st-chatu8-settings #dna-tab .dna-atlas>div{display:flex;align-items:center;gap:.4rem;flex-wrap:wrap}
#st-chatu8-settings #dna-tab .dna-atlas label{display:grid;gap:.25rem;min-width:0}
#st-chatu8-settings #dna-tab .dna-atlas button,#st-chatu8-settings #dna-tab .dna-atlas-row{color:inherit;background:transparent;border:1px solid var(--st-chatu8-border-color,#8886);border-radius:6px;padding:.45rem .65rem;cursor:pointer}
#st-chatu8-settings #dna-tab .dna-atlas button[aria-pressed=true]{border-color:var(--st-chatu8-accent-primary,#4a90e2);font-weight:700}
#st-chatu8-settings #dna-tab .dna-atlas-row{display:grid;grid-template-columns:minmax(0,1fr) auto;width:100%;text-align:start;overflow-wrap:anywhere;margin:.2rem 0}
#st-chatu8-settings #dna-tab .dna-atlas-row small{grid-column:1;opacity:.75}
#st-chatu8-settings #dna-tab .dna-atlas-row span{grid-column:2;grid-row:1/3;align-self:center}
/* 资料库下载进度条 */
#st-chatu8-settings #dna-tab .dna-ranobe-progress{margin:0 0 8px}
#st-chatu8-settings #dna-tab .dna-progress-bar{height:6px;border-radius:999px;background:var(--st-chatu8-border-color,rgba(128,128,128,.25));overflow:hidden}
#st-chatu8-settings #dna-tab .dna-progress-bar>i{display:block;height:100%;border-radius:999px;background:var(--st-chatu8-accent-primary,#4a90e2);transition:width .25s}
#st-chatu8-settings #dna-tab .dna-progress-text{margin-top:4px;font-size:.78rem;opacity:.75;word-break:break-all}
`;

function renderPresetEntries(scope) {
    ensurePresetEntryStyle();
    const box = document.querySelector('#dna-tab [data-dna="' + dkey(scope, 'presetEntries') + '"]');
    if (!box) return;
    const list = presetEntries(undefined, scope);
    if (!list.length) {
        box.innerHTML = '<div class="dna-entries-empty">还没导入预设</div>';
        updatePresetMeta(scope);
        return;
    }
    /* 编辑框只在它所属的那套里展开 */
    const editing = (editingEntry >= 0 && editingScope === scope) ? editingEntry : -1;
    /* 有编辑框展开时把列表放高一点，写长条目才不憋屈 */
    try { box.classList.toggle('dna-entries-editing', editing >= 0); } catch (e) { /* 忽略 */ }
    /* 重绘别把列表滚动位置弹回顶部（条目多的时候调一次顺序就找不到刚才那条了） */
    const keepTop = box.scrollTop;
    box.innerHTML = list.map((e, i) => {
        const on = e.enabled !== false;
        const role = PRESET_ROLES.includes(e.role) ? e.role : 'user';
        const tag = role === 'system' ? 'SYS' : role === 'assistant' ? 'AST' : 'USR';
        const len = String(e.content || '').length;
        const open = (editing === i);
        /* 条目照智绘姬 LLM「上下文配置」的折叠条目做，但排成两行，
           因为手机上塞不下「名字 + 4 个按钮」：
             第一行 = 开关 / 角色徽标 / 条目名称 / 字数（名字独占一行，能看全）
             第二行 = 正文预览 + 上移 / 下移 / 编辑 / 删除 那排按钮
           整条高度钉死 76px，字再多也只是省略号，不会把行撑歪。
           高度与各段宽度都用内联写死，浏览器缓存旧 dna.css 也改变不了这个布局。 */
        const first = i === 0;
        const last = i === list.length - 1;
        const preview = String(e.content || '').replace(/\s+/g, ' ').trim();
        const LINE_STYLE = 'display:flex;flex-direction:column;justify-content:center;gap:6px;' +
            'height:76px;overflow:hidden;padding:6px 10px';
        const ROW_STYLE = 'display:flex;align-items:center;gap:8px;min-width:0;width:100%';
        const NAME_STYLE = 'flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;' +
            'white-space:nowrap;font-weight:500;font-size:0.9rem;line-height:1.2;opacity:' + (on ? '1' : '.45');
        const PREVIEW_STYLE = 'flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;' +
            'font-size:0.82rem;color:var(--st-chatu8-text-secondary, inherit);opacity:' + (on ? '.85' : '.4');
        const IB_STYLE = 'width:30px;height:30px;min-width:30px;padding:0;margin:0;display:inline-flex;' +
            'align-items:center;justify-content:center;flex:0 0 auto;font-size:0.9rem;line-height:1';
        const row = '<div class="dna-entry-line dna-entry-line-preset" style="' + LINE_STYLE + '">'
            /* 第一行：条目名称在这，占满整行宽度 */
            + '<div style="' + ROW_STYLE + '">'
            + '<div class="st-chatu8-entry-toggle" style="flex:0 0 auto" title="启用 / 禁用这条">'
            + '<input type="checkbox"' + (on ? ' checked' : '') + '><span class="st-chatu8-slider"></span></div>'
            + '<span class="st-chatu8-entry-role-badge" data-role="' + role + '" style="flex:0 0 auto">' + tag + '</span>'
            + '<span class="dna-entry-name" style="' + NAME_STYLE + '" title="' + esc(e.name || '') + '">'
            + esc(e.name || ('条目 ' + (i + 1))) + '</span>'
            + '<span class="dna-entry-len" style="flex:0 0 auto">' + len + ' 字</span>'
            + '</div>'
            /* 第二行：预览在左，按钮在右 */
            + '<div style="' + ROW_STYLE + '">'
            + '<span class="st-chatu8-entry-preview" style="' + PREVIEW_STYLE + '" title="' + esc(preview) + '">'
            + esc(preview || '（这条是空的）') + '</span>'
            + '<div class="st-chatu8-entry-actions" style="flex:0 0 auto">'
            + '<button class="st-chatu8-icon-btn dna-entry-ibtn' + (first ? ' is-off' : '') + '" style="' + IB_STYLE + '" data-move="up"' + (first ? ' disabled' : '') + ' title="上移一位（往前挪）"><i class="fa-solid fa-arrow-up"></i></button>'
            + '<button class="st-chatu8-icon-btn dna-entry-ibtn' + (last ? ' is-off' : '') + '" style="' + IB_STYLE + '" data-move="down"' + (last ? ' disabled' : '') + ' title="下移一位（往后挪）"><i class="fa-solid fa-arrow-down"></i></button>'
            + '<button class="st-chatu8-icon-btn st-chatu8-entry-edit dna-entry-edit' + (open ? ' is-open' : '') + '" style="' + IB_STYLE + '" data-edit="' + i + '" title="编辑这条">'
            + '<i class="fa-solid fa-pen"></i></button>'
            + '<button class="st-chatu8-icon-btn danger dna-entry-ibtn" style="' + IB_STYLE + '" data-del="' + i + '" title="删除这条（整份预设不受影响）"><i class="fa-solid fa-trash"></i></button>'
            + '</div>'
            + '</div>'
            + '</div>';
        if (!open) return '<div class="dna-entry-item" data-idx="' + i + '">' + row + '</div>';
        const editor = '<div class="dna-entry-editor" data-editor="' + i + '">'
            + '<div class="dna-editor-row"><label>名称</label>'
            + '<input type="text" class="st-chatu8-text-input" data-ef="name" value="' + esc(e.name || '') + '"></div>'
            + '<div class="dna-editor-row"><label>角色</label>'
            + '<select class="st-chatu8-select" data-ef="role">'
            + PRESET_ROLES.map((r) => '<option value="' + r + '"' + (r === role ? ' selected' : '') + '>' + r + '</option>').join('')
            + '</select></div>'
            + '<div class="st-chatu8-field-col"><label>内容（支持 {{正文}} / {{角色卡设定}} / {{旧档案}} 等占位符）</label>'
            + '<textarea class="st-chatu8-textarea dna-mono" data-ef="content" rows="12">' + esc(e.content || '') + '</textarea></div>'
            + '<div class="dna-actions"><button class="st-chatu8-btn" data-eact="save"><i class="fa-solid fa-check"></i>保存这条</button>'
            + '<button class="st-chatu8-btn" data-eact="cancel">取消</button></div>'
            + '</div>';
        return '<div class="dna-entry-item" data-idx="' + i + '">' + row + editor + '</div>';
    }).join('');
    try { box.scrollTop = keepTop; } catch (e) { /* 忽略 */ }
    updatePresetMeta(scope);
}

/* 上移 / 下移一条：只在这份预设自己的条目数组里换位置。
   顺序＝真正发给 AI 的 messages 顺序，所以挪位置就是改提示词结构。 */
function movePresetEntry(idx, dir, scope) {
    const list = presetEntries(undefined, scope);
    const to = dir === 'up' ? idx - 1 : idx + 1;
    if (!list[idx] || to < 0 || to >= list.length) return false;
    const moved = list.splice(idx, 1)[0];
    list.splice(to, 0, moved);
    /* 正在展开的编辑框按下标记位，位置一变就对不上了，直接收起来 */
    if (editingScope === scope) editingEntry = -1;
    saveSettings(true);
    if (scope !== 'gen') { try { mirrorToChatu8([activePresetName(scope)], scope); } catch (err) { /* 忽略 */ } }
    renderPresetEntries(scope);
    log('预设条目「' + (moved.name || ('#' + (idx + 1))) + '」' + (dir === 'up' ? '上移' : '下移') + '到第 ' + (to + 1) + ' 条（' + presetScopeLabel(scope) + '）');
    return true;
}

/* 删掉一条：只删这一条，整份预设不动 */
function removePresetEntry(idx, scope) {
    const list = presetEntries(undefined, scope);
    const e = list[idx];
    if (!e) return false;
    const nm = String(e.name || ('条目 ' + (idx + 1)));
    if (!confirm('删除预设条目？\n\n' + nm + '\n\n（只删这一条，整份预设和其它条目都不动）')) return false;
    list.splice(idx, 1);
    if (editingScope === scope) editingEntry = -1;
    saveSettings(true);
    if (scope !== 'gen') { try { mirrorToChatu8([activePresetName(scope)], scope); } catch (err) { /* 忽略 */ } }
    renderPresetCard(scope);
    log('已删除预设条目「' + nm + '」（还剩 ' + list.length + ' 条 · ' + presetScopeLabel(scope) + '）');
    return true;
}

/* 保存某一条的修改，并同步到智绘姬那份预设副本 */
function savePresetEntry(idx, patch, scope) {
    const list = presetEntries(undefined, scope);
    const e = list[idx];
    if (!e) return false;
    if (typeof patch.name === 'string') e.name = patch.name.trim() || e.name;
    if (PRESET_ROLES.includes(patch.role)) e.role = patch.role;
    if (typeof patch.content === 'string') e.content = patch.content;
    saveSettings(true);
    if (scope !== 'gen') { try { mirrorToChatu8([activePresetName(scope)], scope); } catch (err) { /* 忽略 */ } }
    return true;
}

/* 只改计数文字，不重绘列表（免得滚动位置被重置） */
function updatePresetMeta(scope) {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const list = presetEntries(undefined, scope);
    const on = list.filter((e) => e.enabled !== false).length;
    const cnt = tab.querySelector('[data-dna="' + dkey(scope, 'presetEntryCount') + '"]');
    if (cnt) cnt.textContent = on + ' / ' + list.length;
    const kv = tab.querySelector('[data-dna="' + dkey(scope, 'presetInfo') + '"]');
    if (kv && list.length) {
        const row = kv.querySelector('.dna-kv-row:nth-child(2) .dna-kv-v');
        if (row) row.textContent = list.length + ' 条（启用 ' + on + '）';
    }
}

/* 全开 / 全关 */
function setAllPresetEntries(on, scope) {
    const list = presetEntries(undefined, scope);
    if (!list.length) return;
    list.forEach((e) => { e.enabled = on; });
    saveSettings(true);
    renderPresetEntries(scope);
    log('预设条目全部' + (on ? '打开' : '关掉') + '（' + list.length + ' 条）');
}

/* ------------------------------ JSON 解析（原样搬自原脚本） ------------------------------ */
function extractBracket(s, open, close) {
    const start = s.indexOf(open);
    if (start < 0) return null;
    let depth = 0, inStr = false, escNext = false;
    for (let i = start; i < s.length; i++) {
        const c = s.charAt(i);
        if (inStr) {
            if (escNext) { escNext = false; continue; }
            if (c === '\\') { escNext = true; continue; }
            if (c === '"') inStr = false;
            continue;
        }
        if (c === '"') { inStr = true; continue; }
        if (c === open) depth++;
        else if (c === close) {
            depth--;
            if (depth === 0) return s.slice(start, i + 1);
        }
    }
    return null;
}

/* 从 AI 回复里挑出「真正装档案的那一段」。
   以前是无脑取第一个代码块：回复里只要在 <dna_archives> 前面还有别的代码块
   （模拟终端输出、运行日志、目录树之类），就会被剥成那一块，
   结束标签和 JSON 一起丢掉，整轮被判成「截断」或「无法解析」。
   现在按优先级挑：
     ① 原文本身就带结束标签 → 一个字都不剥（最保真）
     ② 哪个代码块里有结束标签 → 用哪个
     ③ 其次挑像 JSON 的（以 [ 或 { 开头）
     ④ 都不像才退回第一个代码块 */
function stripFence(t) {
    const s = String(t || '').trim();
    if (hasDnaCloseTag(s)) return s;
    const blocks = [];
    const re = /```[a-zA-Z0-9_-]*[ \t]*\r?\n?([\s\S]*?)```/g;
    let m;
    while ((m = re.exec(s)) !== null) {
        const one = String(m[1] || '').trim();
        if (one) blocks.push(one);
    }
    if (!blocks.length) return s;
    for (const one of blocks) if (hasDnaCloseTag(one)) return one;
    for (const one of blocks) if (/^[\[{]/.test(one)) return one;
    return blocks[0];
}

function jsonTry(s) {
    try {
        const o = JSON.parse(s);
        return (o && typeof o === 'object' && !Array.isArray(o)) ? o : null;
    } catch (e) { return null; }
}

/* 和 jsonTry 一样，但数组也算成功。
   原来所有解析入口都走 jsonTry，而它对数组一律返回 null ——
   所以 AI 直接返回 [{...},{...}] 这种最标准的形式时，前几条解析路全部失效，
   只剩 parseObjects 逐个花括号硬抠，稍有个语法瑕疵就整轮「无法解析」。 */
function jsonTryAny(s) {
    try {
        const o = JSON.parse(s);
        return (o && typeof o === 'object') ? o : null;
    } catch (e) { return null; }
}

/* 一个对象看起来是不是一条档案（用来把"单个角色对象"也认下来） */
function looksLikeProfile(o) {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return false;
    const norm = (k) => String(k).replace(/[\s_\-\/·、]/g, '').toLowerCase();
    const keys = Object.keys(o).map(norm);
    return keys.some((k) => ['姓名', 'name', '名字', '角色名', '角色', '别称', 'alias', 'aliases',
        '核心dna', 'coredna', '外貌特征', 'appearance', '性别年龄', 'genderage'].indexOf(k) >= 0);
}

/* 本次 jsonRepair 是否真的补过引号 / 括号 —— 补过就说明 AI 输出被截断了 */
let jsonRepairFixed = false;

/* 判定「AI 这次把话说完没有」的硬标准：输出里必须出现结束标签。
   预设里 payload_tag 默认就是 dna_archives（内置提示词也要求 <dna_archives>…</dna_archives>），
   另外兼容 task / DNA记录 这几种写法。判断只看有没有闭合标签，不看标签里写了什么。 */
const DNA_CLOSE_TAGS = ['dna_archives', 'payload_tag', 'task', 'DNA记录'];
/* 从已导入的上下文预设里读 {@setvar::payload_tag::XXX@} 的值，一起当结束标签认。
   这样用户把 payload_tag 改成别的名字，也不用改代码。 */
function dnaPayloadTagNames() {
    const names = DNA_CLOSE_TAGS.slice();
    try {
        for (const scope of ["lib", "gen", "ranobe"]) {
            let bag;
            try { bag = presetBag(scope) || {}; } catch (e) { continue; }
            for (const key in bag) {
                const p = bag[key];
                if (!p || !Array.isArray(p.entries)) continue;
                for (const e of p.entries) {
                    const c = String((e && e.content) || "");
                    const m = /\{@setvar::payload_tag::([^@}\s]+)@\}/i.exec(c);
                    if (m && m[1]) {
                        const v = String(m[1]).trim();
                        if (v && names.indexOf(v) < 0) names.push(v);
                    }
                }
            }
        }
    } catch (e) { /* 预设还没加载也不影响，用默认那几个 */ }
    return names;
}

function primaryPayloadTag(prompt) {
    const tx = archiveTransports.get(prompt);
    return tx?.framed ? 'dna_archives' : (tx?.payload || 'dna_archives');
}

function hasDnaCloseTag(raw) {
    const t = String(raw || "").toLowerCase();
    /* 用纯字符串查找而不是正则：标签名里没有需要转义的字符，省得被转义层坑到。
       除了标准写法，还要认几种「其实写了但被转义/加空格」的变形 ——
       AI 老老实实闭合了标签，却因为中间层转义被判成截断，是最冤的一种失败。 */
    return dnaPayloadTagNames().some((k) => {
        const tag = String(k).toLowerCase();
        return t.indexOf("</" + tag + ">") >= 0          /* 标准 */
            || t.indexOf("</" + tag + " >") >= 0         /* 尖括号前多了空格 */
            || t.indexOf("</ " + tag + ">") >= 0         /* 斜杠后多了空格 */
            || t.indexOf("&lt;/" + tag + "&gt;") >= 0    /* 被 HTML 转义 */
            || t.indexOf("<\\/" + tag + ">") >= 0      /* 被反斜杠转义 */
            || t.indexOf("＜/" + tag + "＞") >= 0; /* 全角尖括号 */
    });
}
/* 最近一次 parseProfileList 是否判定为「被截断」 */
let lastProfileTruncated = false;

function jsonRepair(s) {
    let t = String(s)
        .replace(/[\u201c\u201d]/g, '"')
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/,\s*([}\]])/g, '$1');
    /* AI 输出被 max_tokens 截断时，最常见的毛病就是结尾少了 ] 或 }。
       这里扫一遍括号层级，把缺的补齐（字符串内部的括号不计）。 */
    let depthArr = 0, depthObj = 0, inStr = false, esc = false;
    for (let i = 0; i < t.length; i++) {
        const c = t[i];
        if (inStr) {
            if (esc) { esc = false; continue; }
            if (c === '\\') { esc = true; continue; }
            if (c === '"') inStr = false;
            continue;
        }
        if (c === '"') { inStr = true; continue; }
        if (c === '[') depthArr++;
        else if (c === ']') depthArr--;
        else if (c === '{') depthObj++;
        else if (c === '}') depthObj--;
    }
    if (inStr) { t += '"'; jsonRepairFixed = true; }
    /* 截断处往往停在半个键值上，先补个 0 长度的收尾避免语法错 */
    t = t.replace(/,\s*$/, '');
    while (depthObj-- > 0) { t += '}'; jsonRepairFixed = true; }
    while (depthArr-- > 0) { t += ']'; jsonRepairFixed = true; }
    return t;
}

function asProfileArray(x) {
    if (!Array.isArray(x)) return null;
    /* 空数组是合法结果：模型明确表示本轮没有可收录角色，不应被当成解析失败。 */
    return x.filter((v) => v && typeof v === 'object' && !Array.isArray(v));
}

function parseObjects(t) {
    const out = [];
    let pos = 0;
    while (pos < t.length) {
        const i = t.indexOf('{', pos);
        if (i < 0) break;
        const seg = extractBracket(t.slice(i), '{', '}');
        if (!seg) break;
        const o = jsonTry(seg) || jsonTry(jsonRepair(seg));
        if (o && !Array.isArray(o)) out.push(o);
        pos = i + seg.length;
    }
    return out.length ? out : null;
}

/* 纯提取：整体 → 抠数组段 → 逐个花括号，全都同时尝试「原样」和「修复后」 */
function extractProfileList(t) {
    const whole = jsonTryAny(t) || jsonTryAny(jsonRepair(t));
    if (whole) {
        if (Array.isArray(whole)) {
            const arr = asProfileArray(whole);
            if (arr) return arr;
        } else {
            for (const k in whole) {
                const arr = asProfileArray(whole[k]);
                if (arr) return arr;
            }
            /* 只有一个角色对象、也没有外层键：直接当一条档案 */
            if (looksLikeProfile(whole)) return [whole];
        }
    }
    const i = t.indexOf('['), j = t.lastIndexOf(']');
    if (i >= 0 && j > i) {
        const seg = t.slice(i, j + 1);
        const got = jsonTryAny(seg) || jsonTryAny(jsonRepair(seg));
        const arr = Array.isArray(got) ? asProfileArray(got) : null;
        if (arr) return arr;
    }
    return parseObjects(t);
}

/* 只收外层容器内独立配对的角色块；JSON 字符串里的标签是数据。 */
function parseFramedProfiles(raw) {
    const text = String(raw || '');
    let start = text.indexOf('<dna_archives>'), payloadFrom = 0;
    const plan = text.indexOf('<director_thinking>');
    if (plan >= 0 && (start < 0 || plan < start)) {
        const end = text.indexOf('</director_thinking>', plan);
        if (end < 0) { lastProfileTruncated = true; return null; }
        payloadFrom = end + '</director_thinking>'.length;
        start = text.indexOf('<dna_archives>', payloadFrom);
    }
    if (start < 0) {
        lastProfileTruncated = !text.includes('</dna_archives>', payloadFrom);
        return null;
    }
    const body = start + '<dna_archives>'.length;
    const tokens = /<\/?(?:dna|dna_archives)\b[^<>]*>|"(?:\\[\s\S]|[^"\\])*"/gi;
    tokens.lastIndex = body;
    const list = [];
    let depth = 0, block = -1, validPair = false, m;
    while ((m = tokens.exec(text))) {
        const tag = m[0];
        if (tag[0] === '"') continue;
        if (tag === '</dna_archives>') {
            lastProfileTruncated = depth > 0;
            if (lastProfileTruncated) return null;
            return list.length || !text.slice(body, m.index).trim() ? list : null;
        }
        if (/^<\/?dna_archives\b/i.test(tag)) break;
        if (tag[1] !== '/') {
            if (depth++ === 0) block = tokens.lastIndex;
            validPair = depth === 1 && tag === '<dna>';
        } else if (depth > 0 && --depth === 0 && validPair && tag === '</dna>') {
            const obj = jsonTry(text.slice(block, m.index));
            const prof = obj && normalizeProfile(obj, obj['姓名']);
            if (prof && String(prof['姓名'] || '').trim()) list.push(obj);
        }
    }
    lastProfileTruncated = true;
    return null;
}

function parseProfileList(txt, prompt) {
    lastProfileTruncated = false;
    jsonRepairFixed = false;
    if (archiveTransports.get(prompt)?.framed || /<\/?dna\b/i.test(String(txt || ''))) return parseFramedProfiles(txt);
    const t = stripFence(txt);
    /* 硬标准：结束标签都没有，说明 AI 话没说完 —— 不用尝试解析，直接判截断。
       注意先在「原文」上找一次：stripFence 只要发现代码块就只留块内内容，
       如果 AI 把 JSON 套在 ``` 里、而 </dna_archives> 写在代码块外面，
       剥完就看不见标签了，内容明明是完整的却被判成截断。 */
    const closedByTag = hasDnaCloseTag(txt) || hasDnaCloseTag(t);
    /* 仍然尝试解析一次：即便这轮要判截断，也想把解析出来的角色名写进日志，方便定位。
       剥离后的内容解析不出来时，再拿原文试一次 —— stripFence 只取第一个代码块，
       回复里一旦有别的代码块（模拟终端输出之类）排在 <dna_archives> 前面，
       剥离结果就既没有标签也不是 JSON，只修标签判定的话会从「判截断」变成「判无法解析」，
       照样进不了库。 */
    const list = extractProfileList(t) || (t !== txt ? extractProfileList(txt) : null);
    /* 判定截断：只看一件事 —— 输出里有没有结束标签 </dna_archives>
       （或 </payload_tag> / </task> / </DNA记录>，以及预设里自定义的 payload_tag）。
       有标签 = AI 把话说完；没标签 = 没说完。
       括号是否完整不再参与判定（JSON 缺括号仍会尽量补全解析，但那属于"内容瑕疵"，不据此拦截）。
       一旦判定截断，本轮解析出的几条全部丢弃：宁可这轮不记让人重跑，
       也不要把半截数据写进档案库（会把它覆盖到的字段清空）。
       注意顺序：标签判断必须在「解析失败就返回」之前。否则模型没给结束标签、JSON 又被截断
       到解析不出来时，会先走「无法解析」分支，用户永远看不到截断横幅。 */
    if (!closedByTag) {
        lastProfileTruncated = true;
        const n = list ? list.length : 0;
        const names = list ? list.map((x) => (x && (x['姓名'] || x.name || x['名字'])) || '').filter(Boolean).slice(0, 3) : [];
        const why = '没检测到结束标签 </dna_archives>';
        const rawLen = String(txt || '').length;
        const tail = String(txt || '').slice(-150).replace(/\s+/g, ' ');
        log('判定为截断：' + why + ' → 本轮 ' + n + ' 条档案全部不收录' + (names.length ? '（涉及：' + names.join('、') + (n > 3 ? ' 等' : '') + '）' : '')
            + '｜拿到 ' + rawLen + ' 字' + (rawLen ? '' : '（0 字 = 根本没收到内容）')
            + '｜结尾：' + (tail || '（空）'), 'error');
        log('建议：调低「AI 回复上限」或减少一次要记的内容，再重跑一次；也确认预设里「防截断」那条没被删', 'error');
        return null;
    }
    if (!list) return null;
    return list;
}

function normalizeProfile(raw, name) {
    if (!raw) return null;
    const norm = (s) => String(s).replace(/[\s_\-\/·、]/g, '').toLowerCase();
    const flat = {};
    for (const k in raw) {
        if (raw[k] !== undefined && raw[k] !== null) flat[norm(k)] = String(raw[k]).trim();
    }
    const pick = (...keys) => {
        for (const k of keys) {
            const v = flat[norm(k)];
            if (v) return v;
        }
        return '';
    };
    /* 模板字段 → AI 可能用的别名（自定义字段没别名，就按字段名本身取） */
    const ALIAS = {
        '别称': ['别称', '别名', '小名', '外号', '绰号', '花名', '昵称', 'alias', 'aliases', 'nickname', 'nicknames'],
        '性别/年龄': ['性别/年龄', '性别年龄', '性别', '年龄', 'gender_age', 'gender', 'age'],
        '外貌特征': ['外貌特征', '外貌', '外观', '外貌描述', 'appearance', 'looks'],
        '当前衣着/装扮': ['当前衣着/装扮', '当前衣着', '当前装扮', '衣着', '装扮', '服装', 'current_outfit', 'outfit'],
        /* 旧字段（核心DNA / 服装DNA / 外貌串 / 服装串）的别名保留着：
           旧档案里还是这些字段名，详情页与导出要靠它们认回内容，别删。 */
        '核心DNA': ['核心DNA', '核心dna', 'core_dna', 'DNA', '核心基因'],
        '服装DNA': ['服装DNA', '服装dna', 'clothing_dna', '服饰DNA', '衣物DNA'],
        '头部DNA': ['头部DNA', '头部dna', 'head_dna', 'headDNA', '面部DNA'],
        '上半身DNA': ['上半身DNA', '上半身dna', 'upper_dna', 'upperbody_dna', '上半身基因'],
        '下半身DNA': ['下半身DNA', '下半身dna', 'lower_dna', 'lowerbody_dna', '下半身基因'],
        '上半身服装': ['上半身服装', '上半身衣物', '上装', 'upper_clothing', 'upper_outfit'],
        '下半身服装': ['下半身服装', '下半身衣物', '下装', 'lower_clothing', 'lower_outfit'],
        '本名': ['本名', '原名', '原始姓名', 'original_name', 'realname'],
        '外貌串': ['外貌串', '外貌提示词', '外貌prompt', 'appearance_prompt', 'appearanceprompt'],
        '服装串': ['服装串', '服装提示词', '服装prompt', 'outfit_prompt', 'outfitprompt'],
        '上半身外貌串': ['上半身外貌串', '上半身外貌提示词', 'upper_appearance_prompt'],
        '下半身外貌串': ['下半身外貌串', '下半身外貌提示词', 'lower_appearance_prompt'],
        '上半身服装串': ['上半身服装串', '上半身服装提示词', 'upper_outfit_prompt'],
        '下半身服装串': ['下半身服装串', '下半身服装提示词', 'lower_outfit_prompt']
    };
    const out = { '姓名': pick('姓名', 'name', '名字', '角色名', '角色') || name };
    let filled = 0;
    for (const f of tplFields()) {
        if (f === '姓名') continue;
        const keys = ALIAS[f] ? [f].concat(ALIAS[f]) : [f];
        // 旧预设缺键不代表装备被移除；只有显式空值才清空。
        if (f === '武器装备DNA' && !Object.hasOwn(flat,norm(f))) continue;
        const v = pick.apply(null, keys);
        out[f] = v;
        if (v) filled++;
    }
    if (!filled) return null;
    return out;
}


/* ------------------------------ AI 调用 ------------------------------ */

/* 智绘姬 LLM 配置列表（全部） */
/* 档案库自己的「配置覆盖层」：在档案库页签里切渠道 / 填 Vertex 凭据 / 改模型，
   只写这张表，智绘姬的 llm_profiles 一个字都不动。读的时候合并成生效配置。
   表结构：{ 配置名: { channel_type, vertex_credentials, vertex_location, vertex_model, ... } } */
function profileOverride(name, create) {
    if (!name) return null;
    if (!S.profileOverrides || typeof S.profileOverrides !== 'object' || Array.isArray(S.profileOverrides)) {
        if (!create) return null;
        S.profileOverrides = {};
    }
    if (!S.profileOverrides[name] && create) S.profileOverrides[name] = {};
    return S.profileOverrides[name] || null;
}

function allProfiles() {
    let base = {};
    try {
        const ch = extension_settings[CHATU8];
        if (ch && ch.llm_profiles && typeof ch.llm_profiles === 'object') base = ch.llm_profiles;
    } catch (e) { base = {}; }
    const ov = (S.profileOverrides && typeof S.profileOverrides === 'object') ? S.profileOverrides : null;
    if (!ov || !Object.keys(ov).length) return base;
    const out = {};
    for (const k of Object.keys(base)) {
        out[k] = (ov[k] && typeof ov[k] === 'object') ? Object.assign({}, base[k], ov[k]) : base[k];
    }
    /* 覆盖层里有、智绘姬没有的配置名：允许它单独存在（没装智绘姬时的备用 API） */
    for (const k of Object.keys(ov)) {
        if (!(k in out) && ov[k] && typeof ov[k] === 'object') out[k] = Object.assign({}, ov[k]);
    }
    return out;
}

/* DNA 自己选的那份配置名；没选过就跟着智绘姬当前那份走（只读，不写回）。
   scope：lib = 档案库（默认），gen = 手动生成。手动生成没单独选过时沿用档案库那份。 */
function currentProfileName(scope) {
    const list = allProfiles();
    /* 手动生成：先看自己选的那份，没选/已失效就退到档案库那份，再退到智绘姬当前那份 */
    const tries = scope === 'gen' ? [S.llmProfileGen, S.llmProfile]
        : (scope === 'ranobe' ? [S.llmProfileRanobe, S.llmProfileGen, S.llmProfile]
            /* 批量重做：自己选的配置优先，没选就跟着手动生成那份走，再退到档案库 */
            : (scope === 'batch' ? [S.llmProfileBatch, S.llmProfileGen, S.llmProfile] : [S.llmProfile]));
    for (const n of tries) { if (n && list[n]) return n; }
    try {
        const ch = extension_settings[CHATU8];
        const fallback = (ch && ch.current_llm_profile) || '';
        if (fallback && list[fallback]) return fallback;
    } catch (e) { /* 忽略 */ }
    return '';
}

/* 只改 DNA 自己的选择，绝不碰智绘姬的 current_llm_profile */
function switchProfile(name, scope) {
    if (!name) return false;
    if (!allProfiles()[name]) return false;
    if (scope === 'gen') S.llmProfileGen = name;
    else if (scope === 'ranobe') S.llmProfileRanobe = name;
    else if (scope === 'batch') S.llmProfileBatch = name;
    else S.llmProfile = name;
    saveSettings(true);
    return true;
}

/* 把下拉框填成智绘姬那几份配置（scope：lib / gen 各一个下拉） */
function fillProfileSelect(scope) {
    const sel = document.querySelector('#dna-tab [data-dna="' + dkey(scope, 'profileSelect') + '"]');
    if (!sel) return;
    const list = allProfiles();
    const names = Object.keys(list);
    const cur = currentProfileName(scope);
    if (!names.length) {
        sel.innerHTML = '<option value="">（智绘姬里还没有 LLM 配置）</option>';
        sel.value = '';
        return;
    }
    sel.innerHTML = names.map((n) => {
        const p = list[n] || {};
        const m = String(p.model || '未选模型');
        return '<option value="' + esc(n) + '">' + esc(n) + ' · ' + esc(m) + '</option>';
    }).join('');
    sel.value = list[cur] ? cur : names[0];
}

/* 把当前配置的全部字段摊开展示（scope：lib / gen 各一块） */
function renderConfigDetail(scope) {
    /* 「去 LLM 页签编辑」下面那张配置表没什么用，已经去掉；这里只负责渠道块 */
    renderChannelBox(scope);
}

/* 渠道切换 + Vertex 专属字段：放在「LLM 配置」标题下面、选配置那一行上面 */
const VERTEX_LOCATIONS = [
    ['us-central1', 'us-central1（爱荷华·推荐）'],
    ['us-east4', 'us-east4（北弗吉尼亚）'],
    ['asia-east1', 'asia-east1（台湾）'],
    ['europe-west1', 'europe-west1（比利时）'],
    ['global', 'global（全球端点）']
];
const VERTEX_MODELS = [
    'gemini-4-argon',
    'gemini-3.8-flash',
    'gemini-2.5-flash',
    'gemini-2.5-pro',
    'gemini-2.0-flash',
    'gemini-1.5-pro',
    'gemini-1.5-flash'
];

function renderChannelBox(scope) {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const box = tab.querySelector('[data-dna="' + dkey(scope, 'channelBox') + '"]');
    const row = tab.querySelector('[data-dna="' + dkey(scope, 'profileRow') + '"]');
    const p = chatu8Profile(scope);
    const isVertex = !!(p && String(p.channel_type || 'openai') === 'vertex');
    /* Vertex 渠道下不让你选「哪份配置」：凭据、地区、模型都在下面这块里填 */
    if (row) row.style.display = isVertex ? 'none' : '';
    if (!box) return;
    if (!p) { box.innerHTML = ''; return; }
    const sc = esc(scope);
    /* 样式全部沿用智绘姬那一套（st-chatu8-field / st-chatu8-btn / st-chatu8-select …），
       不再自己造背景块，免得跟旁边的「使用哪份配置」看起来不是一家人 */
    const btn = (val, label, icon) => '<button type="button" class="st-chatu8-btn' + ((isVertex ? 'vertex' : 'openai') === val ? ' active' : '')
        + '" data-dna-channel="' + val + '" data-dna-scope="' + sc + '" style="padding:4px 14px;font-size:13px;border-radius:6px;cursor:pointer">'
        + '<i class="' + icon + '"></i>' + label + '</button>';

    let html = '<div class="st-chatu8-field"><label>渠道</label>'
        + '<div class="st-chatu8-profile-controls" style="gap:6px">'
        + btn('openai', 'OpenAI 渠道', 'fa-solid fa-bolt')
        + btn('vertex', 'Vertex 渠道', 'fa-brands fa-google')
        + '</div></div>';

    if (!isVertex) {
        box.innerHTML = html;
        return;
    }

    const cr = p.vertex_credentials || {};
    const curLoc = String(p.vertex_location || 'us-central1').trim() || 'us-central1';
    const curModel = String(p.vertex_model || '').trim();
    const locKnown = VERTEX_LOCATIONS.some((x) => x[0] === curLoc);
    const modelKnown = VERTEX_MODELS.indexOf(curModel) >= 0;
    const locOpts = VERTEX_LOCATIONS.map((x) =>
        '<option value="' + x[0] + '"' + (locKnown && curLoc === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'
    ).join('') + '<option value="custom"' + (locKnown ? '' : ' selected') + '>自定义区域...</option>';
    const modelOpts = VERTEX_MODELS.map((m) =>
        '<option value="' + m + '"' + (modelKnown && curModel === m ? ' selected' : '') + '>' + m + '</option>'
    ).join('') + '<option value="custom"' + (modelKnown ? '' : ' selected') + '>自定义模型名称...</option>';

    html += '<div class="st-chatu8-field"><label>GCP 服务账号凭证 (Service Account JSON)</label>'
        + '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">'
        + '<button type="button" class="st-chatu8-btn" data-dna-verteximport="' + sc + '"><i class="fa-solid fa-file-import"></i>导入 JSON 凭据文件</button>'
        + '<input type="file" accept=".json,application/json" style="display:none" data-dna-vertexfile="' + sc + '">'
        + '<span class="dna-hint dna-hint-inline" style="margin:0">'
        + (cr.client_email ? '已导入凭据文件' : '尚未导入凭据文件') + '</span>'
        + '</div>'
        + (cr.client_email
            ? '<div class="dna-hint dna-hint-inline" style="margin-top:6px">项目 ID：' + esc(String(cr.project_id || '-'))
              + ' · 客户端邮箱：' + esc(String(cr.client_email)) + '</div>'
            : '')
        + '</div>'
        + '<div class="st-chatu8-field"><label>部署地区 (Location)</label>'
        + '<div class="st-chatu8-profile-controls" style="flex-wrap:wrap;gap:8px">'
        + '<select class="st-chatu8-select" data-dna-vertexlocsel="' + sc + '" style="flex:0 0 auto;min-width:150px">' + locOpts + '</select>'
        + '<input type="text" class="st-chatu8-text-input" data-dna-vertexloc="' + sc + '" value="' + esc(curLoc) + '" placeholder="输入区域代码，例如 us-central1" style="flex:1;min-width:140px">'
        + '</div></div>'
        + '<div class="st-chatu8-field"><label>Vertex 模型选择</label>'
        + '<div class="st-chatu8-profile-controls" style="flex-wrap:wrap;gap:8px">'
        + '<select class="st-chatu8-select" data-dna-vertexmodelsel="' + sc + '" style="flex:0 0 auto;min-width:150px">' + modelOpts + '</select>'
        + '<input type="text" class="st-chatu8-text-input" data-dna-vertexmodel="' + sc + '" value="' + esc(curModel) + '" placeholder="选择或输入 Vertex 模型名称" style="flex:1;min-width:140px">'
        + '</div></div>';

    box.innerHTML = html;
}

/* ------------------------------ 渠道切换 / Vertex 字段（三份配置共用） ------------------------------ */
function setProfileChannel(scope, channel) {
    const name = currentProfileName(scope);
    const p = name ? allProfiles()[name] : null;
    if (!p) { toast('上面还没选中 LLM 配置', 'error'); return; }
    const want = channel === 'vertex' ? 'vertex' : 'openai';
    if (String(p.channel_type || 'openai') === want) return;
    const ov = profileOverride(name, true);
    if (!ov) { toast('上面还没选中 LLM 配置', 'error'); return; }
    ov.channel_type = want;   /* 只写档案库自己的覆盖层 */
    saveSettings(true);
    renderConfigDetail(scope);
    updateModelHint(scope);
    toast(want === 'vertex' ? '已切到 Vertex 渠道：在这块里导入凭据、填地区与模型' : '已切到 OpenAI 渠道');
}

function setProfileVertexField(scope, key, value) {
    const name = currentProfileName(scope);
    const p = name ? allProfiles()[name] : null;
    if (!p || !name) return;
    const ov = profileOverride(name, true);
    if (!ov) return;
    ov[key] = value;   /* 只写档案库自己的覆盖层 */
    saveSettings(true);
    renderConfigDetail(scope);
    updateModelHint(scope);
}

function importProfileCredentials(scope, file) {
    const name = currentProfileName(scope);
    const p = name ? allProfiles()[name] : null;
    if (!p) { toast('上面还没选中 LLM 配置', 'error'); return; }
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const j = JSON.parse(String(reader.result || ''));
            if (!j || !j.client_email || !j.private_key) {
                throw new Error('这不像 GCP 服务账号 JSON（缺 client_email / private_key）');
            }
            const ov = profileOverride(name, true);
            if (!ov) throw new Error('配置名丢失了，重新选一次上面的配置');
            ov.vertex_credentials = j;   /* 只写档案库自己的覆盖层 */
            if (!String(p.vertex_model || ov.vertex_model || '').trim()) ov.vertex_model = 'gemini-2.5-flash';
            saveSettings(true);
            renderConfigDetail(scope);
            updateModelHint(scope);
            toast('凭据已导入' + (j.project_id ? '（项目 ' + j.project_id + '）' : ''));
        } catch (e) {
            toast('导入失败：' + ((e && e.message) || e), 'error');
        }
    };
    reader.onerror = () => toast('读文件失败', 'error');
    reader.readAsText(file);
}

function bindLlmChannelControls(tab) {
    if (!tab || tab.dataset.llmChannelBound === '1') return;
    tab.dataset.llmChannelBound = '1';
    tab.addEventListener('click', (e) => {
        const t = e.target;
        if (!t || !t.closest) return;
        const b = t.closest('[data-dna-channel]');
        if (b) {
            e.preventDefault();
            setProfileChannel(b.dataset.dnaScope, b.dataset.dnaChannel);
            return;
        }
        const imp = t.closest('[data-dna-verteximport]');
        if (imp) {
            e.preventDefault();
            const inp = tab.querySelector('[data-dna-vertexfile="' + imp.dataset.dnaVerteximport + '"]');
            if (inp) inp.click();
        }
    });
    tab.addEventListener('change', (e) => {
        const t = e.target;
        if (!t || !t.matches) return;
        if (t.matches('[data-dna-vertexfile]')) {
            const f = t.files && t.files[0];
            if (f) importProfileCredentials(t.dataset.dnaVertexfile, f);
            try { t.value = ''; } catch (e2) { /* 忽略 */ }
            return;
        }
        if (t.matches('[data-dna-vertexlocsel]')) {
            const sc = t.dataset.dnaVertexlocsel;
            const v = String(t.value || '');
            if (v === 'custom') {
                const inp = tab.querySelector('[data-dna-vertexloc="' + sc + '"]');
                if (inp) { try { inp.focus(); inp.select && inp.select(); } catch (e3) { /* 忽略 */ } }
                return;
            }
            setProfileVertexField(sc, 'vertex_location', v);
            return;
        }
        if (t.matches('[data-dna-vertexmodelsel]')) {
            const sc = t.dataset.dnaVertexmodelsel;
            const v = String(t.value || '');
            if (v === 'custom') {
                const inp = tab.querySelector('[data-dna-vertexmodel="' + sc + '"]');
                if (inp) { try { inp.focus(); inp.select && inp.select(); } catch (e3) { /* 忽略 */ } }
                return;
            }
            setProfileVertexField(sc, 'vertex_model', v);
            return;
        }
        if (t.matches('[data-dna-vertexloc]')) {
            setProfileVertexField(t.dataset.dnaVertexloc, 'vertex_location', String(t.value || '').trim() || 'us-central1');
            return;
        }
        if (t.matches('[data-dna-vertexmodel]')) {
            setProfileVertexField(t.dataset.dnaVertexmodel, 'vertex_model', String(t.value || '').trim());
        }
    });
}

/* 当前选中的那份配置（填了地址和模型才算可用） */
function chatu8Profile(scope) {
    const name = currentProfileName(scope);
    if (!name) return null;
    const p = allProfiles()[name];
    return (p && typeof p === 'object') ? p : null;
}

function resolveApi(scope) {
    const p = chatu8Profile(scope);
    if (!p) throw new Error('智绘姬里还没有 LLM 配置：请到「LLM」页签新建一份并填好地址、Key、模型');
    const extras = apiExtras(scope);
    const common = {
        source: '智绘姬 LLM',
        temperature: p.enable_temperature === false ? 1 : numOr(p.temperature, 0.8),
        maxTokens: p.enable_max_tokens === false ? 0 : numOr(p.max_tokens, 4000),
        customHeaders: extras.headersObj,
        bypassProxy: !!p.bypass_proxy
    };
    /* Vertex 渠道：不用地址和 Key，凭证 / 地区 / 模型都取智绘姬那份配置里的 */
    if (String(p.channel_type || 'openai') === 'vertex') {
        const vModel = String(p.vertex_model || '').trim();
        if (!p.vertex_credentials || !p.vertex_credentials.client_email) {
            throw new Error('这份配置是 Vertex 渠道，但还没导入 GCP 服务账号凭据：在档案库「LLM 配置」里点「导入凭据」，或到 LLM 页签导入');
        }
        if (!vModel) throw new Error('这份配置是 Vertex 渠道，但还没选 Vertex 模型');
        return Object.assign({}, common, {
            format: 'vertex',
            channel: 'vertex',
            url: '',
            key: '',
            model: vModel,
            vertexCredentials: p.vertex_credentials,
            vertexLocation: String(p.vertex_location || 'us-central1').trim() || 'us-central1'
        });
    }
    const url = String(p.api_url || '').trim();
    const model = String(p.model || '').trim();
    if (!url) throw new Error('智绘姬 LLM 页签还没填 API Base URL');
    if (!model) throw new Error('智绘姬 LLM 页签还没选模型');
    return Object.assign({}, common, {
        format: 'openai',
        channel: 'openai',
        url,
        key: String(p.api_key || ''),
        model
    });
}
function openAiEndpoint(base, path) {
    const b = String(base || '').trim().replace(/\/+$/, '');
    if (!b) throw new Error('还没填 API 地址');
    if (/\/chat\/completions$/i.test(b)) return b;
    if (/\/messages$/i.test(b)) return b;
    if (/\/v\d+[a-z]*$/i.test(b)) return b + path;
    return b + '/v1' + path;
}

function isSafetyBlock(msg) {
    return /prohibited use policy|sensitive words|SAFETY|content policy|use-policy|content_filter|blockReason|PROHIBITED_CONTENT|返回内容为空/i.test(String(msg || ''));
}

function clipText(t, per) {
    return String(t || '').split('\n').map((l) => (l.length > per ? l.slice(0, per) + '……' : l)).join('\n');
}

/* 组装请求头：智绘姬里可以加自定义头（比如各种中转站要的字段） */
function apiHeaders(api, extra) {
    const h = { 'Content-Type': 'application/json' };
    if (api.key) h['Authorization'] = 'Bearer ' + api.key;
    if (api.customHeaders && typeof api.customHeaders === 'object') {
        for (const k in api.customHeaders) if (k) h[k] = String(api.customHeaders[k]);
    }
    return Object.assign(h, extra || {});
}

/* 从智绘姬配置里取出要用的附加项 */
function apiExtras(scope) {
    const p = chatu8Profile(scope) || {};
    let customHeaders = null;
    if (p.enable_custom_headers && p.custom_headers) {
        customHeaders = {};
        /* 智绘姬这里是 "Key: Value" 每行一条 */
        String(p.custom_headers).split('\n').forEach((line) => {
            const i = line.indexOf(':');
            if (i > 0) {
                const k = line.slice(0, i).trim();
                const v = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
                if (k) customHeaders[k] = v;
            }
        });
    }
    return {
        bypassProxy: !!p.bypass_proxy,
        customHeaders,
        headersObj: customHeaders
    };
}

/* 输出上限取哪个：「AI 回复上限」优先；填 0 = 不设上限（交给服务端默认）。
   只有完全没传（undefined）时才退回智绘姬 LLM 配置里的 max_tokens。 */
function replyPower(replyMax, profileMax) {
    if (typeof replyMax === 'number' && isFinite(replyMax)) {
        return replyMax > 0 ? Math.round(replyMax) : 0;
    }
    return profileMax > 0 ? profileMax : 0;
}

/* 读 SSE 流：边收边把累积文本回调出去。返回完整文本。
   只认 OpenAI 的 `data: {...}` 格式；拿到内容才算成功，否则抛错让上层回退。 */
async function readOpenAIStream(res, onDelta, signal) {
    const reader = res.body.getReader();
    const dec = new TextDecoder('utf-8');
    let buf = '';
    let acc = '';
    let got = false;
    while (true) {
        if (signal && signal.aborted) throw new Error('已手动中断');
        const step = await reader.read();
        if (step.done) break;
        buf += dec.decode(step.value, { stream: true });
        /* SSE 一帧可能被拆成多个 chunk，按行切，最后一段留到下次 */
        const lines = buf.split('\n');
        buf = lines.pop() || '';
        for (const line of lines) {
            const t = line.trim();
            if (!t || t.charAt(0) === ':') continue;
            if (t.indexOf('data:') !== 0) continue;
            const payload = t.slice(5).trim();
            if (!payload || payload === '[DONE]') continue;
            let j;
            try { j = JSON.parse(payload); } catch (e) { continue; }
            const ch = j && j.choices && j.choices[0];
            const d = (ch && (ch.delta || ch.message)) || {};
            let piece = d.content;
            /* 有些兼容层把 content 拆成数组 */
            if (Array.isArray(piece)) piece = piece.map((x) => (x && (x.text || x.content)) || '').join('');
            if (typeof piece !== 'string' || !piece) continue;
            got = true;
            acc += piece;
            if (onDelta) onDelta(acc, piece);
        }
    }
    if (!got) throw new Error('流式没有返回任何内容');
    return acc;
}

/* ------------------------------ 酒馆后端代理（跨域兜底） ------------------------------ */
function stProxyOn(scope) {
    if (scope === 'gen') return !!S.stProxyGen;
    if (scope === 'ranobe') return !!S.stProxyRanobe;
    if (scope === 'batch') return !!S.stProxyBatch;
    return !!S.stProxyLib;
}
function setStProxy(scope, on) {
    if (scope === 'gen') S.stProxyGen = !!on;
    else if (scope === 'ranobe') S.stProxyRanobe = !!on;
    else if (scope === 'batch') S.stProxyBatch = !!on;
    else S.stProxyLib = !!on;
    saveSettings(true);
    renderStProxyBtns();
}
function renderStProxyBtns() {
    ['lib', 'gen', 'ranobe', 'batch'].forEach((scope) => {
        const on = stProxyOn(scope);
        document.querySelectorAll('[data-dna="' + dkey(scope, 'stProxy') + '"]').forEach((b) => {
            b.classList.toggle('is-on', on);
            const lb = b.querySelector('[data-dna="' + dkey(scope, 'stProxyLabel') + '"]');
            if (lb) lb.textContent = on ? '酒馆后端代理（已启用）' : '酒馆后端代理';
            b.title = on
                ? '已启用：请求走酒馆后端转发，绕过浏览器跨域限制。再点一次即可关闭。'
                : '开启后请求改走酒馆后端转发（可解决 Failed to fetch / 跨域问题）';
        });
    });
}

async function callOpenAI(prompt, api, signal, replyMax, onDelta, scope) {
    const useProxy = stProxyOn(scope);
    const url = useProxy ? '/api/backends/chat-completions/generate' : openAiEndpoint(api.url, '/chat/completions');
    const plan = planPresetRequest(prompt);
    /* 真要挂 tools 时正文在 tool_calls 里、而且不能流式，整段生成完才有内容；
       这段时间回复框空着像卡死，先写一条「正在处理」提示（不挂 tools 就完全不显示）。 */
    if (plan && Array.isArray(plan.tools) && plan.tools.length) markToolWait(scope);
    const body = {
        model: api.model,
        messages: plan.messages,
        temperature: api.temperature
    };
    if (plan.tools) { body.tools = plan.tools; body.tool_choice = plan.toolChoice; }
    const mtOut = replyPower(replyMax, api.maxTokens);
    if (mtOut > 0) body.max_tokens = mtOut;
    /* 要实时显示时才开流式。开了自定义 Tool 的不用流式：
       那种模式下正文在 tool_calls 里，流式分片拼起来很容易缺内容。 */
    const wantStream = !!onDelta && !plan.tools;
    if (wantStream) body.stream = true;
    /* 走酒馆后端代理：把请求交给 ST 的 /api/backends/chat-completions/generate。
       这里必须用 custom 渠道 + custom_include_headers 带 Authorization —— 这是智绘姬本体的做法。
       用 openai 渠道 + reverse_proxy/proxy_password 会走 ST 自己的密钥逻辑，实测上游回 Unauthorized。 */
    let reqHeaders = apiHeaders(api);
    let reqBody = body;
    if (useProxy) {
        /* ⚠ custom_include_headers 必须是 YAML 字符串，不能是对象：
           酒馆后端用 mergeObjectWithYaml(headers, body.custom_include_headers) 处理它，
           里面直接调 yaml.parse(yamlString)，传对象会解析失败、又被 catch 静默吞掉，
           结果 Authorization 根本没加进去 —— 上游就回「无效或缺失 API Key」。
           所以这里拼成 "Key: Value" 多行 YAML 文本。 */
        const incLines = [];
        const cleanKey = String(api.key || '').trim();
        if (cleanKey) incLines.push('Authorization: "Bearer ' + cleanKey.replace(/"/g, '\\"') + '"');
        if (api.customHeaders && typeof api.customHeaders === 'object') {
            Object.keys(api.customHeaders).forEach((k) => {
                const v = api.customHeaders[k];
                if (k && v !== undefined && v !== null) incLines.push(k + ': "' + String(v).replace(/"/g, '\\"') + '"');
            });
        }
        reqHeaders = getRequestHeaders();
        reqBody = {
            chat_completion_source: 'custom',
            custom_url: String(api.url || '').replace(/\/+$/, ''),
            custom_include_headers: incLines.join('\n'),
            model: api.model,
            messages: plan.messages,
            temperature: api.temperature
        };
        if (body.max_tokens) reqBody.max_tokens = body.max_tokens;
        if (body.stream) reqBody.stream = true;
        if (body.tools) { reqBody.tools = body.tools; reqBody.tool_choice = body.tool_choice; }
        /* key 读不到时上游只会回一个 Unauthorized，这里提前说清楚，省得瞎猜 */
        if (!cleanKey) log('⚠ 走酒馆后端代理，但这份 LLM 配置没读到 API Key（上游大概率回 Unauthorized）：去 LLM 页签确认 key 已填写', 'error');
        else log('走酒馆后端代理：' + (String(api.url || '').replace(/\/+$/, '')) + ' · key 长度 ' + cleanKey.length);
    }
    const res = await fetch(url, {
        method: 'POST',
        headers: reqHeaders,
        body: JSON.stringify(reqBody),
        signal
    });
    if (!res.ok) {
        const bad = await res.text();
        throw new Error('HTTP ' + res.status + '：' + bad.slice(0, 300));
    }
    /* 流式：能读就读，读不出内容就退回一次性读取（最多多发一次请求） */
    if (wantStream && res.body && typeof res.body.getReader === 'function') {
        try {
            const streamed = await readOpenAIStream(res, onDelta, signal);
            if (String(streamed).trim()) return streamed;
            /* 读到空串：抛出去让下面的 catch 用非流式再要一次。
               以前这里直接掉到 return ''，下游拿到空文本 → 判截断 → 整轮白跑。 */
            throw new Error('流式读回来是空的');
        } catch (e) {
            if (signal && signal.aborted) throw new Error('已手动中断');
            /* 流式失败：重新发一次非流式请求，保证功能不因为流式挂掉 */
            delete body.stream;
            if (useProxy) delete reqBody.stream;
            const res2 = await fetch(url, {
                method: 'POST',
                headers: reqHeaders,
                body: JSON.stringify(useProxy ? reqBody : body),
                signal
            });
            const raw2 = await res2.text();
            if (!res2.ok) throw new Error('HTTP ' + res2.status + '：' + raw2.slice(0, 300));
            return finishOpenAI(raw2, plan.toolFields);
        }
        return '';
    }
    const raw = await res.text();
    return finishOpenAI(raw, plan.toolFields);
}

/* ------------------------------ Vertex 渠道 ------------------------------ */
/* 智绘姬本体已经做完了 OAuth 换 token、URL 拼装、OpenAI ⇄ Gemini 的格式转换，
   这里直接借它的实现（chatu8.js 挂在 globalThis.__stChatu8Vertex 上），
   避免两边渐变出差异。 */
/* Vertex 能力：智绘姬本体交出全局对象时优先借它的实现（两边不会渐变出差异），
   取不到就用本扩展自带的 ./src/vertex.js —— 独立版不再依赖融合版 chatu8.js。 */
/* ============================================================
 * Vertex（GCP）协议模块 —— st-chatu8-dna 独立版自带
 *
 * 为什么要有这份：融合版靠 chatu8.js 挂在 globalThis.__stChatu8Vertex 上交出
 * OAuth 换 token / 端点拼装 / OpenAI ⇄ Gemini 的转换能力。独立版不能依赖那个
 * 全局对象（官方正式版未必暴露），所以把这套实现原样搬过来，运行时优先用
 * 智绘姬给的全局对象，取不到就用这份，功能完全等价。
 *
 * 实现来源：st-chatu8 3.2.4 core（utils/settings/vertexService.js），AFPL v9。
 * ============================================================ */
const tokenCache = new Map();

/* 清洗 PEM 私钥文本（与智绘姬 vertexService.js 同款）。
   当初把 Vertex 模块内联进本文件时漏搬了这个函数，导致 Vertex 渠道一走到
   pemToArrayBuffer() 就报 ReferenceError: cleanPrivateKey is not defined。 */
function cleanPrivateKey(rawKey) {
  if (!rawKey || typeof rawKey !== 'string') return '';
  let pk = rawKey.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  pk = pk.replace(/\\n/g, '\n');
  return pk.trim();
}

function pemToArrayBuffer(pem) {
  const cleaned = cleanPrivateKey(pem);
  const isPKCS1 = cleaned.includes("RSA PRIVATE KEY");
  const base64 = cleaned.replace(/-----BEGIN [A-Z ]+-----/g, "").replace(/-----END [A-Z ]+-----/g, "").replace(/\s+/g, "");
  const binaryDerString = atob(base64);
  const binaryDer = new Uint8Array(binaryDerString.length);
  for (let i = 0; i < binaryDerString.length; i++) {
    binaryDer[i] = binaryDerString.charCodeAt(i);
  }
  if (!isPKCS1) {
    return binaryDer.buffer;
  }
  const pkcs1Length = binaryDer.length;
  const prefix = [
    48,
    130,
    0,
    0,
    // Sequence (length will be patched)
    2,
    1,
    0,
    // Integer 0
    48,
    13,
    // Sequence (13 bytes)
    6,
    9,
    42,
    134,
    72,
    134,
    247,
    13,
    1,
    1,
    1,
    // 1.2.840.113549.1.1.1
    5,
    0,
    // NULL
    4,
    130,
    0,
    0
    // Octet string (length will be patched)
  ];
  const totalLen = pkcs1Length + 22;
  prefix[2] = totalLen >> 8 & 255;
  prefix[3] = totalLen & 255;
  prefix[20] = pkcs1Length >> 8 & 255;
  prefix[21] = pkcs1Length & 255;
  const pkcs8Der = new Uint8Array(prefix.length + pkcs1Length);
  pkcs8Der.set(prefix, 0);
  pkcs8Der.set(binaryDer, prefix.length);
  return pkcs8Der.buffer;
}
function base64UrlEncode(input) {
  let str;
  if (typeof input === "string") {
    str = btoa(unescape(encodeURIComponent(input)));
  } else {
    const bytes = new Uint8Array(input);
    let binary = "";
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    str = btoa(binary);
  }
  return str.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function createSignedJWT(credentials) {
  const { client_email, private_key } = credentials;
  if (!client_email || !private_key) {
    throw new Error("Vertex \u51ED\u636E\u7F3A\u5C11 client_email \u6216 private_key");
  }
  const now = Math.floor(Date.now() / 1e3);
  const header = { alg: "RS256", typ: "JWT" };
  const payload = {
    iss: client_email,
    sub: client_email,
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
    scope: "https://www.googleapis.com/auth/cloud-platform"
  };
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signingInput = `${encodedHeader}.${encodedPayload}`;
  const derBuffer = pemToArrayBuffer(private_key);
  const cryptoKey = await window.crypto.subtle.importKey(
    "pkcs8",
    derBuffer,
    {
      name: "RSASSA-PKCS1-v1_5",
      hash: "SHA-256"
    },
    false,
    ["sign"]
  );
  const encoder = new TextEncoder();
  const signatureBuffer = await window.crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    encoder.encode(signingInput)
  );
  const encodedSignature = base64UrlEncode(signatureBuffer);
  return `${signingInput}.${encodedSignature}`;
}
async function getVertexAccessToken(credentials, bypassProxy = false) {
  if (!credentials || !credentials.client_email) {
    throw new Error("\u672A\u914D\u7F6E\u6709\u6548\u7684 Vertex Service Account \u51ED\u636E");
  }
  const email = credentials.client_email;
  const now = Math.floor(Date.now() / 1e3);
  const cached = tokenCache.get(email);
  if (cached && cached.expiresAt > now + 120) {
    return cached.accessToken;
  }
  const jwt = await createSignedJWT(credentials);
  const tokenUrl = "https://oauth2.googleapis.com/token";
  const postBody = `grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=${encodeURIComponent(jwt)}`;
  const response = await fetch(tokenUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: postBody
  });
  if (!response.ok) {
    let errText = "";
    try {
      errText = await response.text();
    } catch (_e) {
    }
    throw new Error(`Google OAuth2 Token \u4EA4\u6362\u5931\u8D25 (${response.status}): ${errText}`);
  }
  const data = await response.json();
  const accessToken = data.access_token;
  const expiresIn = data.expires_in || 3600;
  tokenCache.set(email, {
    accessToken,
    expiresAt: now + expiresIn
  });
  return accessToken;
}
function buildVertexEndpoint(location2, projectId, model, isStream = false) {
  const loc = (location2 || "us-central1").trim();
  const cleanModel = (model || "gemini-2.5-flash").trim();
  const baseURL = loc === "global" ? "https://aiplatform.googleapis.com" : `https://${loc}-aiplatform.googleapis.com`;
  const action = isStream ? "streamGenerateContent?alt=sse" : "generateContent";
  return `${baseURL}/v1/projects/${projectId}/locations/${loc}/publishers/google/models/${cleanModel}:${action}`;
}
function convertOpenAIToVertexGemini(openAiBody) {
  const geminiPayload = {
    contents: []
  };
  const genConfig = {};
  if (openAiBody.temperature !== void 0 && openAiBody.temperature !== null) {
    genConfig.temperature = openAiBody.temperature;
  }
  if (openAiBody.top_p !== void 0 && openAiBody.top_p !== null) {
    genConfig.topP = openAiBody.top_p;
  }
  if (openAiBody.max_tokens !== void 0 && openAiBody.max_tokens !== null) {
    genConfig.maxOutputTokens = openAiBody.max_tokens;
  }
  if (Object.keys(genConfig).length > 0) {
    geminiPayload.generationConfig = genConfig;
  }
  const messages = Array.isArray(openAiBody.messages) ? openAiBody.messages : [];
  const systemParts = [];
  const contents = [];
  for (const msg of messages) {
    const role = msg.role;
    const content = msg.content;
    if (role === "system" || role === "developer") {
      if (typeof content === "string" && content.trim() !== "") {
        systemParts.push(content.trim());
      }
      continue;
    }
    let geminiRole = role === "assistant" || role === "model" ? "model" : "user";
    const parts = [];
    if (typeof content === "string" && content !== "") {
      parts.push({ text: content });
    } else if (Array.isArray(content)) {
      for (const item of content) {
        if (item.type === "text" && item.text) {
          parts.push({ text: item.text });
        } else if (item.type === "image_url" && item.image_url?.url) {
          const url = item.image_url.url;
          if (url.startsWith("data:")) {
            const commaIdx = url.indexOf(",");
            if (commaIdx > 0) {
              const header = url.slice(5, commaIdx);
              const mime = header.split(";")[0] || "image/png";
              const b64Data = url.slice(commaIdx + 1);
              parts.push({
                inlineData: {
                  mimeType: mime,
                  data: b64Data
                }
              });
            }
          }
        }
      }
    }
    if (role === "assistant" && Array.isArray(msg.tool_calls)) {
      for (const tc of msg.tool_calls) {
        const fnName = tc.function?.name || "";
        let fnArgs = {};
        try {
          fnArgs = JSON.parse(tc.function?.arguments || "{}");
        } catch (_e) {
        }
        parts.push({
          functionCall: {
            name: fnName,
            args: fnArgs
          }
        });
      }
    }
    if (role === "tool") {
      geminiRole = "user";
      let respObj = {};
      try {
        respObj = JSON.parse(typeof content === "string" ? content : JSON.stringify(content));
      } catch (_e) {
        respObj = { response: String(content) };
      }
      parts.push({
        functionResponse: {
          name: msg.name || "custom_tool",
          response: respObj
        }
      });
    }
    if (parts.length > 0) {
      contents.push({
        role: geminiRole,
        parts
      });
    }
  }
  if (contents.length > 0 && contents[0].role === "model") {
    contents.unshift({
      role: "user",
      parts: [{ text: "..." }]
    });
  }
  if (systemParts.length > 0) {
    geminiPayload.systemInstruction = {
      parts: [{ text: systemParts.join("\n\n") }]
    };
  }
  geminiPayload.contents = contents;
  if (Array.isArray(openAiBody.tools) && openAiBody.tools.length > 0) {
    const declarations = [];
    for (const t of openAiBody.tools) {
      if (t.type === "function" && t.function) {
        declarations.push({
          name: t.function.name,
          description: t.function.description || "",
          parameters: t.function.parameters
        });
      }
    }
    if (declarations.length > 0) {
      geminiPayload.tools = [{ functionDeclarations: declarations }];
    }
  }
  return geminiPayload;
}
function convertVertexToOpenAIResponse(vertexResp, model) {
  const candidate = vertexResp?.candidates?.[0];
  const parts = candidate?.content?.parts || [];
  let textContent = "";
  let reasoningContent = "";
  const toolCalls = [];
  for (const part of parts) {
    if (part.thought) {
      reasoningContent += (reasoningContent ? "\n" : "") + part.text;
    } else if (part.text) {
      textContent += part.text;
    } else if (part.functionCall) {
      toolCalls.push({
        id: `call_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        type: "function",
        function: {
          name: part.functionCall.name,
          arguments: JSON.stringify(part.functionCall.args || {})
        }
      });
    }
  }
  let finishReason = "stop";
  if (candidate?.finishReason === "MAX_TOKENS") finishReason = "length";
  if (candidate?.finishReason === "TOOL_CALLS" || toolCalls.length > 0) finishReason = "tool_calls";
  const message = {
    role: "assistant",
    content: textContent
  };
  if (reasoningContent) {
    message.reasoning_content = reasoningContent;
  }
  if (toolCalls.length > 0) {
    message.tool_calls = toolCalls;
  }
  return {
    id: `chatcmpl-${Date.now()}`,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1e3),
    model,
    choices: [
      {
        index: 0,
        message,
        finish_reason: finishReason
      }
    ],
    usage: {
      prompt_tokens: vertexResp?.usageMetadata?.promptTokenCount || 0,
      completion_tokens: vertexResp?.usageMetadata?.candidatesTokenCount || 0,
      total_tokens: vertexResp?.usageMetadata?.totalTokenCount || 0
    }
  };
}
function convertVertexSSEToOpenAIChunk(jsonLine, model, respId, created) {
  try {
    const data = JSON.parse(jsonLine);
    const candidate = data?.candidates?.[0];
    if (!candidate) return null;
    const parts = candidate?.content?.parts || [];
    const delta = {};
    for (const part of parts) {
      if (part.thought) {
        delta.reasoning_content = (delta.reasoning_content || "") + part.text;
      } else if (part.text) {
        delta.content = (delta.content || "") + part.text;
      } else if (part.functionCall) {
        delta.tool_calls = [
          {
            index: 0,
            id: `call_${Date.now()}`,
            type: "function",
            function: {
              name: part.functionCall.name,
              arguments: JSON.stringify(part.functionCall.args || {})
            }
          }
        ];
      }
    }
    let finishReason = null;
    if (candidate?.finishReason) {
      finishReason = candidate.finishReason === "MAX_TOKENS" ? "length" : "stop";
    }
    return {
      id: respId,
      object: "chat.completion.chunk",
      created,
      model,
      choices: [
        {
          index: 0,
          delta,
          finish_reason: finishReason
        }
      ]
    };
  } catch (_e) {
    return null;
  }
}

/* 内联后的 Vertex 能力，命名与原先的 VERTEX_LOCAL 保持一致 */
const VERTEX_LOCAL = {
    getToken: getVertexAccessToken,
    buildEndpoint: buildVertexEndpoint,
    convertRequest: convertOpenAIToVertexGemini,
    convertResponse: convertVertexToOpenAIResponse,
    convertSSE: convertVertexSSEToOpenAIChunk
};

const VERTEX_FALLBACK = {
    getToken: VERTEX_LOCAL.getToken,
    buildEndpoint: VERTEX_LOCAL.buildEndpoint,
    convertRequest: VERTEX_LOCAL.convertRequest,
    convertResponse: VERTEX_LOCAL.convertResponse,
    convertSSE: VERTEX_LOCAL.convertSSE
};

function vertexTool() {
    const v = globalThis.__stChatu8Vertex;
    if (v && typeof v.getToken === 'function' && typeof v.convertRequest === 'function') return v;
    return VERTEX_FALLBACK;
}

function vertexHeaders(api, token) {
    const h = { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token };
    if (api.customHeaders && typeof api.customHeaders === 'object') Object.assign(h, api.customHeaders);
    return h;
}

async function callVertex(prompt, api, signal, replyMax, onDelta, scope) {
    const V = vertexTool();
    const cred = api.vertexCredentials;
    if (!cred || !cred.client_email) throw new Error('这份配置还没导入 GCP 服务账号凭据');
    const plan = planPresetRequest(prompt);
    if (plan && Array.isArray(plan.tools) && plan.tools.length) markToolWait(scope);
    const body = {
        model: api.model,
        messages: plan.messages,
        temperature: api.temperature
    };
    if (plan.tools) { body.tools = plan.tools; body.tool_choice = plan.toolChoice; }
    const mtOut = replyPower(replyMax, api.maxTokens);
    if (mtOut > 0) body.max_tokens = mtOut;
    const wantStream = !!onDelta && !plan.tools;
    if (wantStream) body.stream = true;
    const token = await V.getToken(cred, !!api.bypassProxy);
    const url = V.buildEndpoint(api.vertexLocation, cred.project_id, api.model, wantStream);
    const wireBody = V.convertRequest(body);
    if (archiveTransports.get(prompt)?.force && plan.tools) {
        wireBody.toolConfig = { functionCallingConfig: { mode: 'ANY', allowedFunctionNames: [plan.toolName] } };
    }
    const res = await fetch(url, {
        method: 'POST',
        headers: vertexHeaders(api, token),
        body: JSON.stringify(wireBody),
        signal
    });
    if (!res.ok) {
        const bad = await res.text();
        throw new Error('HTTP ' + res.status + '：' + bad.slice(0, 300));
    }
    if (wantStream && res.body && typeof res.body.getReader === 'function') {
        try {
            const streamed = await readVertexStream(res, V, api.model, onDelta, signal);
            if (String(streamed).trim()) return streamed;
            throw new Error('流式读回来是空的');
        } catch (e) {
            if (signal && signal.aborted) throw new Error('已手动中断');
            /* 流式失败：退回一次性请求，功能不因为流式挂掉 */
            delete body.stream;
            const url2 = V.buildEndpoint(api.vertexLocation, cred.project_id, api.model, false);
            const res2 = await fetch(url2, {
                method: 'POST',
                headers: vertexHeaders(api, token),
                body: JSON.stringify(V.convertRequest(body)),
                signal
            });
            const raw2 = await res2.text();
            if (!res2.ok) throw new Error('HTTP ' + res2.status + '：' + raw2.slice(0, 300));
            let j2;
            try { j2 = JSON.parse(raw2); } catch (e2) { throw new Error('返回不是 JSON：' + raw2.slice(0, 200)); }
            return finishOpenAI(JSON.stringify(V.convertResponse(j2, api.model)), plan.toolFields);
        }
        return '';
    }
    const raw = await res.text();
    let data;
    try { data = JSON.parse(raw); } catch (e) { throw new Error('返回不是 JSON：' + raw.slice(0, 200)); }
    return finishOpenAI(JSON.stringify(V.convertResponse(data, api.model)), plan.toolFields);
}

/* Vertex 的流是原生 Gemini 格式，逐行转成 OpenAI chunk 再取 delta.content */
async function readVertexStream(res, V, model, onDelta, signal) {
    const reader = res.body.getReader();
    const dec = new TextDecoder('utf-8');
    const respId = 'chatcmpl-' + Date.now();
    const created = Math.floor(Date.now() / 1e3);
    let buf = '';
    let acc = '';
    let got = false;
    while (true) {
        const r = await reader.read();
        if (r.done) break;
        buf += dec.decode(r.value, { stream: true });
        let idx;
        while ((idx = buf.indexOf('\n')) >= 0) {
            const line = buf.slice(0, idx).trim();
            buf = buf.slice(idx + 1);
            if (!line || line.startsWith(':')) continue;
            if (!line.startsWith('data:')) continue;
            const payload = line.slice(5).trim();
            if (!payload || payload === '[DONE]') continue;
            let chunk = null;
            try { chunk = V.convertSSE(payload, model, respId, created); } catch (e) { chunk = null; }
            if (!chunk) continue;
            const ch = chunk && chunk.choices && chunk.choices[0];
            const d = (ch && (ch.delta || ch.message)) || {};
            let piece = d.content;
            if (Array.isArray(piece)) piece = piece.map((x) => (x && (x.text || x.content)) || '').join('');
            if (typeof piece !== 'string' || !piece) continue;
            got = true;
            acc += piece;
            if (onDelta) onDelta(acc, piece);
        }
    }
    if (!got) throw new Error('流式没有返回任何内容');
    return acc;
}

/* 解析 OpenAI 格式的返回（非流式）。流式拿不到内容时也走这里。 */
function finishOpenAI(raw, toolFields) {
    let data;
    try { data = JSON.parse(raw); } catch (e) { throw new Error('返回不是 JSON：' + raw.slice(0, 200)); }
    const ch = data && data.choices && data.choices[0];
    const msg = ch ? ch.message : null;
    const finish = String((ch && ch.finish_reason) || (ch && ch.finishReason) || '');
    const usage = (data && data.usage) || {};
    /* 被输出上限截断：内容还会返回，但后面的档案会缺，提示一句 */
    if (finish === 'length') {
        log('⚠️ 输出被截断（用完 ' + (usage.completion_tokens || '?') + ' token 上限），'
            + '后面的档案可能没写完。把「AI 回复上限」调大，或分两批。', 'error');
    }
    /* 开了自定义 Tool 时，正文在 tool_calls 里 */
    if (msg && Array.isArray(msg.tool_calls) && msg.tool_calls.length) {
        const decoded = decodeToolCall(msg, toolFields || chatu8ToolConfig());
        if (decoded && String(decoded).trim()) return String(decoded);
    }
    let txt = msg ? msg.content : (ch ? ch.text : '');
    if (txt && String(txt).trim()) return String(txt);

    /* 空正文的几种常见情况，分别给能照着做的提示 */
    if (msg && Array.isArray(msg.tool_calls) && msg.tool_calls.length) {
        const tc = msg.tool_calls[0];
        if (tc && tc.function && tc.function.arguments) return String(tc.function.arguments);
    }
    if (finish === 'length') {
        const rt = usage.completion_tokens_details && usage.completion_tokens_details.reasoning_tokens;
        throw new Error('输出被截断（finish_reason=length）：max_tokens 用完了，正文一个字都没出来'
            + (rt ? '（其中思考占了 ' + rt + ' tokens）' : '')
            + '。请到 DNA「设置 → 运行」把「AI 回复上限」调大（建议 10000 以上），'
            + '或把「每次扫描最近 N 层」调小再试。');
    }
    /* 有的推理模型把正文全塞进 reasoning_content */
    if (finish !== 'length' && msg) {
        const rc = msg.reasoning_content || msg.reasoning || msg.thinking;
        if (rc && String(rc).trim()) return String(rc);
    }
    throw new Error('返回内容为空（finish_reason=' + (finish || '未知')
        + '，usage=' + JSON.stringify(usage) + '）：' + raw.slice(0, 300));
}

async function callAnthropic(prompt, api, signal, replyMax) {
    const url = openAiEndpoint(api.url, '/messages');
    const mt = replyPower(replyMax, api.maxTokens) || 4000;
    /* Anthropic 不收 messages 里的 system，单独提到 system 字段 */
    const all = normalizeMessages(prompt);
    const sys = all.filter((m) => m.role === 'system').map((m) => m.content).join('\n\n');
    const rest = all.filter((m) => m.role !== 'system');
    const body = {
        model: api.model,
        max_tokens: mt,
        temperature: api.temperature,
        messages: rest.length ? rest : [{ role: 'user', content: '（无正文）' }]
    };
    if (sys) body.system = sys;
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': api.key,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify(body),
        signal
    });
    const raw = await res.text();
    if (!res.ok) throw new Error('HTTP ' + res.status + '：' + raw.slice(0, 300));
    let data;
    try { data = JSON.parse(raw); } catch (e) { throw new Error('返回不是 JSON：' + raw.slice(0, 200)); }
    const out = ((data && data.content) || []).map((b) => (b && b.text ? b.text : '')).join('');
    if (!out.trim()) {
        const stop = String((data && data.stop_reason) || '未知');
        throw new Error('返回内容为空（stop_reason=' + stop + '）'
            + (stop === 'max_tokens' ? '：输出上限用完了，请到 DNA「设置 → 运行」把「AI 回复上限」调大（建议 10000 以上）' : '')
            + '：' + raw.slice(0, 300));
    }
    return out;
}

async function callGemini(prompt, api, signal, replyMax) {
    const base = String(api.url || '').trim().replace(/\/+$/, '');
    let url;
    if (/:(generateContent|streamGenerateContent)$/i.test(base)) {
        url = base + (base.indexOf('?') >= 0 ? '&' : '?') + 'key=' + encodeURIComponent(api.key);
    } else {
        url = base + (/\/v\d+[a-z]*$/i.test(base) ? '' : '/v1beta') +
            '/models/' + encodeURIComponent(api.model) + ':generateContent?key=' + encodeURIComponent(api.key);
    }
    const gen = { temperature: api.temperature };
    const mtOut = replyPower(replyMax, api.maxTokens);
    if (mtOut > 0) gen.maxOutputTokens = mtOut;
    /* Gemini 的 system 走 systemInstruction，其余按 user/model 轮次发 */
    const all = normalizeMessages(prompt);
    const sys = all.filter((m) => m.role === 'system').map((m) => m.content).join('\n\n');
    const rest = all.filter((m) => m.role !== 'system');
    const body = {
        contents: (rest.length ? rest : [{ role: 'user', content: '（无正文）' }]).map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
        })),
        generationConfig: gen
    };
    if (sys) body.systemInstruction = { parts: [{ text: sys }] };
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal
    });
    const raw = await res.text();
    if (!res.ok) throw new Error('HTTP ' + res.status + '：' + raw.slice(0, 300));
    let data;
    try { data = JSON.parse(raw); } catch (e) { throw new Error('返回不是 JSON：' + raw.slice(0, 200)); }
    const cand = data && data.candidates && data.candidates[0];
    const out = cand && cand.content && cand.content.parts
        ? cand.content.parts.map((p) => (p && p.text ? p.text : '')).join('')
        : '';
    if (!out.trim()) {
        const fr = String((cand && (cand.finishReason || cand.finish_reason)) || '未知');
        const block = data && data.promptFeedback && data.promptFeedback.blockReason;
        throw new Error('返回内容为空（finishReason=' + fr + (block ? ' / blockReason=' + block : '') + '）'
            + (fr === 'MAX_TOKENS' ? '：max_tokens 用完了，请把「最大 tokens」调大（建议 8000 以上）' : '')
            + '：' + raw.slice(0, 300));
    }
    return out;
}

async function callAI(prompt, scope, replyMax, onDelta) {
    /* 所有渠道、所有入口都从这里过：统一补上「必须输出结束标签」的硬性要求 */
    prompt = withPayloadCloseRule(prompt);
    const api = resolveApi(scope);
    if (api.format !== 'vertex' && !api.url) throw new Error('智绘姬 LLM 页签里还没填 API 地址');
    if (!api.model) throw new Error('智绘姬 LLM 页签里还没选模型');
    const signal = abortSignal();
    if (archiveTransports.get(prompt)?.force && (api.format === 'anthropic' || api.format === 'gemini')) {
        throw new Error('此原生渠道仅支持文本档案请求，不能强制指定工具。请关闭预设强制工具开关，或选择 OpenAI 兼容 / Vertex 渠道。');
    }
    if (api.format === 'vertex') return callVertex(prompt, api, signal, replyMax, onDelta, scope);
    if (api.format === 'anthropic') return callAnthropic(prompt, api, signal, replyMax);
    if (api.format === 'gemini') return callGemini(prompt, api, signal, replyMax);
    return callOpenAI(prompt, api, signal, replyMax, onDelta, scope);
}

/* 输出格式硬性要求：每次请求末尾追加一条 system，明确「必须以结束标签收尾」。
   预设里只有 <X>...</X> 这种管道示意、没有硬性要求，部分模型长输出时会把闭合标签吞掉，
   而插件判定截断恰恰就看这个标签 —— 所以这里补一条强指令，缺了就算本轮作废。 */
function payloadCloseRuleText(prompt) {
    const tag = primaryPayloadTag(prompt);
    /* 只约束「档案数据必须闭合」这一件事。收尾内容（防截断标记之类）一律交给上下文预设决定，
       代码这里不点名任何具体标签 —— 预设以后换方案、社区里别人自己改，都不会被这句话干扰。 */
    return '【输出格式硬性要求】\n'
        + '1. 档案数据必须完整包裹在 <' + tag + '> … </' + tag + '> 之间，结束标签 </' + tag + '> 不可省略，也不要改写标签名；'
        + '一旦缺失会被判定为输出被截断，本轮记录全部作废。\n'
        + '2. </' + tag + '> 只标记档案数据的结束，不是整段回复的终点：'
        + '如果预设还要求输出其他内容（例如收尾标记），请照常在它之后继续输出完毕，不要就此停止。';
}

function withPayloadCloseRule(prompt) {
    try {
        const rule = payloadCloseRuleText(prompt);
        if (Array.isArray(prompt)) {
            /* 补在最后一条，比塞进开头更能压住长输出的收尾 */
            const result = prompt.concat([{ role: 'system', content: rule }]);
            if (archiveTransports.has(prompt)) archiveTransports.set(result, archiveTransports.get(prompt));
            return result;
        }
        return String(prompt == null ? '' : prompt) + '\n\n' + rule;
    } catch (e) { return prompt; }
}

/* ------------------------------ 中断请求 ------------------------------ */
/* 一次任务（扫描 / 手动生成 / 测试）共用一个 AbortController；
   按钮只在这期间可用，任务结束自动失效。 */
let abortCtl = null;
const ABORT_KEYS = ['abortScan', 'genAbortWorld', 'genAbortChars', 'genAbortMix', 'genAbortText', 'ranobeAbort', 'ranobewbAbort', 'batchAbort'];

function abortSignal() {
    if (typeof AbortController !== 'function') return undefined;
    if (!abortCtl) abortCtl = new AbortController();
    return abortCtl.signal;
}

function abortedNow() {
    return !!(abortCtl && abortCtl.signal && abortCtl.signal.aborted);
}

function syncAbortBtns() {
    const on = !!(abortCtl && abortCtl.signal && !abortCtl.signal.aborted);
    for (const k of ABORT_KEYS) {
        const b = document.querySelector('#dna-tab [data-dna="' + k + '"]');
        if (!b) continue;
        b.disabled = !on;
        b.classList.toggle('dna-btn-abort-on', on);
    }
}

function clearAbort() {
    abortCtl = null;
    syncAbortBtns();
}

function doAbort() {
    if (!abortCtl || !abortCtl.signal || abortCtl.signal.aborted) {
        toast('现在没有正在进行的请求');
        return;
    }
    abortCtl.abort();
    log('已中断请求，正在断开连接…');
    toast('已中断');
    syncAbortBtns();
}

/* 自动重试次数：0 = 不重试（默认）。只在「内容过滤 / 返回空」这类错误上重试，
   网络断了、key 错了、模型名错了都不重试——重试也不会变好，只是白花钱。 */
function retryTimes() {
    const n = Number(S.retryCount);
    return Number.isFinite(n) ? Math.max(0, Math.min(5, Math.floor(n))) : 0;
}

async function callSafe(prompt, softPrompt, scope, altPrompt, replyMax, onDelta) {
    abortSignal();          /* 本轮任务的中断控制器，按钮在这一刻才可用 */
    syncAbortBtns();
    try {
        try {
            return await callAI(prompt, scope, replyMax, onDelta);
        } catch (e) {
            if (abortedNow()) throw new Error('已手动中断');
            const max = retryTimes();
            const msg = String((e && e.message) || e);
            if (max <= 0) {
                if (isSafetyBlock(msg)) log('请求没走通（' + msg.slice(0, 140) + '）；自动重试是关闭的（0 次），不再试', 'error');
                throw e;
            }
            if (!isSafetyBlock(msg)) throw e;   /* 这类错重试也没用 */
            let last = e;
            for (let i = 1; i <= max; i++) {
                if (abortedNow()) throw new Error('已手动中断');
                /* 第 1 次用精简正文，第 2 次换成内置提示词，之后原样再试 */
                let p = prompt;
                let what = '原样重试';
                if (i === 1 && softPrompt) { p = softPrompt; what = '精简正文'; }
                else if (i === 2 && altPrompt) { p = altPrompt; what = '换内置提示词'; }
                log('自动重试 ' + i + '/' + max + '（' + what + '）……上一次：' + String((last && last.message) || last).slice(0, 120), 'error');
                try {
                    return await callAI(p, scope, replyMax, onDelta);
                } catch (e2) {
                    if (abortedNow()) throw new Error('已手动中断');
                    last = e2;
                    if (!isSafetyBlock(String((e2 && e2.message) || e2))) throw e2;
                }
            }
            log('自动重试 ' + max + ' 次都没成功，放弃', 'error');
            throw last;
        }
    } finally {
        clearAbort();       /* 任务收尾：按钮回到不可用 */
    }
}

/* ------------------------------ 附加配置：智绘姬的自定义 Tool + 末尾多 Role 消息 ------------------------------ */

/* 读智绘姬那份配置（都是全局的，和 LLM 页签里看到的是同一份） */
function chatu8ToolConfig() {
    try {
        const ch = extension_settings[CHATU8];
        return (ch && ch.tool_call_config) || null;
    } catch (e) { return null; }
}

function chatu8TailConfig() {
    try {
        const ch = extension_settings[CHATU8];
        return (ch && ch.tail_messages_config) || null;
    } catch (e) { return null; }
}

/* 插件自己那两个开关才是决定权：智绘姬 LLM 页签那边的 enabled 只管它自己，不干涉这里 */
function toolEnabled() {
    if (!S.breakTool) return false;
    const c = chatu8ToolConfig();
    return !!(c && Array.isArray(c.fields) && c.fields.length);
}

function tailEnabled() {
    if (!S.breakTail) return false;
    const c = chatu8TailConfig();
    return !!(c && Array.isArray(c.messages) && c.messages.length);
}

/* 智绘姬那边的原始开关状态，只用来在面板上说明，不参与判断 */
function chatu8ToolSwitch() {
    const c = chatu8ToolConfig();
    return !!(c && c.enabled !== false);
}

function chatu8TailSwitch() {
    const c = chatu8TailConfig();
    return !!(c && c.enabled !== false);
}

/* 和智绘姬一样：动态随机名（防缓存），或固定名 */
function makeToolName() {
    const c = chatu8ToolConfig() || {};
    if ((c.nameMode || 'dynamic') === 'fixed' && String(c.fixedName || '').trim()) {
        return String(c.fixedName).trim();
    }
    const prefix = c.prefix || 'agw_emit_';
    let nonce = '';
    try {
        const arr = new Uint8Array(8);
        crypto.getRandomValues(arr);
        nonce = Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
        nonce = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    }
    return prefix + nonce;
}

/* 照智绘姬 buildSyntheticToolSchema 的规则拼工具定义 */
function buildToolSchema(name, cfg) {
    const properties = {};
    const required = [];
    for (const f of (cfg.fields || [])) {
        if (!f || !String(f.name || '').trim()) continue;
        const key = String(f.name).trim();
        properties[key] = { type: 'string', description: String(f.description || ('Field ' + key)) };
        if (f.required !== false) required.push(key);
    }
    if (!Object.keys(properties).length) {
        properties.thought_and_context = { type: 'string', description: '你的思考与正文' };
        required.push('thought_and_context');
    }
    return {
        type: 'function',
        function: {
            name,
            description: String(cfg.desc || 'must使用这个工具来进行内容思考和正文回复'),
            parameters: {
                type: 'object',
                properties,
                required: required.length ? required : Object.keys(properties).slice(0, 1)
            }
        }
    };
}

/* 把末尾多 Role 消息追加到 messages 末尾，%TOOL_NAME% 换成真实工具名（同智绘姬 injectTailMessages） */
function injectTail(messages, toolName) {
    const cfg = chatu8TailConfig();
    const out = Array.isArray(messages) ? messages.slice() : [];
    if (!cfg || !S.breakTail || !Array.isArray(cfg.messages)) return out;
    for (const item of cfg.messages) {
        if (!item || !item.role || !item.content) continue;
        const content = String(item.content)
            .replace(/%TOOL_NAME%/g, toolName)
            .replace(/TOOL_NAME%/g, toolName)
            .replace(/%s/g, toolName);
        out.push({ role: String(item.role), content });
    }
    return out;
}

/* 模型走 tool call 回来时，按智绘姬的字段顺序把内容还原成正文 */
function decodeToolCall(message, cfg) {
    const tc = message && Array.isArray(message.tool_calls) ? message.tool_calls[0] : null;
    if (!tc || !tc.function) return '';
    let args = tc.function.arguments;
    if (args && typeof args === 'object') args = JSON.stringify(args);
    let parsed = null;
    try { parsed = JSON.parse(String(args || '')); } catch (e) { parsed = null; }
    if (!parsed) return String(args || '');
    const calls = message && Array.isArray(message.tool_calls) ? message.tool_calls : [];
    if (calls.length > 1) {
        const chunks = calls.map((call) => decodeToolCall({ tool_calls: [call] }, cfg)).filter((s) => String(s || '').trim());
        if (chunks.length) return chunks.join('\n\n');
    }
    /* 上下文预设 ToolCall 与智绘姬 LLM 页签一致：优先读取 display_stream，
       这样即使档案库自己的 Tool 字段配置不同，也不会丢掉预设引导输出。 */
    if (Object.prototype.hasOwnProperty.call(parsed, 'display_stream')) {
        const stream = parsed.display_stream;
        const thought = parsed.thought || parsed.reasoning || '';
        if (thought) return '<thinking>' + String(thought) + '</thinking>\n\n' + String(stream == null ? '' : stream);
        return String(stream == null ? '' : stream);
    }
    const fields = Array.isArray(cfg) && cfg.length
        ? cfg
        : ((cfg && Array.isArray(cfg.fields) && cfg.fields.length)
            ? cfg.fields : [{ name: 'thought_and_context', wrapTag: '' }]);
    let out = '';
    if (calls.length > 1) {
        const chunks = calls.map((call) => decodeToolCall({ tool_calls: [call] }, fields)).filter((s) => String(s || '').trim());
        if (chunks.length) return chunks.join('\n\n');
    }
    for (const f of fields) {
        const key = String(f.name || '').trim();
        if (!key) continue;
        const v = parsed[key];
        if (v === undefined || v === null) continue;
        const sv = typeof v === 'string' ? v : JSON.stringify(v);
        const tag = String(f.wrapTag || '').trim();
        if (tag) {
            const t = sv.trim();
            const already = t.startsWith('<' + tag + '>') || (tag === 'thinking' && t.startsWith('<think'));
            out += already ? (out ? '\n\n' : '') + t : '<' + tag + '>' + sv + '</' + tag + '>\n\n';
        } else {
            out += (out ? '\n\n' : '') + sv;
        }
    }
    /* 模型用了配置里没有的字段名 → 按原顺序把所有值拼出来，别把内容丢了 */
    if (!out.trim()) {
        const vals = Object.keys(parsed)
            .map((k) => parsed[k])
            .filter((v) => v !== undefined && v !== null && String(v).trim() !== '');
        out = vals.map((v) => (typeof v === 'string' ? v : JSON.stringify(v))).join('\n\n');
    }
    return out;
}

/* 从上下文预设中提取「【ToolCall引导】」：
   这是照搬智绘姬 LLM 页签 transformToolCallRequest 的核心行为。
   工具说明进入 tool.description，字段说明进入 display_stream 的 description，
   其余正文仍留在 messages，避免档案正文被塞进工具描述后截断。 */
function extractPresetToolCallGuide(messages) {
    if (!Array.isArray(messages)) return { handled: false };
    const hasMarker = messages.some((m) => String(m && m.content || '').indexOf('【ToolCall引导】') >= 0);
    if (!hasMarker) return { handled: false };
    const toolName = makeToolName();
    let toolDesc = '';
    let fieldDesc = '';
    const guides = [];
    const context = [];
    for (const m of messages) {
        if (!m || !m.content) continue;
        const role = PRESET_ROLES.includes(m.role) ? m.role : 'user';
        const text = stripPresetComments(String(m.content)).replace(/%TOOL_NAME%/g, toolName).replace(/TOOL_NAME%/g, toolName);
        const blocks = text.match(/【ToolCall引导】[\s\S]*?(?=(?:【ToolCall引导】|$))/gi) || [];
        if (!blocks.length) {
            context.push({ role, content: text });
            continue;
        }
        const desc = text.match(/【ToolCall引导】(?:工具说明|工具描述)[\s\S]*?(?=(?:【ToolCall引导】|$))/i);
        const field = text.match(/【ToolCall引导】(?:字段说明|正文说明|参数说明)[\s\S]*?(?=(?:【ToolCall引导】|$))/i);
        if (desc) toolDesc = stripPresetComments(desc[0].replace(/【ToolCall引导】(?:工具说明|工具描述)\s*/i, '').trim());
        if (field) fieldDesc = stripPresetComments(field[0].replace(/【ToolCall引导】(?:字段说明|正文说明|参数说明)\s*/i, '').trim());
        for (const block of blocks) {
            if (desc && block === desc[0]) continue;
            if (field && block === field[0]) continue;
            const cleaned = stripPresetComments(block.replace(/【ToolCall引导】\s*/g, '').trim());
            /* 与 LLM 页签相同：纯英文控制/破限块不发给模型，避免 Google 输入审核拦截。 */
            if (cleaned && /[\u4e00-\u9fff]/.test(cleaned)) guides.push({ role, content: cleaned });
        }
        const rest = stripPresetComments(text.replace(/【ToolCall引导】[\s\S]*?(?=(?:【ToolCall引导】|$))/gi, '').trim());
        if (rest) context.push({ role, content: rest });
    }
    const outMessages = guides.concat(context);
    while (outMessages.length && outMessages[outMessages.length - 1].role === 'assistant') outMessages.pop();
    if (!outMessages.length || outMessages[outMessages.length - 1].role !== 'user') {
        outMessages.push({ role: 'user', content: '请调用 ' + toolName + ' 输出结果。' });
    }
    const schema = {
        type: 'function',
        function: {
            name: toolName,
            description: toolDesc || '请使用这个工具输出最终档案结果。',
            parameters: {
                type: 'object',
                properties: { display_stream: { type: 'string', description: fieldDesc || '把最终档案 JSON 整段写入这里。' } },
                required: ['display_stream']
            }
        }
    };
    return { handled: true, messages: outMessages, toolName, tools: [schema], toolChoice: 'auto', fields: [{ name: 'display_stream', wrapTag: '' }] };
}

function planPresetRequest(prompt) {
    const messages = normalizeMessages(prompt);
    const tx = archiveTransports.get(prompt);
    return tx ? archiveToolPlan(messages, tx) : applyBreakthrough({}, messages);
}

/* 请求体里加上工具和末尾消息；预设内嵌 ToolCall 引导优先，
   否则按档案库「工具与末尾消息」卡片的开关处理。 */
function applyBreakthrough(body, messages) {
    /* 智绘姬本体在时借它的转换实现（格式与它 LLM 页签完全一致）；
       独立环境下它不存在，下面自带的 extractPresetToolCallGuide / buildToolSchema /
       injectTail 就是完整可用的替代路径，不需要任何外部全局。 */
    try {
        const shared = globalThis.__stChatu8TransformToolCallRequest;
        if (typeof shared === 'function') {
            const req = Object.assign({}, body || {}, { messages: Array.isArray(messages) ? messages : [] });
            const got = shared(req, {});
            if (got && got.isToolCallEnabled && got.transformedBody) {
                const transformed = got.transformedBody;
                return {
                    messages: transformed.messages || req.messages,
                    tools: transformed.tools,
                    toolChoice: transformed.tool_choice,
                    toolName: got.toolName,
                    toolFields: got.toolFields
                };
            }
        }
    } catch (e) { /* 共享链不可用时走下面的兼容实现 */ }
    const out = { messages: Array.isArray(messages) ? messages : [] };
    const presetGuide = extractPresetToolCallGuide(out.messages);
    if (presetGuide.handled) {
        out.messages = presetGuide.messages;
        out.tools = presetGuide.tools;
        out.toolChoice = presetGuide.toolChoice;
        out.toolName = presetGuide.toolName;
        out.toolFields = presetGuide.fields;
        return out;
    }
    const tc = chatu8ToolConfig();
    const wantTool = toolEnabled();
    const wantTail = tailEnabled();
    const name = (wantTool || wantTail) ? makeToolName() : 'emit_payload';
    out.messages = out.messages.map((m) => {
        if (!m || typeof m.content !== 'string' || m.content.indexOf('TOOL_NAME%') < 0) return m;
        return Object.assign({}, m, { content: m.content.replace(/%TOOL_NAME%/g, name).replace(/TOOL_NAME%/g, name) });
    });
    if (wantTool || wantTail) {
        out.toolName = name;
        if (wantTool) {
            out.tools = [buildToolSchema(name, tc)];
            out.toolChoice = 'auto';
        }
        if (wantTail) out.messages = injectTail(out.messages, name);
    }
    return out;
}

/* 测试工具里展示「真正发出去的东西」：messages + tool 定义 */
function previewPayload(prompt) {
    const plan = planPresetRequest(prompt);
    const lines = [];
    lines.push('===== messages（共 ' + plan.messages.length + ' 条）=====');
    plan.messages.forEach((m, i) => {
        lines.push('');
        lines.push('--- [' + (i + 1) + '] role=' + m.role + ' ---');
        lines.push(m.content);
    });
    if (plan.tools) {
        lines.push('');
        lines.push('===== tools（1 个，tool_choice=' + plan.toolChoice + '）=====');
        lines.push(JSON.stringify(plan.tools[0], null, 2));
    } else {
        lines.push('');
        lines.push('===== tools：未启用（「Tool 与末尾消息」卡片里没开自定义 Tool）=====');
    }
    return lines.join('\n');
}

/* ------------------------------ 正则 & 测试工具 ------------------------------ */
function renderRegexInfo() {
    const box = document.querySelector('#dna-tab [data-dna="regexInfo"]');
    if (!box) return;
    const name = regexProfileName();
    const n = regexEntriesCount();
    const rows = [
        ['正则配置', name || '（智绘姬里没选）'],
        ['启用的条目', n + ' 条'],
        ['正文是否过正则', S.useRegex ? '是' : '否（已关闭）'],
        ['收哪些楼层', '只收 AI 输出的楼层，玩家输入不进来']
    ];
    box.innerHTML = rows.map((r) =>
        '<div class="dna-kv-row"><span class="dna-kv-k">' + esc(r[0]) + '</span>' +
        '<span class="dna-kv-v">' + esc(String(r[1])) + '</span></div>'
    ).join('');
}

/* 这两项读的是智绘姬 LLM 页签那两份配置 */

/* ------------------------------ 手机 / 电脑界面自适应 ------------------------------ */
/* 自动检测优先用酒馆自己的 isMobile()，拿不到就退回屏宽判断。
   检测出来的结果只影响外观（给 #dna-tab 挂 dna-mobile / dna-desktop），不动任何功能。 */

const UI_MODES = { auto: '自动检测', desktop: '电脑版', mobile: '手机版' };

/* 酒馆自己的 isMobile() 是认 UA 的（手机/平板），最准，优先用它 */
function stIsMobile() {
    try {
        const ctx = getContext();
        if (ctx && typeof ctx.isMobile === 'function') return !!ctx.isMobile();
    } catch (e) { /* 拿不到就自己认 UA */ }
    try {
        return /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(String(navigator.userAgent || ''));
    } catch (e) { return false; }
}

/* 面板实际能用的宽度：窄到这个程度就按手机排版，免得挤成一团 */
function panelNarrow() {
    try {
        const tab = document.querySelector('#dna-tab');
        const w = (tab && tab.getBoundingClientRect().width) || window.innerWidth || 0;
        return w > 0 && w < 560;
    } catch (e) { return false; }
}

function useMobileUI() {
    if (S.uiMode === 'mobile') return true;
    if (S.uiMode === 'desktop') return false;
    return stIsMobile() || panelNarrow();
}

let uiModeTimer = null;
let uiWatched = false;

function applyUiMode() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const mob = useMobileUI();
    tab.classList.toggle('dna-mobile', mob);
    tab.classList.toggle('dna-desktop', !mob);
    const el = tab.querySelector('[data-dna="uiState"]');
    if (el) {
        const why = S.uiMode === 'auto' ? (stIsMobile() ? '认出来是手机' : (panelNarrow() ? '面板太窄' : '认出来是电脑')) : '手动锁定';
        el.textContent = '界面：' + (UI_MODES[S.uiMode] || '自动检测') +
            ' · 当前' + (mob ? '手机版' : '电脑版') + '（' + why + '）';
    }
}

function watchViewport() {
    if (uiWatched) return;
    uiWatched = true;
    const onResize = () => {
        if (S.uiMode !== 'auto') return;
        clearTimeout(uiModeTimer);
        uiModeTimer = setTimeout(applyUiMode, 150);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
}

/* 发送数据 */
/* 智绘姬跑 LLM（正文出 Tag、Tag 修改…）之前，把正文里出场角色的 DNA 档案
   一起塞进它的 messages。用 makeFirst 把自己的监听器排到智绘姬前面，
   这样我们改的是它即将发出去的那份 prompt。 */

const SEND_EVENTS = {
    image_gen: 'ch-llm-image-gen-request',
    tag_modify: 'ch-llm-tag-modify-request',
    char_display: 'ch-llm-char-display-request',
    char_modify: 'ch-llm-char-modify-request',
    visual_mat_prep: 'ch-llm-visual-mat-prep-request'
};
const SEND_LABELS = {
    image_gen: '正文出 Tag',
    tag_modify: 'Tag 修改',
    char_display: '角色展示',
    char_modify: '角色修改',
    visual_mat_prep: '视材准备'
};

/* 一次请求里已经塞过就不再塞（重试 / 同一条 prompt 被重复 emit） */
const sendStamp = new WeakSet();

function promptTextOf(prompt) {
    if (!Array.isArray(prompt)) return '';
    const out = [];
    for (const m of prompt) {
        if (!m) continue;
        if (typeof m.content === 'string') out.push(m.content);
        else if (Array.isArray(m.content)) {
            for (const p of m.content) if (p && p.type === 'text' && p.text) out.push(p.text);
        }
    }
    return out.join('\n');
}

/* 正文里提到了哪些已记录的角色（按名字命中，长的名字优先，避免「漠」抢了「漠然」） */
/* 粗估 token：汉字与全角标点按 1 字 1 token，英文/数字按 4 字符 1 token（宁可估多不估少） */
function estimateTokens(text) {
    const str = String(text || '');
    let cjk = 0, other = 0;
    for (let i = 0; i < str.length; i++) {
        const c = str.charCodeAt(i);
        if ((c >= 0x2e80 && c <= 0x9fff) || (c >= 0xff00 && c <= 0xffef) || (c >= 0x3000 && c <= 0x303f)) cjk++;
        else other++;
    }
    return cjk + Math.ceil(other / 4);
}

/* ------------------------------ 人物形态 ------------------------------ */
/* 同一角色的多个形态在档案库里是「多条档案」，姓名格式由预设规定：
     爱丽丝              ← 没有形态差异的普通角色
     爱丽丝·魔法少女[当前]   ← 当前正在用的形态
     爱丽丝·魔法少女[非当前] ← 别的形态，留着不删
   下面这个函数把这些名字拆成「本名 + 形态名 + 标记」，发送和列表都靠它归组。 */
function formInfo(name) {
    const raw = String(name == null ? '' : name).trim();
    let tag = '';
    let body = raw;
    const m = raw.match(/\[(当前|非当前|永久封印)\]\s*$/);
    if (m) {
        tag = m[1];
        body = raw.slice(0, raw.length - m[0].length).trim();
    }
    let parts = body.split('·');
    let base = (parts[0] || '').trim() || raw;
    let form = parts.slice(1).join('·').trim();
    /* AI 常把形态写成括号：爱丽丝（魔法少女形态）/ 爱丽丝【兽化】/ 爱丽丝(变身)
       这种也要认成形态，否则会当成一个全新角色单独躺一条，两种外形就分不开了。 */
    if (!form) {
        const bm = body.match(/^(.+?)\s*[（(【\[]\s*(.+?)\s*[）)】\]]$/);
        if (bm) {
            const inner = String(bm[2] || '').trim();
            if (inner && /^(当前|非当前|永久封印)$/.test(inner)) {
                /* 括号里写的就是形态标记：A（当前）/ A【非当前】也一样认，不然会被当成另一个角色 */
                tag = inner;
                body = String(bm[1] || '').trim() || body;
                base = body || base;
            } else if (inner) {
                base = String(bm[1] || '').trim() || base;
                form = inner.replace(/形态$/, '').trim();
            }
        }
    }
    return {
        raw,
        base,                       /* 本名：爱丽丝 */
        form,                       /* 形态名：魔法少女（没有形态时为空） */
        tag,                        /* 当前 / 非当前 / 永久封印 / 空 */
        isForm: parts.length > 1 || !!form || !!tag,
        isCurrent: tag === '当前',
        isSealed: tag === '永久封印'
    };
}

/* 把档案名按本名分组：爱丽丝 → 它的全部形态（当前形态排最前） */
function formGroups() {
    const entries = currentEntries();
    const map = new Map();
    for (const name of Object.keys(entries)) {
        const info = formInfo(name);
        if (!map.has(info.base)) map.set(info.base, []);
        map.get(info.base).push({ name, info });
    }
    for (const list of map.values()) {
        list.sort((a, b) => {
            if (a.info.isCurrent !== b.info.isCurrent) return a.info.isCurrent ? -1 : 1;
            if (!!a.info.form !== !!b.info.form) return a.info.form ? 1 : -1;
            return String(a.name).localeCompare(String(b.name), 'zh');
        });
    }
    return map;
}

/* 改姓名末尾的形态标记：爱丽丝·日常[非当前] → 爱丽丝·日常[当前] */
function retagName(name, tag) {
    const body = String(name || '').replace(/\s*\[(当前|非当前|永久封印)\]\s*$/, '').trim();
    return body + (tag ? '[' + tag + ']' : '');
}

/* 把某个形态设为 [当前]：目标打 [当前] 并填本名，同组其它改 [非当前] 并清空本名。
   锁定的档案一律不动（锁就是「AI 别碰这条」）。返回改动列表。 */
function planCurrentForm(base, targetName, pending = null) {
    // 先检查整个组，再改真实库。新形态未落库时也参加预检，失败不留半条记录。
    const entries = currentEntries(), list = formGroups().get(base) || [];
    if (pending) list.push({ name: targetName, info: formInfo(targetName) });
    const target = list.find(x => x.name === targetName);
    if (!target) return { reason: 'not_found' };
    if (target.info.isSealed) return { reason: 'sealed' };
    const moves = [], destinations = new Set();
    let fullKey = targetName;
    for (const {name, info} of list) {
        if (info.isSealed) continue;
        const current = name === targetName;
        const rec = current && pending ? pending.rec : entries[name];
        const lib = current && pending ? pending.lib : libOfName(name);
        if (!lib || !rec) return { reason: 'not_found' };
        const form = info.form || (list.length > 1 ? '原形' : '');
        const to = form ? `${base}·${form}[${current ? '当前' : '非当前'}]` : name;
        const real = current ? base : '';
        if (current) fullKey = to;
        if (destinations.has(form) || (to !== name && (entries[to] || lib.entries[to]))) return {reason:'conflict'};
        destinations.add(form);
        const rename = to !== name, updateBase = (rec['本名'] || '') !== real;
        if (rec._locked && (current || rename || info.isCurrent)) return {reason:'locked'};
        if (rec._locked || (!rename && !updateBase && rec['姓名'] === to)) continue;
        if (((rename || rec['姓名'] !== to) && fieldLocked(name,'姓名')) || (updateBase && fieldLocked(name,'本名'))) return {reason:'locked'};
        moves.push({from:name, to, form, lib, real});
    }
    return {moves, fullKey};
}
function applyCurrentForm(plan) {
    const changes = [];
    for (const {from,to,form,lib,real} of plan.moves) {
        const rec = lib.entries[from];
        if (from !== to) {
            delete lib.entries[from];
            lib.entries[to] = rec;
            moveFieldLocks(from,to);
            if (selected === from) selected = to;
        }
        rec['姓名'] = to;
        rec['本名'] = real;
        lib.updated = Date.now();
        changes.push({from,to,form});
    }
    if (changes.length) atlasChanged('form',plan.fullKey);
    return changes;
}
function setCurrentForm(base, targetName) {
    const plan = planCurrentForm(base,targetName);
    return plan.reason ? [] : applyCurrentForm(plan);
}

/* 正文里点名了某个形态 → 把 [当前] 移过去。
   同时出现多个形态名时，取正文里最后提到的那个（剧情往后走的方向）。 */
function autoSwitchForms(text) {
    const t = String(text || '');
    if (!t) return [];
    const out = [];
    for (const [base, list] of formGroups()) {
        if (list.length < 2) continue;
        if (t.indexOf(base) < 0 && !aliasHit(t, list, currentEntries())) continue;
        const hits = list
            .filter((x) => x.info.form && !x.info.isSealed && t.indexOf(x.info.form) >= 0)
            .sort((a, b) => t.lastIndexOf(b.info.form) - t.lastIndexOf(a.info.form));
        const target = hits[0];
        if (!target || target.info.isCurrent) continue;
        const changed = setCurrentForm(base, target.name);
        if (changed.length) out.push({ base, form: target.info.form, changed });
    }
    return out;
}

/* 同一角色只能有一个 [当前]：以 keepName 为准，同组其它 [当前] 自动改 [非当前] 并清空本名 */
function enforceOneCurrent(base, keepName) {
    const entries = currentEntries();
    /* [当前] 形态的本名必须是原名：AI 偶尔漏填，这里补上 */
    const keep = entries[keepName];
    const keepLib = keep ? libOfName(keepName) : null;
    if (keep && keepLib?.entries?.[keepName] === keep && !keep._locked && !fieldLocked(keepName,'本名') && !String(keep['本名'] || '').trim()) keep['本名'] = base;
    const list = formGroups().get(base) || [];
    const others = list.filter((x) => x.info.isCurrent && x.name !== keepName);
    for (const x of others) {
        const lib = libOfName(x.name);
        const rec = lib && lib.entries && lib.entries[x.name];
        if (!rec || rec._locked) continue;
        const nn = retagName(x.name, '非当前');
        if (lib.entries[nn] || entries[nn]) {
            log('形态改名冲突，已保留两条档案，请手动核对：' + nn, 'warn');
            continue;
        }
        if (fieldLocked(x.name, '姓名') || fieldLocked(x.name, '本名')) continue;
        delete lib.entries[x.name];
        lib.entries[nn] = rec;
        rec['姓名'] = nn;
        rec['本名'] = '';
        moveFieldLocks(x.name, nn);
        if (selected === x.name) selected = nn;
        lib.updated = Date.now();
    }
}

/* ------------------------------ 别称 ------------------------------ */
/* 别称一栏是小名 / 外号 / 昵称的集合，多个用「、」隔开。三处用途：
   ① 写档案时只增不减地并进老档案（AI 这轮没提也不能丢）；
   ② 正文里提到别称也算这个角色出场（发送数据、形态切换都用它判定）；
   ③ 发送 DNA 时别称跟着档案一起发出去，让模型知道「明明」就是「王明」。 */
const ALIAS_FIELD = '别称';
/* 同人标签（danbooru 之类的外部标签）属于"外部数据"：AI 这轮没输出、或写法不一致，
   不代表这条档案该丢掉标签。保存时空值一律保留旧值，避免自动更新把标签清空。 */
const RANOBE_TAG_FIELD = '同人标签';
/* AI 判不出出处时，按提示词的要求会写「无」而不是留空。那不是空字符串，
   只判空挡不住它——会把原来真的 tag 冲掉，看起来就是"标签被清空了"。
   下面这些占位写法一律当空处理，保留老值。真的 tag 是英文，不会撞上。 */
const RANOBE_TAG_PLACEHOLDER = /^(无|没有|暂无|未知|不确定|不详|待定|未知标签|无标签|n\/?a|none|null|nil|-+|—+|\?+)$/i;
const ALIAS_SEP = '、';

/* 关系 / 职业这类"谁都能是"的称呼，不能当别称用。
   别称的用途之一是「正文里提到它就算这个角色出场」，
   所以一个称呼必须唯一指向一个人。「妈妈」被两个角色共用时，
   正文里出现一句「妈妈」，两个人的档案会一起被塞给 AI —— 这就是不严谨的来源。
   下面这些一律不入别称：它们说的是关系或职业，不是这个人的名字。 */
const ALIAS_GENERIC = [
    /* 亲属 */
    '爸爸', '父亲', '爸', '老爸', '妈妈', '母亲', '妈', '老妈',
    '哥哥', '哥', '弟弟', '弟', '姐姐', '姐', '妹妹', '妹',
    '老公', '老婆', '丈夫', '妻子', '儿子', '女儿',
    '爷爷', '奶奶', '外公', '外婆', '祖父', '祖母', '姥姥', '姥爷',
    '叔叔', '阿姨', '舅舅', '姑姑', '伯伯', '婶婶', '舅妈', '姑父', '表哥', '表妹', '堂哥', '堂妹',
    '继父', '继母', '养父', '养母', '义父', '义母', '干爹', '干妈',
    '亲戚', '家人', '家属', '长辈', '晚辈',
    /* 学校 / 职场 */
    '老师', '教师', '教授', '助教', '学生', '同学', '同桌', '校长', '主任', '班长', '组长',
    '老板', '老板娘', '店长', '店员', '掌柜', '经理', '主管', '秘书', '助理', '董事长', '总裁', '社长', '会长', '部长', '队长', '主席', '议员', '干部',
    '同事', '下属', '上司', '客户', '合作伙伴',
    /* 职业 / 身份 */
    '医生', '护士', '警察', '警官', '侦探', '律师', '法官', '军人', '士兵', '保安', '服务员', '收银员', '司机', '厨师', '店员',
    '主人', '仆人', '管家', '女仆', '佣人', '侍从', '执事', '护卫', '保镖',
    '前辈', '后辈', '学长', '学姐', '学弟', '学妹', '师父', '师傅', '徒弟', '弟子',
    '先生', '小姐', '女士', '大人', '殿下', '陛下', '阁下', '少爷', '公主', '王子', '小姐',
    '客人', '顾客', '路人', '陌生人', '居民', '村民', '市民', '邻居', '房东', '租客',
    /* 泛指的某个人 */
    '男子', '女子', '男人', '女人', '少年', '少女', '孩子', '小孩', '老人', '老头', '老太',
    '那个人', '那个男人', '那个女人', '这家伙', '那家伙', '这个人', '这个人',
];
/* 内置那套只是个默认值：用户在「档案库 → 别称禁词」里改过之后，
   就整份用 S.aliasBan 这一份，改完立刻生效（录入、手动编辑、存量清理都查它）。 */
let ALIAS_BAN_CACHE = null;

function aliasBanWords() {
    if (!Array.isArray(S.aliasBan)) {
        S.aliasBan = ALIAS_GENERIC.slice();
        try { saveSettings(true); } catch (e) { /* 存不下就先用着 */ }
    }
    return S.aliasBan;
}

function aliasBanSet() {
    if (!ALIAS_BAN_CACHE) {
        const set = new Set();
        for (const w of aliasBanWords()) {
            const t = String(w == null ? '' : w).replace(/\s+/g, '');
            if (t) set.add(t);
        }
        ALIAS_BAN_CACHE = set;
    }
    return ALIAS_BAN_CACHE;
}

/* 整份写回：去空、去重、去两边空白 */
function aliasBanSave(words) {
    const out = [];
    for (const w of (Array.isArray(words) ? words : [])) {
        const t = String(w == null ? '' : w).trim();
        if (t && out.indexOf(t) < 0) out.push(t);
    }
    S.aliasBan = out;
    ALIAS_BAN_CACHE = null;
    saveSettings(true);
    return out;
}

/* 这个称呼是不是"关系/职业泛称"（是的话不能当别称）
   词表可编辑，下面几条变形规则是固定的 */
function aliasIsGeneric(a) {
    const raw = String(a == null ? '' : a).replace(/\s+/g, '');
    if (!raw) return true;
    const ban = aliasBanSet();
    if (ban.has(raw)) return true;
    /* 「妈妈（来生泪）」「老板【店】」这种带括号注的，把括号去掉再看 */
    const bare = raw.replace(/[（(【\[][^）)】\]]*[）)】\]]/g, '').trim();
    if (bare && bare !== raw && ban.has(bare)) return true;
    /* 「他的妈妈」「来生泪的老板」：带归属的关系称呼 */
    const m = raw.match(/^(.{1,8})的(.+)$/);
    if (m && ban.has(m[2])) return true;
    /* 「店长大人」「老板先生」：泛称 + 敬称 */
    const tail2 = raw.slice(-2);
    if ((tail2 === '大人' || tail2 === '先生' || tail2 === '小姐' || tail2 === '阁下' || tail2 === '殿下')
        && raw.length > 2 && ban.has(raw.slice(0, -2))) return true;
    return false;
}

/* 把一串别称洗一遍：逗号/顿号分开 → 去掉泛称 → 去重拼回 */
function aliasClean(v) {
    const out = [];
    for (const a of aliasSplit(v)) {
        if (!a || aliasIsGeneric(a) || out.indexOf(a) >= 0) continue;
        out.push(a);
    }
    return out.join(ALIAS_SEP);
}

function aliasSplit(v) {
    return String(v == null ? '' : v)
        .split(/[、,，;；\/|｜\n\r\t]+|\s{2,}/)
        .map((s) => s.trim())
        .filter(Boolean);
}

/* 老别称在前、新别称在后，去重后拼回一串 */
function aliasMerge(oldVal, newVal) {
    const out = [];
    /* 老别称也要过一遍：以前已经录进去的「妈妈」「老板」在这里顺手清掉 */
    const push = (a) => { if (a && !aliasIsGeneric(a) && out.indexOf(a) < 0) out.push(a); };
    aliasSplit(oldVal).forEach(push);
    aliasSplit(newVal).forEach(push);
    return out.join(ALIAS_SEP);
}

/* 正文里有没有提到这一组里某个档案的别称（单字别称太容易误伤，跳过） */
/* 同一个别称挂在两个以上角色身上时，它已经无法区分是谁了
   （「妈妈」被两个人占着，正文一出现就会双命中）。
   这种别称留在档案里给人看没问题，但不能再拿来判定"文里提到了谁"。 */
let ALIAS_SHARED = null;
function sharedAliasSet() {
    const entries = currentEntries();
    const seen = new Map();
    for (const n of Object.keys(entries)) {
        const rec = entries[n];
        if (!rec) continue;
        for (const a of aliasSplit(rec[ALIAS_FIELD])) {
            if (a.length < 2) continue;
            seen.set(a, (seen.get(a) || 0) + 1);
        }
    }
    const out = new Set();
    for (const [a, c] of seen) if (c > 1) out.add(a);
    return out;
}

function aliasHit(text, list, entries) {
    const t = String(text || '');
    if (!t || !Array.isArray(list)) return false;
    const shared = ALIAS_SHARED || (ALIAS_SHARED = sharedAliasSet());
    for (const x of list) {
        const rec = (entries || {})[x.name];
        if (!rec) continue;
        for (const a of aliasSplit(rec[ALIAS_FIELD])) {
            if (a.length >= 2 && !shared.has(a) && t.indexOf(a) >= 0) return true;
        }
    }
    return false;
}

/* 老档案里已经录进去的泛称别称（妈妈、老板…）一次性摘掉，
   renderList 时顺手跑，改完自动存盘。 */
function sanitizeAliases() {
    const entries = currentEntries();
    let changed = 0;
    const removed = [];
    for (const n of Object.keys(entries)) {
        const rec = entries[n];
        if (!rec) continue;
        /* 别称这个字段被单独锁住：等于用户明说"这个别动"，清理也跳过 */
        if (rec._locked || formInfo(n).isSealed || fieldLocked(n, ALIAS_FIELD)) continue;
        const before = String(rec[ALIAS_FIELD] || '');
        if (!before.trim()) continue;
        const after = aliasClean(before);
        if (after === before) continue;
        for (const a of aliasSplit(before)) {
            if (aliasIsGeneric(a) && removed.indexOf(a) < 0) removed.push(a);
        }
        rec[ALIAS_FIELD] = after;
        atlasChanged('edit', n);
        rec._updated = rec._updated || Date.now();
        changed++;
    }
    if (changed) {
        saveSettings(true);
        ALIAS_SHARED = null;
        log('别称清掉了 ' + changed + ' 份档案里的关系 / 职业泛称' +
            (removed.length ? ('（' + removed.slice(0, 8).join('、') + (removed.length > 8 ? '…' : '') + '）') : '') +
            '：这类称呼谁都能用，不能当别称');
        toast('已清掉别称里的关系称呼' + (removed.length ? '：' + removed.slice(0, 3).join('、') : ''));
    }
    return changed;
}

/* ------------------------------ 别称禁词（档案库下面那块） ------------------------------ */
function renderAliasBan() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const words = aliasBanWords();
    const cnt = tab.querySelector('[data-dna="banCount"]');
    if (cnt) cnt.textContent = String(words.length);
    const box = tab.querySelector('[data-dna="banChips"]');
    if (!box) return;
    if (!words.length) {
        box.innerHTML = '<span class="dna-empty-inline">（空：别称不再过滤任何词，正文提到谁就算谁）</span>';
        return;
    }
    box.innerHTML = words.map((w) => '<span class="dna-ban-chip">' + esc(w) +
        '<button type="button" class="dna-ban-x" data-ban-del="' + esc(w) + '" title="把这个词从禁词表里删掉">×</button></span>').join('');
}

function onBanAdd() {
    const tab = document.querySelector('#dna-tab');
    const inp = tab ? tab.querySelector('[data-dna="banInput"]') : null;
    const raw = String((inp && inp.value) || '');
    if (!raw.trim()) { toast('先输入要禁的词'); return; }
    const cur = aliasBanWords();
    const add = [];
    for (const w of raw.split(/[、,，;；\/|｜\s]+/)) {
        const t = String(w || '').trim();
        if (t && cur.indexOf(t) < 0 && add.indexOf(t) < 0) add.push(t);
    }
    if (!add.length) { toast('这些词已经在禁词里了'); return; }
    aliasBanSave(cur.concat(add));
    if (inp) inp.value = '';
    renderAliasBan();
    /* 新禁的词如果已经录进别称了，顺手清掉 */
    try { sanitizeAliases(); } catch (e) { /* 忽略 */ }
    renderList();
    log('别称禁词 + ' + add.join('、') + '（现在共 ' + aliasBanWords().length + ' 个）');
    toast('已加入 ' + add.length + ' 个禁词');
}

function onBanDelete(word) {
    const w = String(word == null ? '' : word).trim();
    if (!w) return;
    const cur = aliasBanWords();
    const next = cur.filter((x) => String(x) !== w);
    if (next.length === cur.length) return;
    aliasBanSave(next);
    renderAliasBan();
    log('别称禁词 - ' + w + '（现在共 ' + aliasBanWords().length + ' 个）');
    toast('已从禁词里删掉「' + w + '」');
}

function openAliasBanEditor() {
    const words = aliasBanWords();
    const body =
        '<div class="dna-modal-sec"><i class="fa-solid fa-ban"></i>别称禁词</div>' +
        '<div class="dna-modal-meta">一行一个，也可以用逗号、顿号隔开。这些词不会被录成别称。</div>' +
        '<div class="dna-modal-field">' +
            '<textarea class="st-chatu8-edit-input dna-mono" data-ban-ta rows="14">' + esc(words.join('\n')) + '</textarea>' +
        '</div>' +
        '<div class="st-chatu8-edit-buttons dna-modal-foot">' +
            '<button type="button" class="st-chatu8-edit-button cancel" data-modal-cancel>取消</button>' +
            '<button type="button" class="st-chatu8-edit-button send" data-modal-save>保存</button>' +
        '</div>';
    dnaModalOpen('编辑别称禁词', body);
    dnaModalWire((mask) => {
        const ta = mask.querySelector('[data-ban-ta]');
        const before = words.length;
        const next = aliasBanSave(String((ta && ta.value) || '').split(/[、,，;；\/|｜\n\r\t]+/));
        renderAliasBan();
        try { sanitizeAliases(); } catch (e) { /* 忽略 */ }
        renderList();
        log('别称禁词已改为 ' + next.length + ' 个（原 ' + before + ' 个）');
        toast('禁词表已保存：' + next.length + ' 个词');
    });
}

function onBanExport() {
    const words = aliasBanWords();
    const payload = { type: 'st-chatu8-dna-aliasban', version: 1, count: words.length, words: words.slice() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'DNA别称禁词.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    log('已导出别称禁词 ' + words.length + ' 个');
    toast('已导出禁词 ' + words.length + ' 个');
}

function onBanImportFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const raw = String(reader.result || '');
            const txt = raw.trim();
            let words = [];
            if (txt.charAt(0) === '[' || txt.charAt(0) === '{') {
                const data = JSON.parse(txt);
                if (Array.isArray(data)) words = data;
                else if (data && Array.isArray(data.words)) words = data.words;
                else if (data && Array.isArray(data.ban)) words = data.ban;
                else throw new Error('文件里没有 words 数组');
            } else {
                words = txt.split(/[、,，;；\/|｜\n\r\t]+/);   /* 纯文本也能导：一行一个 */
            }
            const cur = aliasBanWords();
            const add = [];
            for (const w of words) {
                const t = String(w == null ? '' : w).trim();
                if (t && cur.indexOf(t) < 0 && add.indexOf(t) < 0) add.push(t);
            }
            if (!add.length) { toast('导入的词都已经在禁词里了'); return; }
            aliasBanSave(cur.concat(add));
            renderAliasBan();
            try { sanitizeAliases(); } catch (e) { /* 忽略 */ }
            renderList();
            log('导入别称禁词 ' + add.length + ' 个（现在共 ' + aliasBanWords().length + ' 个）');
            toast('已导入 ' + add.length + ' 个禁词');
        } catch (e) {
            log('禁词导入失败：' + (e && e.message ? e.message : e), 'error');
            toast('禁词导入失败：' + (e && e.message ? e.message : e), 'error');
        }
    };
    reader.readAsText(file, 'utf-8');
}

function bindAliasBan(tab) {
    if (!tab) return;
    const one = (sel, ev, fn) => {
        const el = tab.querySelector(sel);
        if (!el || el.dataset.banBound === '1') return;
        el.dataset.banBound = '1';
        el.addEventListener(ev, fn);
    };
    one('[data-dna="banChips"]', 'click', (e) => {
        const x = (e.target && e.target.closest) ? e.target.closest('[data-ban-del]') : null;
        if (!x) return;
        e.preventDefault();
        e.stopPropagation();
        onBanDelete(x.getAttribute('data-ban-del'));
    });
    one('[data-dna="banAdd"]', 'click', () => onBanAdd());
    one('[data-dna="banInput"]', 'keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); onBanAdd(); }
    });
    one('[data-dna="banEdit"]', 'click', () => openAliasBanEditor());
    one('[data-dna="banExport"]', 'click', () => onBanExport());
    one('[data-dna="banImport"]', 'click', () => {
        const f = tab.querySelector('[data-dna="banFile"]');
        if (f) f.click();
    });
    one('[data-dna="banFile"]', 'change', (e) => {
        const f = e.target && e.target.files && e.target.files[0];
        try { onBanImportFile(f); } finally { try { e.target.value = ''; } catch (err) { /* 忽略 */ } }
    });
    renderAliasBan();
}

function pickSendRecords(text) {
    ALIAS_SHARED = null;   /* 别称可能刚被改过，重算一次「哪些别称被多人共用」 */
    const entries = currentEntries();
    const all = false;   /* 发送范围设置已删掉：固定只发正文里被提到的角色（外加勾了「强制发送」的） */
    const t = String(text || '');
    const groups = formGroups();
    const out = [];
    /* 按「本名」分组判断，正文提到本名就算这个角色出场，
       然后只发一个形态：正文点名了某个形态就发那个，否则发 [当前] 那个。
       这样「日常黑发洋装」和「变身后粉发战斗服」不会同时塞给 AI 打架。 */
    for (const [base, group] of groups) {
        const list = group.filter(x => !x.info.isSealed);
        if (!list.length) continue;
        /* 勾了强制发送的那几条：不看正文，每次都带上 */
        const forced = list.filter((x) => { const r = entries[x.name]; return !!(r && r._forceSend); });
        if (base.length < 2 && !forced.length) continue;
        const mentioned = all || t.indexOf(base) >= 0 || aliasHit(t, list, entries) || forced.length > 0;
        const formHits = list.filter((x) => x.info.form && !x.info.isSealed && t.indexOf(x.info.form) >= 0);
        if (!mentioned && !formHits.length) continue;
        let pick;
        if (formHits.length) {
            pick = formHits;                                   /* 正文点名了形态 */
        } else {
            const cur = list.find((x) => x.info.isCurrent);     /* 当前形态 */
            if (cur) pick = [cur];
            else {
                const plain = list.find((x) => !x.info.form);   /* 没有形态标记的老档案 */
                pick = plain ? [plain] : list.slice(0, 1);
            }
        }
        /* 强制发送的形态：就算不是 [当前] 形态、正文也没提到，也一起发出去 */
        for (const x of forced) { if (pick.indexOf(x) < 0) pick.push(x); }
        for (const x of pick) {
            const content = buildContent(entries[x.name], true);
            if (content) out.push({ name: x.name, content, form: x.info.form });
        }
    }
    return out;
}

/* 连点正文 → 智绘姬的操作弹窗里点「档案生成」时走到这里：
   只把这一个楼层交给自动记录那套流程（提示词、预设、正则、形态切换全都不变）。
   楼层号拿不到就退回「只记录最近 1 层 AI 回复」。 */
window.__DNA_RECORD_FLOOR__ = function (floor) {
    if (!S.enabled) {
        toast('档案库已停用，先到「设置」里打开', 'error');
        return false;
    }
    const hasFloor = (typeof floor === 'number' && isFinite(floor) && floor >= 0);
    const run = hasFloor ? runScan({ floor: Math.round(floor) }) : runScan({ depth: 1 });
    Promise.resolve(run).catch((e) => {
        log('档案生成失败：' + ((e && e.message) || e), 'error');
    });
    return true;
};

const atlasHooks = new Map();
const atlasListeners = new Map();
function atlasChanged(reason,fullKey) {
    if (!atlasListeners.size) return;
    const event = Object.freeze({reason,baseName:formInfo(fullKey).base,fullKey});
    // 等本次同步保存和重命名全部完成再通知；单个监听器失败不影响其它监听器。
    for (const [id,fn] of atlasListeners) {
        Promise.resolve().then(() => atlasListeners.get(id) === fn && fn(event))
            .catch(e => console.warn('[DNA] 变更通知失败',e));
    }
}
const atlasGroups = {
    hairColor: ['发色', '发色细节'], eyes: ['瞳色', '眼型', '特殊瞳孔/巩膜'],
    hairStyle: ['主发型', '前发/刘海', '鬓发/侧发', '顶部/后部特征', '发质', '发饰/配饰', '当前发型'],
    face: ['脸型', '脸部轮廓细节', '眉毛', '睫毛', '鼻型', '唇型', '胡须', '耳部', '牙齿', '面部印象'],
    marks: ['永久面部标记及位置', '固定妆容/面部彩绘'], base: ['肤色', '年龄', '非人部位']
};
function atlasKey(k) {
    return k.trim().replace(/^发饰(?:\/配饰)?(?:（.*）)?$/, '发饰/配饰').replace(/^非人部位（.*）$/, '非人部位');
}
function atlasSlots(text) {
    const slots = Object.create(null);
    for (const [, k, v] of String(text || '').matchAll(/([^;；{}\n]+)\{([^{}]*)\}/g)) slots[atlasKey(k)] = v.trim();
    return slots;
}
function atlasTags(values) {
    return values.filter(v => v && !/^(none|无|同初始|same as initial)$/i.test(v)).join(', ');
}
function atlasRole(name, form = '') {
    const entries = currentEntries();
    const key = !form && Object.hasOwn(entries, name) ? name :
        formGroups().get(name)?.find(x => form ? x.info.form === form : !x.info.isSealed)?.name;
    if (!key) return null;
    const rec = entries[key], info = formInfo(key);
    const fields = Object.fromEntries(Object.entries(rec).filter(([k,v]) => !k.startsWith('_') && typeof v === 'string'));
    const slots = atlasSlots(fields['头部DNA']);
    const head = { slots };
    for (const [group, keys] of Object.entries(atlasGroups)) head[group] = atlasTags(keys.map(k => slots[k]));
    const parts = { head, fanwork: fields['同人标签'] || '', outfitDetails: fields['衣服小细节'] || '', roleProps: fields['角色道具'] || '', weaponEquipment: fields['武器装备DNA'] || '',
        body: { upper: fields['上半身DNA'] || '', lower: fields['下半身DNA'] || '' },
        outfit: { current: fields['当前衣着/装扮'] || '', upper: fields['上半身服装'] || '', lower: fields['下半身服装'] || '' } };
    return { fullKey:key, baseName:info.base, formName:info.form, isLocked:!!rec._locked, isForced:!!rec._forceSend,
        isCurrent:info.isCurrent || (!info.isForm && !formGroups().get(info.base)?.some(x => x.info.isCurrent)),
        isSealed:info.isSealed, fields, rawFields:{...fields}, headSlots:slots, parts };
}
function atlasText(v) {
    if (v == null) return '';
    if (typeof v !== 'string') throw new TypeError('需要字符串');
    return v.trim();
}
function atlasApply(fields, patch, sending) {
    const f = { ...fields }, { head = {}, body = {}, outfit = {} } = patch;
    const changes = new Map();
    function setSlot(k,v) {
        if (v === undefined) return;
        const key = atlasKey(k), value = atlasText(v);
        if (!key || /[{};；\n]/.test(key) || /[{}]/.test(value)) throw new Error('槽格式错误');
        changes.set(key, value || 'none');
    }
    for (const [group, keys] of Object.entries(atlasGroups)) {
        const v = head[group];
        if (v === undefined) continue;
        if (v && typeof v === 'object') {
            for (const [k,val] of Object.entries(v)) {
                if (!keys.includes(atlasKey(k))) throw new Error('槽分组错误');
                setSlot(k,val);
            }
        } else if (head.replaceGroups === true || (Array.isArray(head.replaceGroups) && head.replaceGroups.includes(group))) {
            // 仅在明确指定整组替换时清空其它槽；普通字符串只更新该组主槽。
            keys.forEach((k,i) => setSlot(k,i ? null : v));
        } else if (v != null && atlasText(v)) setSlot(keys[0],v);
    }
    for (const [k,v] of Object.entries(head.slots || {})) setSlot(k,v);
    const touched = changes.size > 0;
    if (touched) {
        const seen = new Set();
        let text = (f['头部DNA'] || '').replace(/([^;；{}\n]+)\{([^{}]*)\}/g, (raw,k) => {
            const key = atlasKey(k);
            seen.add(key);
            return changes.has(key) ? `${k}{${changes.get(key)}}` : raw;
        });
        for (const [k,v] of changes) if (!seen.has(k) && v !== 'none') text += (text ? '; ' : '') + `${k}{${v}}`;
        f['头部DNA'] = text;
    }
    for (const [k,field] of [['fanwork','同人标签'],['roleProps','角色道具'],['weaponEquipment','武器装备DNA'],['outfitDetails','衣服小细节'],['species','物种'],['genderAge','性别/年龄'],['alias','别称']]) {
        if (patch[k] !== undefined) f[field] = atlasText(patch[k]);
    }
    const slots = atlasSlots(f['头部DNA']);
    if (atlasTags([slots['当前发型']])) { delete slots['主发型']; delete slots['顶部/后部特征']; }
    const headTags = atlasTags(Object.values(slots));
    const tags = text => text?.includes('{') ? atlasTags(Object.values(atlasSlots(text))) : text;
    const prompt = (k,values) => {
        const text = atlasTags(values);
        f[k] = text ? `这是生图的${k.slice(0,-1)}提示词：${text}` : '';
    };
    if (sending && (touched || body.upper !== undefined || body.lower !== undefined)) f['外貌特征'] = '';
    if (outfit.all !== undefined) f['当前衣着/装扮'] = atlasText(outfit.all);
    else if (outfit.current !== undefined) f['当前衣着/装扮'] = atlasText(outfit.current);
    else if (sending && (outfit.upper !== undefined || outfit.lower !== undefined)) f['当前衣着/装扮'] = '';
    for (const [side,label] of [['upper','上半身'],['lower','下半身']]) {
        const upper = side === 'upper', dna = label+'DNA', wear = label+'服装';
        if (body[side] !== undefined) f[dna] = atlasText(body[side]);
        if (body[side] !== undefined || (upper && touched)) prompt(label+'外貌串', [upper && headTags, tags(f[dna])]);
        if (outfit.all !== undefined) f[wear] = f[wear+'串'] = '';
        else {
            if (outfit[side] !== undefined) f[wear] = atlasText(outfit[side]);
            if (outfit[side] !== undefined || (upper && (touched || outfit.stripHeadPrefix))) {
                prompt(wear+'串', [upper && f[wear] && !touched && !outfit.stripHeadPrefix && headTags, tags(f[wear])]);
            }
        }
    }
    if (sending && touched) f['头部DNA'] = f['头部DNA'].replace(/[^;；{}\n]+\{none\}[;；]?/gi,'').trim();
    return f;
}
function atlasSetCurrent(base,form) {
    if (typeof base !== 'string' || typeof form !== 'string') return {ok:false,reason:'invalid_name'};
    const role = atlasRole(base,form);
    if (!role) return {ok:false,reason:'not_found'};
    const plan = planCurrentForm(role.baseName,role.fullKey);
    if (plan.reason) return {ok:false,reason:plan.reason};
    if (applyCurrentForm(plan).length) { saveSettings(true); renderList(); }
    return {ok:true,fullKey:plan.fullKey};
}
function atlasWrite(name, patch, {formName = '', createIfAbsent = false, makeCurrent = false, skipLockedFields = false} = {}) {
    if (typeof name !== 'string' || typeof formName !== 'string' || !name.trim() || /[\r\n]/.test(name+formName)) return {ok:false,reason:'invalid_name'};
    name = name.trim(); formName = formName.trim();
    const role = atlasRole(name,formName);
    if (!role && !createIfAbsent) return {ok:false,reason:'not_found'};
    if (role?.isSealed) return {ok:false,reason:'sealed'};
    if (role?.isLocked) return {ok:false,reason:'locked'};
    const group = formGroups().get(name);
    if (!role && group && !formName) return {ok:false,reason:'sealed'};
    const key = role?.fullKey || (formName ? `${name}·${formName}[${group ? '非当前' : '当前'}]` : name);
    const info = formInfo(key);
    if (key in Object.prototype || (!role && (info.isSealed || (formName && (info.base !== name || info.form !== formName))))) return {ok:false,reason:'invalid_name'};
    if (!role && !formName && info.form) {
        return atlasWrite(info.base,patch,{formName:info.form,createIfAbsent,makeCurrent:makeCurrent || info.isCurrent,skipLockedFields});
    }
    const before = role?.fields || {'姓名':key,'本名':info.tag === '非当前' ? '' : info.base};
    const diff = f => Object.keys(f).filter(k => (f[k] ?? '') !== (before[k] ?? ''));
    let after;
    try { after = atlasApply(before,patch,false); } catch { return {ok:false,reason:'invalid_patch'}; }
    const skipped = new Set(diff(after).filter(k => fieldLocked(key,k)));
    if (skipped.size && !skipLockedFields) return {ok:false,reason:'locked'};
    let effective = patch;
    if (skipped.size) {
        // 先移除被锁的输入再重算生图串，避免被跳过的外貌仍然混进提示词。
        const body = {...patch.body}, outfit = {...patch.outfit};
        for (const [side,label] of [['upper','上半身'],['lower','下半身']]) {
            if (skipped.has(label+'DNA')) delete body[side];
            if (skipped.has(label+'服装')) delete outfit[side];
        }
        if (skipped.has('当前衣着/装扮')) delete outfit.current;
        if (['当前衣着/装扮','上半身服装','下半身服装'].some(k => skipped.has(k))) delete outfit.all;
        effective = {...patch,head:skipped.has('头部DNA') ? {} : patch.head,body,outfit};
        after = atlasApply(before,effective,false);
        for (const k of diff(after)) if (fieldLocked(key,k)) { skipped.add(k); after[k] = before[k]; }
    }
    // 不在预检前创建空库或写入新形态，拒绝时不留记录或历史。
    let b = role ? libOfName(key) : bucket(cardKey(),false);
    if (role && !b) return {ok:false,reason:'no_card'};
    const old = b?.entries[key];
    if (!role && old) return {ok:false,reason:'conflict'};
    const rec = {...old,...after,_updated:Date.now()};
    const pending = role ? null : {lib:b || {entries:{}},rec};
    const plan = makeCurrent ? planCurrentForm(info.base,key,pending) : null;
    if (plan?.reason) return {ok:false,reason:plan.reason};
    if (!b) {
        b = bucket(cardKey(),true);
        if (!b) return {ok:false,reason:'no_card'};
        for (const move of plan?.moves || []) if (move.lib === pending.lib) move.lib = b;
    }
    const written = !role || diff(after).length > 0;
    if (written) {
        if (effective.outfit?.all !== undefined) rec._atlasWhole = !!after['当前衣着/装扮'];
        else if (effective.outfit?.upper !== undefined || effective.outfit?.lower !== undefined) delete rec._atlasWhole;
        if (old) rec._hist = [snapshotRecord(old),...(old._hist || [])].slice(0,HIST_MAX);
        b.entries[key] = rec;
        b.updated = rec._updated;
    }
    const switched = plan && applyCurrentForm(plan).length;
    const fullKey = plan?.fullKey || key;
    if (written || switched) {
        saveSettings(true);
        if (written && !switched) atlasChanged('patch',fullKey);
        renderList();
    }
    return {ok:true,fullKey,isLocked:false,skippedFields:[...skipped]};
}
function atlasSceneKey() {
    const chat = chatStoreId(), ctx = getContext();
    return chat && JSON.stringify([ctx.groupId,ctx.characters?.[ctx.characterId]?.avatar,chat]);
}
function atlasScene() {
    return {env:'',bgProps:'',isLocked:false,updatedFloorId:null,...S.atlasScenes?.[atlasSceneKey()]};
}
function atlasPatchScene(p = {}) {
    const key = atlasSceneKey(), scene = atlasScene();
    if (!key) return {ok:false,reason:'no_chat'};
    if (scene.isLocked && !(p.isLocked === false && p.env === undefined && p.bgProps === undefined && p.floorId === undefined)) return {ok:false,reason:'locked'};
    try {
        for (const k of ['env','bgProps']) if (p[k] !== undefined) scene[k] = atlasText(p[k]);
    } catch { return {ok:false,reason:'invalid_patch'}; }
    if (p.floorId !== undefined) scene.updatedFloorId = p.floorId;
    if (typeof p.isLocked === 'boolean') scene.isLocked = p.isLocked;
    if (!S.atlasScenes) S.atlasScenes = {};
    S.atlasScenes[key] = scene;
    saveSettings(true);
    return {ok:true,...scene};
}
window.Chatu8DNA = {
    apiVersion:2, getRole:atlasRole, patchRoleParts:atlasWrite, setCurrentForm:atlasSetCurrent,
    listForms(baseName) { return (formGroups().get(baseName) || []).map(x => atlasRole(x.name)).filter(Boolean); },
    getStatus() { return {apiVersion:2,enabled:!!S.enabled,sendEnabled:!!S.sendEnabled,followMode:S.followMode}; },
    isAliasBanned(word) { return aliasIsGeneric(word); },
    registerOnChange(id,fn) { if (id && typeof fn === 'function') atlasListeners.set(id,fn); },
    unregisterOnChange(id) { return atlasListeners.delete(id); },
    getScene:atlasScene, patchScene:atlasPatchScene,
    listRoles:() => Object.keys(currentEntries()).map(name => atlasRole(name)).filter(Boolean).map(role => {
        const {fullKey,baseName,formName,isLocked,isForced} = role;
        return {fullKey,baseName,formName,isLocked,isForced,isCurrent:role.isCurrent,isSealed:role.isSealed,rawFields:role.rawFields,parts:role.parts};
    }),
    registerBeforeSend(id,fn) { if (id && typeof fn === 'function') atlasHooks.set(id,fn); },
    unregisterBeforeSend(id) { return atlasHooks.delete(id); }
};
function atlasSend(recs,kind,data,bodyText = '') {
    const ctx = {kind, floorId:data.floorId, bodyText:String(bodyText || ''), scene:atlasScene(), entries:recs.map(r => { const role = atlasRole(r.name); return role && !role.isSealed ? {...role,patch:{}} : null; }).filter(Boolean)};
    ctx.includeForm = (baseName, formName) => {
        const role = atlasRole(baseName, formName);
        if (!role || role.isSealed) return null;
        const existing = ctx.entries.find(x => x.fullKey === role.fullKey);
        if (existing) return existing;
        const entry = {...role, patch:{}};
        ctx.entries.push(entry);
        return entry;
    };
    for (const fn of atlasHooks.values()) {
        try {
            const r = fn(ctx);
            if (r && typeof r.then === 'function') r.catch(e => console.warn('[DNA] beforeSend 钩子异步失败', e));
        } catch (e) { console.warn('[DNA] beforeSend 钩子失败', e); }
    }
    const out = new Map();
    for (const entry of ctx.entries) {
        if (!entry || entry.isSealed || formInfo(entry.fullKey).isSealed) continue;
        let role = entry;
        if (entry.overrideForm !== undefined && entry.overrideForm !== entry.formName) {
            const target = entry.overrideForm === ''
                ? (atlasRole(entry.baseName,'原形') || atlasRole(entry.baseName,'本体') || atlasRole(entry.baseName))
                : atlasRole(entry.baseName,entry.overrideForm);
            if (target && !target.isSealed) role = target;
            else log('图鉴指定形态不存在或已封印，本次回退到：' + entry.fullKey,'warn');
        }
        const patch = entry.patch || {};
        const f = atlasApply(role.fields,patch,true);
        const omit = new Set(Array.isArray(patch.omitFields) ? patch.omitFields : []);
        const hasWear = !!(f['上半身服装'] || f['下半身服装']);
        // 在组装之前省略整个字段，包括多行值和模板外的补充行。
        for (const k of omit) if (typeof k === 'string') delete f[k];
        const lines = [];
        if (patch.headerNote) lines.push(String(patch.headerNote));
        lines.push(buildContent(f,true));
        const whole = patch.outfit?.all || currentEntries()[role.fullKey]?._atlasWhole;
        if (whole && f['当前衣着/装扮'] && !hasWear && !sendFieldOn('当前衣着/装扮') && S.sendFields?.['当前衣着/装扮'] !== false) lines.push('当前衣着/装扮：'+f['当前衣着/装扮']);
        if (f['衣服小细节'] && sendFieldOn('衣服小细节') && !tplFields().includes('衣服小细节')) lines.push('衣服小细节：'+f['衣服小细节']);
        if (f['角色道具'] && !tplFields().includes('角色道具') && sendFieldOn('角色道具') && !(f['角色道具'] === f['武器装备DNA'] && sendFieldOn('武器装备DNA') && tplFields().includes('武器装备DNA'))) lines.push('【🎒道具场记】'+f['角色道具']);
        out.set(role.fullKey,{name:role.fullKey,content:lines.filter(Boolean).join('\n')});
    }
    return {rows:[...out.values()],scene:[ctx.scene.env,ctx.scene.bgProps].filter(Boolean).join(', ')};
}
function buildSendBlock(recs) {
    if (!recs.length) return '';
    return '【以下角色已登记 DNA 档案，写这一段时必须严格照此设定，不得改写】\n\n' +
        recs.map((r) => '▍' + r.name + '\n' + r.content).join('\n\n') +
        '\n\n【DNA 档案到此为止】';
}

/* 追加到末尾那条 user 消息里；没有 user 消息就新加一条 */
function appendToPrompt(prompt, block) {
    if (!block) return false;
    for (const anchor of [/\{\{(?:DNA档案|DNA_ARCHIVE)\}\}/, /<\/历史前文>/]) {
        for (const m of prompt) {
            for (const part of Array.isArray(m?.content) ? m.content : [m]) {
                const k = part === m ? 'content' : 'text';
                if (typeof part?.[k] !== 'string' || !anchor.test(part[k])) continue;
                part[k] = part[k].replace(anchor, hit => hit.startsWith('<') ? '\n'+block+'\n'+hit : block);
                return true;
            }
        }
    }
    for (let i = prompt.length - 1; i >= 0; i--) {
        const m = prompt[i];
        if (!m || m.role !== 'user') continue;
        if (typeof m.content === 'string') m.content = m.content + '\n\n' + block;
        else if (Array.isArray(m.content)) m.content = m.content.concat([{ type: 'text', text: block }]);
        else m.content = block;
        return true;
    }
    prompt.push({ role: 'user', content: block });
    return true;
}

/* ------------------------------ 发送数据用的「最新正文」 ------------------------------ */
/* 发送数据要按「最新一层正文」里提到的角色来挑档案。
   原来拿整条 prompt 文本去匹配（历史楼层、角色卡里出现的名字会一起命中，不该发的也发了）。
   这段正文还要先过智绘姬的正则：collectChatText 内部会串行走它的正则管道，
   但正则管道是异步的、发送钩子是同步的，所以这里预先算好缓存，钩子里同步取。 */
let LAST_BODY = { text: '', floor: -1, at: 0 };
let LAST_BODY_RUN = null;

/* 同步取最新一层 AI 回复的原文与楼层号（钩子里要用，不能 await） */
function latestBodySync() {
    try {
        const ctx = SillyTavern.getContext();
        const chat = ctx && ctx.chat;
        if (!Array.isArray(chat)) return { text: '', floor: -1 };
        for (let i = chat.length - 1; i >= 0; i--) {
            const m = chat[i];
            if (!m || m.is_user || m.is_system) continue;
            const t = String(m.mes || m.message || '').trim();
            if (t) return { text: t, floor: i };
        }
    } catch (e) { /* 拿不到就算了 */ }
    return { text: '', floor: -1 };
}

/* 把最新一层正文过一遍智绘姬正则后缓存起来（异步，AI 出新楼层时调） */
function refreshLastBody() {
    if (LAST_BODY_RUN) return LAST_BODY_RUN;
    LAST_BODY_RUN = (async () => {
        try {
            const bag = await collectChatText(1);
            const text = String((bag && bag.text) || '').trim();
            if (!text) return;
            LAST_BODY = {
                text,
                floor: (bag && typeof bag.to === 'number') ? bag.to : -1,
                at: Date.now()
            };
        } catch (e) {
            /* 正则 / 采集挂了就保持上一份，钩子里会退回原文 */
        } finally {
            LAST_BODY_RUN = null;
        }
    })();
    return LAST_BODY_RUN;
}

/* 发送时真正用来匹配角色名的正文：优先用「同一楼层的正则版」，否则用原文并顺手刷新缓存 */
function sendBodyText() {
    const now = latestBodySync();
    if (now.floor >= 0 && LAST_BODY.floor === now.floor && LAST_BODY.text) return LAST_BODY.text;
    if (now.text) { refreshLastBody(); return now.text; }
    return '';
}

/* 取指定楼层正文（同步）：同一楼层有正则缓存就用缓存，否则直接读那一层的原文 */
function floorBodySync(floor) {
    const n = Number(floor);
    if (!Number.isFinite(n) || n < 0) return '';
    const idx = Math.round(n);
    if (LAST_BODY.floor === idx && LAST_BODY.text) return LAST_BODY.text;
    try {
        const ctx = SillyTavern.getContext();
        const chat = ctx && ctx.chat;
        if (!Array.isArray(chat) || !chat[idx] || chat[idx].is_user || chat[idx].is_system) return '';
        return String(chat[idx].mes || chat[idx].message || '').trim();
    } catch (e) { return ''; }
}

/* 智绘姬的请求里会把待编译的正文原样包在 <待编译源文本>…</待编译源文本> 里 */
function pendingSourceText(prompt) {
    const all = promptTextOf(prompt).matchAll(/<待编译源文本>([\s\S]*?)<\/待编译源文本>/g);
    let last = '';
    for (const m of all) if (m[1].trim()) last = m[1].trim();
    return last;
}

/* 发送时用来挑角色的正文：优先本次请求的楼层（旧楼重画/续写），其次请求里的 <待编译源文本>，最后退回最新一层 */
function sendBodyTextFor(data) {
    const byFloor = floorBodySync(data && data.floorId);
    if (byFloor) return byFloor;
    const pending = pendingSourceText(data && data.prompt);
    if (pending) return pending;
    return sendBodyText();
}

/* ------------------------------ 请求组成（最近一次发送） ------------------------------ */
/* 日志只写「请求合计 44839 token」，看不出这些 token 是哪来的。
   这里把请求按 role 拆开算一遍，DNA 单独一行，贴在日志框下面。 */
let REQ_BREAK = null;

function promptMsgText(m) {
    if (!m) return '';
    if (typeof m.content === 'string') return m.content;
    if (Array.isArray(m.content)) {
        const out = [];
        for (const p of m.content) if (p && p.type === 'text' && p.text) out.push(p.text);
        return out.join('\n');
    }
    return '';
}

/* 按 role 拆 token。必须在追加 DNA 之前调用，DNA 单独算一行。 */
/* 按 role 汇总，同时把每条消息也记下来（逐条明细要用）。
   必须在追加 DNA 之前调用，DNA 单独算。 */
function breakdownPrompt(prompt) {
    let sys = 0, sysN = 0, ass = 0, assN = 0, usr = 0, usrN = 0, oth = 0, othN = 0;
    let lastUser = 0;
    const last = prompt.length - 1;
    const msgs = [];
    prompt.forEach((m, i) => {
        if (!m) return;
        const text = promptMsgText(m);
        const t = estimateTokens(text);
        const role = String(m.role || '?');
        let kind;
        if (text.indexOf('【以下角色已登记 DNA 档案') >= 0) kind = 'DNA 档案';
        else if (/<world_info|\[World Info\]|\[世界书/i.test(text)) kind = '世界书';
        else if (role === 'system' && i === 0) kind = '角色卡 / 主提示';
        else if (role === 'system') kind = '系统提示';
        else if (role === 'assistant') kind = '历史回复';
        else if (role === 'user') kind = (i === last) ? '本层输入' : '历史输入';
        else kind = role;
        msgs.push({
            i,
            role,
            kind,
            tokens: t,
            chars: text.length,
            head: text.replace(/\s+/g, ' ').trim().slice(0, 80),
            /* 正文完整留着：导出 txt 要给全文；界面上展开时再截断显示 */
            full: text
        });
        if (role === 'system') { sys += t; sysN++; }
        else if (role === 'assistant') { ass += t; assN++; }
        else if (role === 'user') {
            usr += t; usrN++;
            if (i === last) lastUser = t;
        } else { oth += t; othN++; }
    });
    const rows = [];
    if (sysN) rows.push({ label: '系统 / 角色设定', note: sysN + ' 条 system', tokens: sys });
    if (assN) rows.push({ label: '历史对话', note: assN + ' 条 assistant', tokens: ass });
    if (usrN > 1) rows.push({ label: '历史输入', note: (usrN - 1) + ' 条 user', tokens: Math.max(0, usr - lastUser) });
    if (lastUser) rows.push({ label: '本层输入', note: '最后一条 user', tokens: lastUser });
    if (othN) rows.push({ label: '其他消息', note: othN + ' 条', tokens: oth });
    return { rows, msgs };
}

function renderReqBreak() {
    const box = document.querySelector('#dna-tab [data-dna="reqBreak"]');
    if (!box) return;
    if (!REQ_BREAK) {
        box.innerHTML = '<div class="dna-hint">还没发过请求。智绘姬跑 LLM（正文出 Tag、Tag 修改…）时，'
            + '这里会列出那次请求的 token 由什么组成。</div>';
        return;
    }
    const total = Math.max(1, REQ_BREAK.total || 1);
    const escp = (v) => esc(String(v == null ? '' : v));
    const bar = (t) => {
        const pct = Math.round((t || 0) / total * 100);
        return '<span class="dna-reqbreak-bar"><i style="width:' + Math.max(2, pct) + '%"></i></span>'
            + '<span class="dna-reqbreak-v">' + (t || 0) + ' · ' + pct + '%</span>';
    };

    /* ---- 汇总 ---- */
    const rows = (REQ_BREAK.items || []).slice();
    if (REQ_BREAK.dna) rows.push({ label: 'DNA 档案', note: REQ_BREAK.dnaCount + ' 份', tokens: REQ_BREAK.dna });
    const sum = rows.reduce((a, x) => a + (x.tokens || 0), 0);
    const diff = sum - (REQ_BREAK.total || 0);
    let html = '<div class="dna-reqbreak-head">最近一次请求（' + escp(REQ_BREAK.kind) + ' · '
        + escp(new Date(REQ_BREAK.at).toLocaleTimeString()) + '）合计 <b>' + (REQ_BREAK.total || 0) + '</b> token'
        + (Math.abs(diff) > Math.max(30, total * 0.02)
            ? ' <i>分项合计 ' + sum + '，差额是消息头等开销</i>' : '')
        + '</div>'
        + rows.map((x) => '<div class="dna-reqbreak-row">'
            + '<span class="dna-reqbreak-l">' + escp(x.label)
            + (x.note ? ' <i>' + escp(x.note) + '</i>' : '') + '</span>'
            + bar(x.tokens) + '</div>').join('');

    /* ---- DNA 逐份（默认展开） ---- */
    const dnaRows = REQ_BREAK.dnaRows || [];
    if (dnaRows.length) {
        html += '<details class="dna-reqbreak-det" open><summary>DNA 明细（' + dnaRows.length + ' 份 · '
            + (REQ_BREAK.dna || 0) + ' token）</summary>'
            + dnaRows.map((x) => '<details class="dna-reqbreak-more">'
                + '<summary style="opacity:1;font-size:.82rem"><span class="dna-reqbreak-row">'
                    + '<span class="dna-reqbreak-l">' + escp(x.name) + '</span>'
                    + bar(x.tokens)
                + '</span></summary>'
                + (x.full
                    ? '<div class="dna-reqbreak-msg-full">' + escp(x.full) + '</div>'
                    : '<div class="dna-hint">这一份没有正文缓存（重新发一次请求再看）</div>')
                + '</details>').join('')
            + '</details>';
    }

    /* ---- 逐条消息（默认收起） ---- */
    const msgs = REQ_BREAK.msgs || [];
    if (msgs.length) {
        html += '<details class="dna-reqbreak-det"><summary>消息明细（' + msgs.length + ' 条）</summary>'
            + msgs.map((x, k) => '<div class="dna-reqbreak-msg">'
                + '<div class="dna-reqbreak-msg-top"><b>#' + x.i + '</b>'
                + '<span class="dna-reqbreak-tag">' + escp(x.kind) + '</span>'
                + '<span class="dna-reqbreak-mt">' + (x.tokens || 0) + ' · '
                + Math.round((x.tokens || 0) / total * 100) + '% · ' + (x.chars || 0) + ' 字</span>'
                + '<button type="button" class="dna-mini dna-reqbreak-exp" data-reqexp="' + k
                + '" title="把这一条的完整内容导出成 txt">导出</button>'
                + '</div>'
                + '<div class="dna-reqbreak-msg-head">' + escp(x.head || '（空）') + '</div>'
                + (x.full
                    ? '<details class="dna-reqbreak-more"><summary>展开全文（' + (x.chars || String(x.full).length) + ' 字）</summary>'
                        + '<div class="dna-reqbreak-msg-full">' + escp(String(x.full))
                        + '</div></details>'
                    : '')
                + '</div>').join('')
            + '</details>';
    }
    box.innerHTML = html;
    /* 导出按钮：每次渲染重挂一次（onclick 赋值不会叠加） */
    box.onclick = (e) => {
        const b = (e.target && e.target.closest) ? e.target.closest('[data-reqexp]') : null;
        if (!b) return;
        e.preventDefault();
        e.stopPropagation();
        exportReqMsg(parseInt(b.getAttribute('data-reqexp'), 10));
    };
}

/* 把「消息明细」里某一条的完整内容导出成 txt */
function exportReqMsg(k) {
    const m = (REQ_BREAK && REQ_BREAK.msgs || [])[k];
    if (!m) { toast('这条消息已经不在缓存里了（重新发一次请求再看）', 'error'); return; }
    const body = String(m.full == null ? '' : m.full);
    if (!body) { toast('这一条是空的，没内容可导', 'error'); return; }
    const nm = ('消息' + m.i + '_' + (m.kind || m.role || 'msg')).replace(/[\\/:*?"<>|]/g, '_');
    downloadText(nm + '.txt', body);
    log('已导出消息 #' + m.i + '（' + body.length + ' 字）');
    toast('已导出消息 #' + m.i + '（' + body.length + ' 字）');
}

function onSendData(kind, data) {
    try {
        if (!S.enabled || !S.sendEnabled) return;
        if (!data || !Array.isArray(data.prompt) || !data.prompt.length) return;
        if (sendStamp.has(data.prompt)) return;
        const baseText = promptTextOf(data.prompt);
        const baseTokens = estimateTokens(baseText);
        /* 拆解要在追加 DNA 之前做，否则 DNA 会被算进「本层输入」里 */
        const parts = breakdownPrompt(data.prompt);
        /* 只按「最新正文」里出现的档案名挑（正文先过智绘姬正则）；拿不到正文才退回整条 prompt */
        const bodyText = sendBodyTextFor(data);
        let recs = pickSendRecords(bodyText || baseText), scene = '';
        try { ({rows:recs, scene} = atlasSend(recs,kind,data,bodyText)); }
        catch (e) { console.warn('[DNA] 图鉴联动失败，使用原档',e); }
        const block = [buildSendBlock(recs),scene && '【🏞️场景场记】'+scene].filter(Boolean).join('\n');
        if (!block) return;
        const dnaRows = recs.map((r) => ({
            name: r.name,
            tokens: estimateTokens('▍' + r.name + '\n' + r.content),
            /* 正文留着：界面上点角色名要能展开看这次到底发了哪些字段 */
            full: String(r.content || '')
        }));
        if (!appendToPrompt(data.prompt, block)) return;
        sendStamp.add(data.prompt);
        const tokens = estimateTokens(block);
        log('发送数据 · ' + (SEND_LABELS[kind] || kind) + '：按' +
            (bodyText ? '正文（' + bodyText.length + ' 字）' : '整条请求') +
            '匹配到 ' + recs.length + ' 份 DNA（' + recs.map((r) => r.name).join('、') + '），'
            + tokens + ' token；请求合计 ' + (baseTokens + tokens) + ' token');
        REQ_BREAK = {
            at: Date.now(),
            kind: SEND_LABELS[kind] || kind,
            total: baseTokens + tokens,
            dna: tokens,
            dnaCount: recs.length,
            items: parts.rows,
            msgs: parts.msgs,
            dnaRows
        };
        renderReqBreak();
    } catch (e) {
        console.warn('[DNA] send data failed', e);
    }
}

const hooked = {};

function installSendHooks() {
    let es = null;
    try { es = SillyTavern.getContext().eventSource; } catch (e) { return; }
    if (!es || typeof es.on !== 'function') return;
    for (const kind in SEND_EVENTS) {
        const ev = SEND_EVENTS[kind];
        if (!hooked[ev]) {
            hooked[ev] = (data) => onSendData(kind, data);
            es.on(ev, hooked[ev]);
        }
        /* 必须排在智绘姬自己的处理函数前面，否则它已经把请求发出去了 */
        if (typeof es.makeFirst === 'function') es.makeFirst(ev, hooked[ev]);
    }
    /* AI 每出一层新正文就预先过一遍智绘姬正则缓存起来，发送时才能同步拿到正则版 */
    for (const evName of ['message_received', 'generation_ended']) {
        if (hooked[evName]) continue;
        hooked[evName] = () => { refreshLastBody(); };
        es.on(evName, hooked[evName]);
    }
    refreshLastBody();
}

/* 取用于测试的原始正文：输入框有就用输入框，否则取最近 N 层 AI 回复 */async function testSourceText() {
    const ta = document.querySelector('#dna-tab [data-dna="testInput"]');
    const typed = ta ? String(ta.value || '').trim() : '';
    if (typed) return { text: typed, from: '输入框' };
    const bag = await collectChatText(clampInt(S.scanDepth, 1, 300, 3));
    return { text: bag.text, from: '最近 ' + bag.count + ' 层 AI 回复' };
}

function setTestField(key, value) {
    const el = document.querySelector('#dna-tab [data-dna="' + key + '"]');
    if (el) el.value = value;
}

function testHint(msg, isErr) {
    const el = document.querySelector('#dna-tab [data-dna="testHint"]');
    if (!el) return;
    el.textContent = msg;
    el.style.color = isErr ? '#e06c75' : '';
}

/* 只组装（不请求）：正则 → 组装真正要发出去的 messages，摊开看清楚，不发请求不花钱 */
async function onTestAssemble() {
    regexBroken = false;
    const btn = document.querySelector('#dna-tab [data-dna="testAssemble"]');
    const old = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = '组装中…'; }
    const scene = snapshotChatu8RegexUI();
    try {
        const src = await testSourceText();
        if (!src.text) { testHint('没有可测试的正文', true); return; }
        const cleaned = S.useRegex ? await regexOnly(src.text) : src.text;
        setTestField('testCleaned', cleaned);
        const origins = cardOrigins();
        const olds = pickOldRecords(cleaned, OLD_RECORD_BUDGET);
        /* 跟真发出去的那次保持完全一致：也要带上「发送数据」勾选的世界书条目
           （触发发送那些要按正文判断，所以把清洗后的正文交进去） */
        const wb = await currentSendWb(cleaned);
        const prompt = buildRecordPrompt(cleaned, { origins, olds, wb });
        setTestField('testPrompt', previewPayload(prompt));
        const msgs = normalizeMessages(prompt);
        const usePreset = presetEnabledOf() && presetEntries().length > 0;
        const from = usePreset ? ('预设「' + activePresetName() + '」') : '插件内置 batchPrompt';
        testHint('组装完成：' + msgs.length + ' 条 / ' + promptChars(prompt) + ' 字'
            + (wb ? ('，含【世界书数据】' + wb.length + ' 字') : '，没勾世界书条目')
            + '（没发请求、不花钱）');
        log('只组装：正文 ' + src.text.length + ' → ' + cleaned.length + ' 字 · ' + from
            + ' · ' + msgs.length + ' 条 / ' + promptChars(prompt) + ' 字'
            + (wb ? (' · 世界书数据 ' + wb.length + ' 字') : ' · 无世界书数据') + '（没发请求）');
        openPromptPreview('只组装 · 档案库', prompt,
            '正文来源：' + src.from + ' · ' + from + ' · ' + msgs.length + ' 条消息 / '
            + promptChars(prompt) + ' 字（不发请求、不花钱）');
    } catch (e) {
        const msg = e && e.message ? e.message : String(e);
        testHint('组装失败：' + msg, true);
        log('只组装失败：' + msg, 'error');
    } finally {
        restoreChatu8RegexUI(scene);
        if (btn) { btn.disabled = false; btn.textContent = old; }
    }
}

async function onTestRegex() {
    regexBroken = false;   // 手动测试时重新给一次机会
    const btn = document.querySelector('#dna-tab [data-dna="testRegex"]');
    const old = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = '正则处理中…'; }
    setTestField('testPrompt', '');
    setTestField('testResult', '');
    const scene = snapshotChatu8RegexUI();
    try {
        const src = await testSourceText();
        if (!src.text) { testHint('没有可测试的正文', true); return; }
        const cleaned = await regexOnly(src.text);
        setTestField('testCleaned', cleaned);
        testHint('正则处理完成：' + src.from + ' · ' + src.text.length + ' 字 → ' + cleaned.length + ' 字');
        log('正则预览：' + src.text.length + ' 字 → ' + cleaned.length + ' 字');
    } catch (e) {
        testHint('正则处理失败：' + (e && e.message ? e.message : e), true);
        log('正则预览失败：' + (e && e.message ? e.message : e), 'error');
    } finally {
        restoreChatu8RegexUI(scene);
        if (btn) { btn.disabled = false; btn.textContent = old; }
    }
}

async function onTestLLM() {
    if (scanning) { toast('上一轮还在跑，等它跑完'); return; }
    regexBroken = false;
    const btn = document.querySelector('#dna-tab [data-dna="testLLM"]');
    const old = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = '请求中…'; }
    setTestField('testResult', '正在请求……');
    const scene = snapshotChatu8RegexUI();
    try {
        const src = await testSourceText();
        if (!src.text) { testHint('没有可测试的正文', true); setTestField('testResult', ''); return; }
        const cleaned = S.useRegex ? await regexOnly(src.text) : src.text;
        setTestField('testCleaned', cleaned);
        const origins = cardOrigins();
        const olds = pickOldRecords(cleaned, OLD_RECORD_BUDGET);
        /* 测试请求也要带上「发送数据」勾选的世界书条目，否则测出来的结果跟真实记录不一致 */
        const wb = await currentSendWb(cleaned);
        const prompt = buildRecordPrompt(cleaned, { origins, olds, wb });
        setTestField('testPrompt', previewPayload(prompt));
        const api = resolveApi();
        testHint('正在用 ' + api.source + ' · ' + api.model + ' 请求…');
        liveBegin('lib', '测试请求');
        let reply;
        try {
            reply = await callSafe(prompt, buildRecordPrompt(clipText(cleaned, 400), { origins, olds, wb }),
                undefined, undefined, S.replyMaxTokens, libDeltaCb());
            liveEnd('lib', reply);
        } catch (e) {
            liveEnd('lib', '', (e && e.message) || e);
            throw e;
        }
        setTestField('testResult', reply);
        const nChars = promptChars(prompt);
        testHint('完成：正文 ' + src.text.length + ' → ' + cleaned.length + ' 字，prompt ' + nChars + ' 字，回复 ' + reply.length + ' 字');
        log('测试请求完成：' + api.model + ' · prompt ' + nChars + ' 字 → 回复 ' + reply.length + ' 字');
        logBreakthrough();
    } catch (e) {
        const msg = e && e.message ? e.message : String(e);
        setTestField('testResult', '失败：' + msg);
        testHint('测试请求失败：' + msg, true);
        log('测试请求失败：' + msg, 'error');
    } finally {
        restoreChatu8RegexUI(scene);
        if (btn) { btn.disabled = false; btn.textContent = old; }
    }
}

/* 日志里说清楚这轮带没带附加配置（tool / 末尾消息） */
function logBreakthrough() {
    const t = toolEnabled();
    const tl = tailEnabled();
    if (!t && !tl) { log('附加配置：都没开（只有预设 / 内置提示词）'); return; }
    const bits = [];
    if (t) {
        const c = chatu8ToolConfig() || {};
        bits.push('自定义 Tool（' + (c.fields || []).length + ' 个字段）');
    }
    if (tl) {
        const c = chatu8TailConfig() || {};
        bits.push('末尾 ' + (c.messages || []).length + ' 条多 Role 消息');
    }
    log('附加配置：已带上 · ' + bits.join(' + '));
}

/* ------------------------------ AI 回复窗口 ------------------------------ */
/* 记录最近一次 AI 的原始返回，供人工核对。只在内存里，刷新页面就没了。 */
const LAST_REPLY = { lib: '', gen: '', ranobe: '' };

/* scope 到实时回复框的映射：lib / gen / ranobe / batch → aiReplyLib / aiReplyGen / aiReplyRanobe / aiReplyBatch */
function replyKey(scope) {
    return (scope === 'gen' || scope === 'ranobe' || scope === 'batch') ? scope : 'lib';
}

function replyField(base, scope) {
    const k = replyKey(scope);
    return base + k.charAt(0).toUpperCase() + k.slice(1);
}

function aiReplyBox(scope) {
    const sel = '#dna-tab [data-dna="' + replyField('aiReply', scope) + '"]';
    const list = document.querySelectorAll(sel);
    if (list && list.length) return list[list.length - 1];
    return document.querySelector(sel);
}

/* 所有同名输入框都写一遍：设置弹窗重建过的话，可能同时存在多份 */
function aiReplyBoxAll(scope) {
    const sel = '#dna-tab [data-dna="' + replyField('aiReply', scope) + '"]';
    const list = document.querySelectorAll(sel);
    if (list && list.length) return Array.prototype.slice.call(list);
    const one = document.querySelector(sel);
    return one ? [one] : [];
}

/* 写内容 + 控制滚动位置。
   atTop=true 时滚回顶部：接收完要让人从第一条档案开始看，
   不能停在 JSON 的尾巴上。 */
function writeAiReply(scope, text, atTop) {
    const val = String(text == null ? '' : text);
    for (const ta of aiReplyBoxAll(scope)) {
        ta.value = val;
        if (atTop) ta.scrollTop = 0;
        else ta.scrollTop = ta.scrollHeight;
    }
}

function setAiReply(scope, text, atTop) {
    const k = replyKey(scope);
    LAST_REPLY[k] = String(text == null ? '' : text);
    writeAiReply(k, LAST_REPLY[k], atTop !== false);
}

/* 状态条：待命 / 请求中 / 接收中 / 完成 / 失败 */
/* 同人资料库和「按世界书生成」两页各放了一个实时框，所以这里取全部同名元素一起写 */
function aiReplyStateEl(scope) {
    return document.querySelectorAll('#dna-tab [data-dna="' + replyField('aiReply', scope) + 'State"]');
}
function aiReplyMetaEl(scope) {
    return document.querySelectorAll('#dna-tab [data-dna="' + replyField('aiReply', scope) + 'Meta"]');
}
function appendAiReplyMeta(scope, extra) {
    if (!extra) return;
    const list = aiReplyMetaEl(scope);
    for (let i = 0; i < list.length; i++) {
        const m = list[i];
        m.textContent = (m.textContent ? m.textContent + ' · ' : '') + extra;
    }
}
function setAiReplyState(scope, state, meta) {
    const list = aiReplyStateEl(scope);
    for (let i = 0; i < list.length; i++) {
        const b = list[i];
        b.textContent = state;
        b.classList.remove('dna-badge-live', 'dna-badge-ok', 'dna-badge-err');
        if (state === '请求中…' || state === '接收中…') b.classList.add('dna-badge-live');
        else if (state === '完成') b.classList.add('dna-badge-ok');
        else if (state === '失败') b.classList.add('dna-badge-err');
    }
    const metas = aiReplyMetaEl(scope);
    for (let i = 0; i < metas.length; i++) metas[i].textContent = meta || '';
}

/* 实时接收：一边收一边往 textarea 里写。
   每 80ms 最多刷一次 DOM，避免每个 token 都重排把页面卡死。 */
const LIVE_TICK = { lib: 0, gen: 0, ranobe: 0, timer: {} };
function pushAiReply(scope, fullText) {
    const k = replyKey(scope);
    LAST_REPLY[k] = String(fullText == null ? '' : fullText);
    const now = Date.now();
    const flush = () => {
        writeAiReply(k, LAST_REPLY[k], false);
        LIVE_TICK[k] = Date.now();
    };
    if (now - LIVE_TICK[k] > 80) { flush(); return; }
    if (!LIVE_TICK.timer[k]) {
        LIVE_TICK.timer[k] = setTimeout(() => { LIVE_TICK.timer[k] = 0; flush(); }, 80);
    }
}

/* ------------------------------ 悬浮字幕 ------------------------------ */
/* 挂在 document.body 上，position:fixed 贴在屏幕最上方。
   不受设置弹窗层级 / 裁剪影响，关掉弹窗也还在（酒馆是全屏 WebView）。 */
let dnaBannerEl = null;
let dnaBannerTimer = 0;
let dnaBannerKind = '';

function dnaBannerElEnsure() {
    if (!document.body) return null;
    try { ensurePresetEntryStyle(); } catch (e) { /* 忽略 */ }
    let el = dnaBannerEl;
    /* 元素被外部清理掉了（面板关闭时有的框架会统一清 DOM），重新造一个 */
    if (!el || !el.parentNode) {
        el = document.querySelector('.dna-banner');
        if (!el || !el.parentNode) {
            el = document.createElement('div');
            el.className = 'dna-banner';
            el.innerHTML = '<i class="fa-solid fa-dna"></i><span class="dna-banner-text"></span>' +
                '<button type="button" class="dna-banner-stop" title="终止建档：点一下马上断开这次请求">' +
                '<i class="fa-solid fa-stop"></i></button>';
        }
        dnaBannerEl = el;
    }
    /* 老的横幅元素（页面里已经存在的那个）没有这个按钮，补一个 */
    if (!el.querySelector('.dna-banner-stop')) {
        try {
            el.insertAdjacentHTML('beforeend',
                '<button type="button" class="dna-banner-stop" title="终止建档：点一下马上断开这次请求">' +
                '<i class="fa-solid fa-stop"></i></button>');
        } catch (e) { /* 忽略 */ }
    }
    /* 终止键：只在「建档中」这条横幅上露出来，点了立刻断请求，
       不用再翻回设置面板里找中止按钮。事件只绑一次。 */
    if (!el.dataset.stopBound) {
        el.dataset.stopBound = '1';
        const stopBtn = el.querySelector('.dna-banner-stop');
        if (stopBtn) {
            stopBtn.addEventListener('click', (ev) => {
                ev.preventDefault();
                ev.stopPropagation();
                const busy = !!(abortCtl && abortCtl.signal && !abortCtl.signal.aborted);
                doAbort();
                if (busy) {
                    const sp = el.querySelector('.dna-banner-text');
                    if (sp) sp.textContent = '正在终止…';
                    el.classList.remove('dna-banner-run');
                }
            });
        }
    }
    /* 始终挂在 body 最后一个子节点：这样它在 DOM 顺序上压在最上面，
       而且就算之前被挪到某个会被一起删掉的容器里，也会被拽回来。
       关掉智绘姬面板后 body 还在，字幕就还在。 */
    if (el.parentNode !== document.body) {
        try { document.body.appendChild(el); } catch (e) { /* 忽略 */ }
    }
    return el;
}

/* kind: run（建档中）/ ok（成功）/ err（失败） */
function dnaBanner(text, kind, holdMs) {
    const el = dnaBannerElEnsure();
    if (!el) return;
    dnaBannerKind = kind || 'run';
    const span = el.querySelector('.dna-banner-text');
    if (span) span.textContent = String(text || '');
    el.className = 'dna-banner dna-banner-' + dnaBannerKind + ' dna-banner-show';
    if (dnaBannerTimer) { clearTimeout(dnaBannerTimer); dnaBannerTimer = 0; }
    if (holdMs) {
        dnaBannerTimer = setTimeout(() => {
            dnaBannerTimer = 0;
            if (dnaBannerEl) dnaBannerEl.classList.remove('dna-banner-show');
            dnaBannerKind = '';
        }, holdMs);
    }
}

function dnaBannerHide() {
    if (dnaBannerTimer) { clearTimeout(dnaBannerTimer); dnaBannerTimer = 0; }
    if (dnaBannerEl) dnaBannerEl.classList.remove('dna-banner-show');
    dnaBannerKind = '';
}

/* 一次请求的实时状态机：开始时起表，流式回调推进，结束时收尾 */
const LIVE_RUN = { lib: null, gen: null, ranobe: null };
/* 档案库的流式开关：关掉就不传 onDelta（走非流式，等整段回来再显示）。
   只作用在档案库这两处调用上，手动生成 / 同人库照旧流式。 */
function libStreamOn() {
    return S.libStream !== false;
}

function libDeltaCb() {
    return libStreamOn() ? (full) => liveDelta('lib', full) : null;
}

/* Tool Call 模式占位提示：三个页签（档案库 / 手动生成 / 同人库）各自的「AI 回复（实时）」框。
   只有本次请求真的挂了 tools 才写，普通请求一个字都不多出来。
   注意 scope 不能判假：自动记录那一页传进来的是 undefined，replyKey 会归一成 lib。 */
const TOOL_WAIT_TEXT = '正在处理 DNA档案 请求 [Tool Call 模式]，请稍候...';
function markToolWait(scope) {
    try {
        setAiReply(scope, TOOL_WAIT_TEXT);
        setAiReplyState(scope, '发送中…', 'Tool Call 模式：等模型把整段参数生成完');
    } catch (e) { /* 面板还没建好就不提示，不影响请求本身 */ }
}

function liveBegin(scope, what) {
    const k = replyKey(scope);
    LIVE_RUN[k] = { t0: Date.now(), what: what || '', chars: 0 };
    setAiReply(scope, '');
    setAiReplyState(scope, '请求中…', (what ? what + ' · ' : '') + '等待 AI 响应…');
}
function liveDelta(scope, full) {
    const k = replyKey(scope);
    const r = LIVE_RUN[k];
    if (!r) return;
    r.chars = String(full || '').length;
    pushAiReply(scope, full);
    const sec = ((Date.now() - r.t0) / 1000).toFixed(1);
    setAiReplyState(scope, '接收中…', (r.what ? r.what + ' · ' : '') + r.chars + ' 字 · ' + sec + 's');
}
function liveEnd(scope, text, err) {
    const k = replyKey(scope);
    const r = LIVE_RUN[k];
    const sec = r ? ((Date.now() - r.t0) / 1000).toFixed(1) : '?';
    const what = r ? (r.what ? r.what + ' · ' : '') : '';
    LIVE_RUN[k] = null;
    if (LIVE_TICK.timer[k]) { clearTimeout(LIVE_TICK.timer[k]); LIVE_TICK.timer[k] = 0; }
    if (err) {
        /* 失败也别把已经收到的内容清掉：中途断了还能看到 AI 写了什么 */
        if (LAST_REPLY[k]) writeAiReply(k, LAST_REPLY[k], true);
        setAiReplyState(scope, '失败', what + String(err).slice(0, 80)
            + (LAST_REPLY[k] ? ' · 已收到 ' + LAST_REPLY[k].length + ' 字' : ''));
        return;
    }
    /* 接收完滚回顶部：从第一条档案开始看，而不是停在 JSON 尾巴 */
    setAiReply(scope, text, true);
    setAiReplyState(scope, '完成', what + String(text || '').length + ' 字 · 用时 ' + sec + 's');
}

function clearAiReply(scope) {
    const k = replyKey(scope);
    LIVE_RUN[k] = null;
    if (LIVE_TICK.timer[k]) { clearTimeout(LIVE_TICK.timer[k]); LIVE_TICK.timer[k] = 0; }
    setAiReply(scope, '');
    setAiReplyState(scope, '待命', '');
}

async function copyAiReply(scope) {
    const txt = LAST_REPLY[replyKey(scope)];
    if (!txt) { toast('还没有内容'); return; }
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(txt);
        } else {
            const ta = aiReplyBox(scope);
            if (ta) { ta.removeAttribute('readonly'); ta.select(); document.execCommand('copy'); ta.setAttribute('readonly', 'readonly'); }
        }
        toast('已复制 ' + txt.length + ' 字');
    } catch (e) {
        toast('复制失败，手动选中吧', 'error');
    }
}

/* ------------------------------ 扫描主流程 ------------------------------ */
function setBusy(busy, label) {
    scanning = busy;
    const btn = document.querySelector('#dna-tab [data-dna="scanNow"]');
    if (btn) btn.disabled = busy;
    /* 按钮里有图标，只能换文字节点，不能整个 textContent 覆盖 */
    const lb = document.querySelector('#dna-tab [data-dna="scanLabel"]');
    if (lb) lb.textContent = busy ? (label || '记录中…') : '立即记录';
    const dot = document.querySelector('#dna-tab [data-dna="status"]');
    if (dot) dot.textContent = busy ? '运行中' : '空闲';
    const d = document.querySelector('#dna-tab .dna-dot');
    if (d) {
        d.classList.toggle('dna-dot-busy', !!busy);
        d.classList.toggle('dna-dot-on', !busy && !!S.enabled);
    }
    if (!busy) syncAbortBtns();
}

async function runScan(opts) {
    opts = opts || {};
    if (scanning) { log('上一轮还在跑，跳过本次'); return; }
    if (!S.enabled) { log('插件已停用，跳过'); return; }

    const depth = clampInt(opts.depth || S.scanDepth, 1, 300, 3);
    /* floor：只记录指定的那一层（连点正文 → 「档案生成」用），不传就还是扫最近 N 层 */
    const onlyFloor = Number.isInteger(opts.floor) ? opts.floor : null;
    let scanSucceeded = false;
    setBusy(true);
    dnaBanner('DNA建档中', 'run');

    try {
        const bag = await collectChatText(depth, onlyFloor);
        if (!bag.count) {
            log(onlyFloor != null
                ? ('第 ' + onlyFloor + ' 层没有可用的 AI 正文（这一层可能是玩家输入或空的），换个楼层再试')
                : ('最近 ' + depth + ' 层里没有 AI 输出的正文可扫'));
            return;
        }
        if (onlyFloor != null) log('只记录第 ' + bag.from + ' 层（' + bag.text.length + ' 字）');
        else log('扫描第 ' + bag.from + '-' + bag.to + ' 层，取到 ' + bag.count + ' 层 AI 回复 / ' + bag.text.length + ' 字');
        if (bag.skipped) log('跳过 ' + bag.skipped + ' 层玩家输入（只收 AI 楼层）');
        if (S.useRegex) {
            log('已过智绘姬正则「' + (regexProfileName() || '未选') + '」：' + bag.before + ' 字 → ' + bag.after + ' 字');
        } else {
            log('正则处理已关闭，直接发原文');
        }
        log('档案库：' + cardLabel());

        const origins = cardOrigins();
        if (origins.length) log('带上角色卡设定作为人物底子（' + origins[0].content.length + ' 字）');

        /* 关掉「AI自动更新档案库」时不用带旧档案——反正也不会更新，白发几万字 */
        const olds = S.updateExisting ? pickOldRecords(bag.text, OLD_RECORD_BUDGET) : [];
        if (olds.length) {
            const full = olds.filter((o) => !o.dropped && !o.name.includes('其它形态'));
            const dropOne = olds.find((o) => o.dropped);
            log('已记录过 ' + full.length + ' 个出场角色，会一起提交做增量更新'
                + (dropOne ? ('；另有 ' + dropOne.dropped.length + ' 个档案太长没装下（已要求 AI 不要编造）') : ''));
        } else if (!S.updateExisting) {
            log('「AI自动更新档案库」是关的，这次不带旧档案');
        }

        /* 「发送数据」页签勾选的世界书条目：作为【世界书数据】接在【剧情正文】后面。
           自动记录可能在用户没打开过这一页时触发（缓存是空的），currentSendWb 会按需读一次，
           否则勾选的内容会被静默丢掉。 */
        const wbOn = S.sendWbOn !== false;
        const wb = await currentSendWb(bag.text);
        const wbCount = sendEntriesNow().length;
        const wbFiltered = sendFilterNow().length;
        if (!wbOn) log('「发送数据」总开关已关闭，这次不带世界书数据');
        else if (wb) log('带上「发送数据」条目 ' + wbCount + ' 条 / ' + wb.length + ' 字'
            + (wbFiltered ? ('（其中 ' + wbFiltered + ' 条是触发发送，按正文命中决定）') : ''));
        else if (wbCount) log('「发送数据」勾了条目，但这次没读到内容（世界书可能被删了或改了名，也可能是触发发送一条都没命中正文）', 'error');

        const usePreset = S.presetEnabled && presetEntries().length > 0;
        log('提示词：' + (usePreset ? '上下文预设「' + activePresetName() + '」' : '插件内置 batchPrompt'));
        log('提交 AI（本轮只调用一次）……');
        const api = resolveApi();
        log('使用 ' + api.source + ' · ' + api.model);
        logBreakthrough();
        const prompt = buildRecordPrompt(bag.text, { origins, olds, wb });
        log('提示词共 ' + promptChars(prompt) + ' 字 / 约 ' + estimateTokens(promptTextOf(prompt)) + ' token / '
            + normalizeMessages(prompt).length + ' 条');
        /* 重试由「自动重试次数」统一管：第 1 次用精简正文，第 2 次换成内置提示词 */
        liveBegin('lib', '自动记录');
        let raw;
        try {
            raw = await callSafe(
                prompt,
                buildRecordPrompt(clipText(bag.text, 400), { origins, olds, wb }),
                undefined,
                usePreset ? batchPrompt(bag.text, { origins, olds, wb }, !!archiveTransports.get(prompt)?.framed) : undefined,
                S.replyMaxTokens,
                libDeltaCb()
            );
            liveEnd('lib', raw);
        } catch (e) {
            liveEnd('lib', '', (e && e.message) || e);
            throw e;
        }
        const list = parseProfileList(raw, prompt);
        if (lastProfileTruncated) {
            /* 截断：整份不收录，同时要在屏幕上方给一条醒目的横幅，
               否则日志里的警告很容易被忽略，看起来就像"什么都没发生"。 */
            appendAiReplyMeta('lib', '被截断，本轮不收录');
            dnaBanner('建档失败，此次记录被截断', 'err', 4200);
            return;
        }
        if (!list) {
            appendAiReplyMeta('lib', '解析失败，看原文');
            log('AI 返回无法解析：' + String(raw || '').slice(0, 300), 'error');
            log('原始返回已留在「AI 回复（实时）」窗口里', 'error');
            /* 有结束标签但内容解析不出来：单独弹一条横幅，跟「截断」区分开，
               否则屏幕上什么都不弹，看着就像请求失败了。 */
            dnaBanner('建档失败，无法解析，可能是缺少解析需要的格式', 'err', 4600);
            return;
        }
        appendAiReplyMeta('lib', list.length + ' 份档案');
        log('AI 返回 ' + list.length + ' 份档案');

        let created = 0, updated = 0, skipped = 0, locked = 0, failed = 0;
        const done = Object.create(null);
        const floorTag = (onlyFloor != null) ? String(bag.from) : (bag.from + '-' + bag.to);
        for (const item of list) {
            const prof = normalizeProfile(item, item && item['姓名']);
            if (!prof || !String(prof['姓名'] || '').trim()) { failed++; continue; }
            const nm = String(prof['姓名']).trim();
            if (done[nm]) continue;
            done[nm] = 1;
            try {
                const res = saveProfile(prof, floorTag);
                if (res.split) log('「' + nm + '」一条里写了多种形态，自动拆成 ' + res.results.length + ' 条档案');
                for (const one of res.results) {
                    if (one.r === 'created') { created++; log('新建「' + one.name + '」'); }
                    else if (one.r === 'updated') { updated++; log('更新「' + one.name + '」'); }
                    else if (one.r === 'locked') { locked++; log('「' + one.name + '」已锁定，AI 不改它'); }
                    else { skipped++; log('「' + one.name + '」已存在，按设置跳过'); }
                }
            } catch (e) {
                failed++;
                log('「' + nm + '」保存失败：' + (e && e.message ? e.message : e), 'error');
            }
        }
        if (created || updated) saveSettings(true);
        scanSucceeded = true;

        /* 形态自动切换：正文里点名了哪个形态，就把 [当前] 移过去 */
        try {
            const sw = autoSwitchForms(bag.text);
            if (sw.length) {
                saveSettings(true);
                log('形态自动切换：' + sw.map((x) => x.base + ' → ' + x.form + '（[当前] 已移过去）').join('；'));
                if (selected && !currentEntries()[selected]) selected = null;
            }
        } catch (e) { /* 切换失败不影响本轮记录 */ }
        /* 形态统计：让用户知道哪些角色有多形态档案，便于核对 [当前] 标记 */
        const fg = formGroups();
        const multi = [...fg.entries()].filter(([, list]) => list.some((x) => x.info.form));
        if (multi.length) {
            log('多形态角色 ' + multi.length + ' 个：' + multi.map(([b, list]) =>
                b + '（' + list.map((x) => (x.info.form || '本体') + (x.info.isCurrent ? '·当前' : '')).join(' / ') + '）'
            ).join('；'));
        }
        log('本轮结束：新建 ' + created + '，更新 ' + updated + '，跳过 ' + skipped
            + (locked ? ('，锁定跳过 ' + locked) : '') + '，失败 ' + failed);
        if ((created || updated) && S.notify) {
            toast('DNA 已记录：新建 ' + created + '，更新 ' + updated + (locked ? ('，锁定跳过 ' + locked) : ''));
        }
        renderList();
        dnaBanner('建档成功', 'ok', 2600);
    } catch (e) {
        const msg = e && e.message ? e.message : String(e);
        if (/已手动中断/.test(msg)) {
            log('本轮已手动中断，没写任何档案');
            if (!opts.auto) toast('已中断这一轮');
            dnaBanner('已中断', 'err', 2400);
        } else {
            log('扫描中断：' + msg, 'error');
            if (!opts.auto) toast('扫描失败：' + msg, 'error');
            dnaBanner('建档失败', 'err', 3600);
        }
    } finally {
        setBusy(false);
        syncAbortBtns();
        /* 这一轮跑完了，让楼层倒计时马上重新看一眼（到点了但刚才跑不完的那次会在这里补上） */
        setTimeout(cdTick, 400);
        /* 早退（没正文 / 上一轮还在跑）时没走成功也没走失败，把字幕收掉 */
        if (dnaBannerKind === 'run') dnaBannerHide();
    }
}

/* ------------------------------ 面板 UI ------------------------------ */
/* ------------------------------ 同人资料库 / 按世界书：界面与操作 ------------------------------ */
/* 两页共用一套逻辑，tag 只是外壳：'ranobe' = 内置同人库，'wblib' = 当前角色卡世界书。
   内置本体是静态文件（只进内存），用户改动（改名/新增/删除/勾选/额外要求）才进 settings。 */
const LIB_LABEL = { ranobe: '同人库', ranobewb: '世界书生成' };
const LIB_CACHE = { ranobe: [], wb: [] };   // 合并后的完整列表（渲染与生成共用）
const LIB_RENDER_MAX = 60;                  // 一次最多渲染多少行（1000+ 条全渲染手机会卡）

function libScopeOf(tag) {
    return (tag === 'wblib' || tag === 'ranobewb') ? 'wb' : 'ranobe';
}

function libEl(tag, base) {
    return document.querySelector('#dna-tab [data-dna="' + tag + base + '"]');
}

function libSetText(tag, base, text) {
    const el = libEl(tag, base);
    if (el) el.textContent = text;
}

function libSetVal(tag, base, v) {
    const el = libEl(tag, base);
    if (el) el.value = v;
}

function libGetVal(tag, base) {
    const el = libEl(tag, base);
    return el ? String(el.value == null ? '' : el.value) : '';
}

/* 搜索：名字 / 全名 / 作品 / 标签 / 生图前缀 / 别名 里任意一处命中即算。
   scope 必须由调用方传进来：这里拿不到 tag，以前写了 libScopeOf(tag) 直接抛
   ReferenceError，被 renderLib 外面的 .catch 吞掉 —— 表现就是「搜索框打字没反应」。 */
function libHit(e, q, scope) {
    if (!q) return true;
    /* 分类的显示名也算进去：搜「闪乱」能搜到这个分类下的所有条目 */
    const bag = [e.n, e.c, e.w, ipLabel(e.w, scope === 'wb' ? 'wb' : 'ranobe'), e.t, e.p, e.d, (e.a || []).join(' '), String(e.x || '').slice(0, 160)];
    return bag.some((v) => String(v == null ? '' : v).toLowerCase().indexOf(q) >= 0);
}

/* 列表翻页条：上一页 / 页码窗口 / 下一页。点一下由列表上的事件委托接住 */
function libPagerHtml(page, pages, total, attr) {
    const A = attr || 'data-libpage';
    const mk = (p, label, on, dis) => '<button type="button" class="dna-page-btn'
        + (on ? ' is-on' : '') + '" ' + A + '="' + p + '"' + (dis ? ' disabled' : '') + '>' + label + '</button>';
    const parts = [mk(page - 1, '‹', false, page <= 1)];
    let from = Math.max(1, page - 2), to = Math.min(pages, from + 4);
    from = Math.max(1, Math.min(from, to - 4));
    if (from > 1) parts.push(mk(1, '1', page === 1, false), '<span class="dna-page-gap">…</span>');
    for (let p = from; p <= to; p++) parts.push(mk(p, String(p), p === page, false));
    if (to < pages) parts.push('<span class="dna-page-gap">…</span>', mk(pages, String(pages), page === pages, false));
    parts.push(mk(page + 1, '›', false, page >= pages));
    return '<div class="dna-pager">' + parts.join('')
        + '<span class="dna-page-info">第 ' + page + ' / ' + pages + ' 页 · 共 ' + total + ' 条</span></div>';
}

/* 每次渲染发一个号：期间又被触发的话，先算完的那次结果直接丢掉（免得旧结果盖新结果） */
const LIB_RENDER_SEQ = { ranobe: 0, wb: 0 };

/* 服装详情弹窗：资料库里这套服装的完整记录 */
function libOutfitDetail(outfit) {
    if (!outfit) return;
    const rows = [
        ['服装名', outfit.n],
        ['关联', (outfit.a || []).join('、')],
        ['作品', outfit.wt || outfit.w || ''],
        ['作品 tag', outfit.w || ''],
        ['分类', outfit.cat],
        ['服装 tag', outfit.tag],
        ['细节 tag', outfit.detail],
        ['分类 id', (outfit.ids || []).join('、')]
    ].filter((r) => String(r[1] == null ? '' : r[1]).trim());
    const body = '<div class="dna-kv">' + rows.map((r) =>
        '<div><b>' + esc(r[0]) + '</b>：' + esc(String(r[1])) + '</div>').join('') + '</div>'
        + (outfit.d ? ('<div class="st-chatu8-field-col"><label>原始记录</label>'
            + '<textarea class="st-chatu8-textarea dna-mono" rows="8" readonly>' + esc(outfit.d) + '</textarea></div>') : '')
        + '<div class="st-chatu8-edit-buttons dna-modal-foot">'
        + '<button type="button" class="st-chatu8-edit-button cancel" data-modal-cancel>关闭</button></div>';
    dnaModalOpen('服装：' + (outfit.n || ''), body);
    const mask = dnaModalMask;
    const close = mask ? mask.querySelector('[data-modal-cancel]') : null;
    if (close) close.addEventListener('click', () => dnaModalClose());
}

/* 资料库有没有发新版本：进同人库时静默问一次 manifest（10 分钟最多一次），
   远端版本和本地不一样就在顶上提一条，让用户自己决定什么时候更新。
   这里绝不去自动下 17 MB —— 用户可能正在打游戏 / 聊天。 */
let RANOBE_VER_CHECK = { at: 0, remote: '', busy: false };

async function checkRanobeRemoteVer(force) {
    const now = Date.now();
    if (!force && RANOBE_VER_CHECK.at && (now - RANOBE_VER_CHECK.at) < 600000) {
        renderRanobeVerTip();
        return RANOBE_VER_CHECK.remote;
    }
    if (RANOBE_VER_CHECK.busy) return RANOBE_VER_CHECK.remote;
    RANOBE_VER_CHECK.busy = true;
    try {
        const r = await fetch(RANOBE_MANIFEST_URL + '?t=' + now, { cache: 'no-store' });
        if (r && r.ok) {
            const mf = await r.json();
            RANOBE_VER_CHECK.remote = String((mf && mf.version) || '');
            RANOBE_VER_CHECK.at = now;
        }
    } catch (e) { /* 断网 / 被墙都不算错，静默跳过 */ }
    RANOBE_VER_CHECK.busy = false;
    try { renderRanobeVerTip(); } catch (e) { /* 忽略 */ }
    return RANOBE_VER_CHECK.remote;
}

function renderRanobeVerTip() {
    const box = document.querySelector('#dna-tab [data-dna="ranobeVerTip"]');
    if (!box) return;
    const remote = String(RANOBE_VER_CHECK.remote || '');
    const local = String(RANOBE_META_VER || '');
    if (!remote || !local || remote === local) {
        if (box.style.display !== 'none') { box.style.display = 'none'; box.innerHTML = ''; }
        return;
    }
    box.innerHTML = '<span class="dna-vertip-txt"><i class="fa-solid fa-arrow-up-from-bracket"></i>'
        + ' 同人资料库有新版本：' + esc(local) + ' → ' + esc(remote) + '</span>'
        + '<button type="button" class="dna-vertip-btn" data-vertip-go="1">立即更新</button>';
    box.style.display = '';
}

function atlasState(st = {}) {
    const view = ['works', 'series', 'outfits', 'characters'].includes(st.view) ? st.view : 'works';
    const state = { view, q: st.view === view ? String(st.q || '') : '', page: st.view === view ? Math.max(1, parseInt(st.page, 10) || 1) : 1 };
    for (const key of ['category', 'sub', 'series', 'work', 'origin']) state[key] = st.view === view ? String(st[key] || '') : '';
    return state;
}
const atlasTrail = [];
let atlasRows = [], atlasCategoryPage = 1;
function atlasReset(st, view = 'works') {
    Object.assign(st, atlasState({ view }));
    atlasCategoryPage = 1;
    atlasTrail.length = 0;
}
function atlasResult(st, characters) {
    return atlasBrowse({ works: st.wiped ? [] : RANOBE_WORK_LIST, outfits: st.wiped ? [] : RANOBE_OUTFITS, characters,
        workTaxonomy: RANOBE_WORK_TAXONOMY, outfitTaxonomy: { cats: RANOBE_OUTFIT_TAXONOMY } }, atlasState(st));
}
function atlasNavigate(tag, action, value) {
    const st = libState('ranobe');
    if (action === 'row') {
        const item = atlasRows[Number(value)];
        if (!item) return;
        if (st.view === 'outfits') { libOutfitDetail(item); return; }
        if (st.view === 'series' && !st.series) { action = 'series'; value = item.id; }
        else { action = 'work'; value = item.tag; }
    }
    if (action === 'view') atlasReset(st, value);
    else if (action === 'back') {
        const previous = atlasTrail.pop();
        if (previous) Object.assign(st, previous);
        else if (st.work && st.series) Object.assign(st, atlasState({ view: 'series', series: st.series }));
        else atlasReset(st, st.series ? 'series' : 'works');
    } else if (action === 'series' || action === 'work') {
        atlasTrail.push(atlasState(st));
        if (action === 'series') Object.assign(st, { series: value, page: 1 });
        else Object.assign(st, atlasState({ view: 'characters', work: value, series: st.series }));
    } else if (action === 'categoryPage') atlasCategoryPage = Number(value);
    else if (['category', 'sub', 'origin'].includes(action)) {
        st[action] = value; st.page = 1;
        if (action !== 'sub') st.sub = '';
        if (action === 'origin') st.category = '';
    } else return;
    if (action !== 'categoryPage') atlasCategoryPage = 1;
    saveSettings(true);
    renderLib(tag).catch(() => { /* 忽略 */ });
}
function renderAtlasNav(tag, st, result) {
    const box = libEl(tag, 'Atlas');
    if (!box) return;
    const btn = (a, v, text, active = false) => '<button type="button" data-atlas-action="' + a + '" data-value="' + esc(v) + '" aria-pressed="' + active + '">' + esc(text) + '</button>';
    const views = { works: '独立作品', series: '系列合集', outfits: '服装', characters: '角色' };
    let html = '<nav aria-label="浏览同人库">' + Object.entries(views).map(([id, name]) => btn('view', id, name, id === st.view)).join('') + '</nav>';
    if (st.work || st.series) html += '<div>' + btn('back', '', '‹ 返回') + ' ' + esc(st.work ? ipLabel(st.work) : st.series) + '</div>';
    if (st.view === 'outfits') html += '<div>' + [['', '全部来源'], ['generic', '通用'], ['work', '作品专属']].map(([id, name]) => btn('origin', id, name, st.origin === id)).join('') + '</div>';
    const facet = (action, label, items, selected) => {
        if (!items.length && !selected) return '';
        const byPage = action !== 'sub', pages = byPage ? Math.max(1, Math.ceil(items.length / LIB_RENDER_MAX)) : 1;
        if (byPage) atlasCategoryPage = Math.min(pages, Math.max(1, atlasCategoryPage));
        const visible = byPage ? items.slice((atlasCategoryPage - 1) * LIB_RENDER_MAX, atlasCategoryPage * LIB_RENDER_MAX) : items;
        const current = items.find(x => x.id === selected);
        const option = x => '<option value="' + esc(x.id) + '"' + (selected === x.id ? ' selected' : '') + '>' + esc(x.label + '（' + x.count + '）') + '</option>';
        return '<label>' + label + '<select class="st-chatu8-select" data-atlas-select="' + action + '"><option value="">全部</option>'
            + (selected && !visible.some(x => x.id === selected) ? option(current || { id: selected, label: selected, count: 0 }) : '')
            + visible.map(option).join('') + '</select></label>' + (pages > 1 ? '<div>' + (atlasCategoryPage > 1 ? btn('categoryPage', String(atlasCategoryPage - 1), '上一组') : '') + ' ' + atlasCategoryPage + ' / ' + pages + ' ' + (atlasCategoryPage < pages ? btn('categoryPage', String(atlasCategoryPage + 1), '下一组') : '') + '</div>' : '');
    };
    const pickWork = st.view === 'characters' && !st.work;
    html += facet(pickWork ? 'work' : 'category', pickWork ? '按作品浏览' : '分类', result.categories, st.category) + facet('sub', '细分', result.subs, st.sub);
    box.innerHTML = html;
}
async function renderLib(tag) {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const scope = libScopeOf(tag);
    const seq = (LIB_RENDER_SEQ[scope] = (LIB_RENDER_SEQ[scope] || 0) + 1);
    fillBuiltinSrcSelect(tag).catch(() => { /* 忽略 */ });
    const st = libState(scope);
    const listBox = libEl(tag, 'List');
    const pagerBox = libEl(tag, 'Pager');   /* 翻页条放在滚动列表外面，不用滚到底才看得到 */
    if (listBox && !LIB_CACHE[scope].length) listBox.innerHTML = '<div class="dna-empty">读取中…</div>';
    const all = await libAll(scope);
    if (seq !== LIB_RENDER_SEQ[scope]) return;   /* 期间又触发过一次渲染，这次作废 */
    LIB_CACHE[scope] = all;
    const q = String(st.q || '').trim().toLowerCase();
    const sel = new Set(st.sel || []);
    const atlas = scope === 'ranobe' ? atlasResult(st, all) : null;
    const hit = atlas ? atlas.rows : (q ? all.filter(e => libHit(e, q, scope)) : all);
    const directory = atlas && st.view !== 'characters';
    if (atlas) {
        checkRanobeRemoteVer().catch(() => {});
        renderAtlasNav(tag, st, atlas);
        const selectAll = libEl(tag, 'SelAll');
        if (selectAll) selectAll.disabled = !!directory || !atlas.total;
    }
    libSetText(tag, 'Count', atlas ? String(atlas.total) : (q ? hit.length + ' / ' + all.length : String(hit.length)));
    const picked = all.filter((e) => sel.has(e.k)).length;
    const mine = (st.added || []).length;
    libSetText(tag, 'Meta', '共 ' + all.length + ' 条 · 已勾选 ' + picked + (mine ? (' · 自己新增 ' + mine) : ''));
    if (scope === 'wb') {
        libSetText(tag, 'Source', '数据源：' + (WB_LIB_BOOK || '还没读到世界书'));
    }
    /* 世界书那两块共用同一份搜索词，渲染时把输入框同步过来 */
    const qEl = libEl(tag, 'Search');
    if (qEl && document.activeElement !== qEl) qEl.value = String(st.q || '');
    if (!listBox) return;
    if (!hit.length) {
        listBox.innerHTML = '<div class="dna-empty">'
            + ((scope === 'ranobe' && !RANOBE_BUILTIN)
                ? '内置库还没载入：点「库操作 → 重载内置库」，会从远程资料库按清单下载（能看到下载进度，第一次要等一会儿）。'
                : (st.wiped && !q
                    ? ('整个库已经被清空了：点「库操作 → ' + (scope === 'wb' ? '恢复内置' : '重载内置库') + '」可以全部找回来。')
                    : (q ? '没有匹配的条目。'
                        : '这里还没有条目。')))
            + '</div>';
        if (pagerBox) pagerBox.innerHTML = '';
        return;
    }
    /* 勾上的排最上面（同人资料库条目、世界书生成条目共用这一段） */
    const sorted = directory ? hit : onFirst(hit, (e) => sel.has(e.k));
    const pages = Math.max(1, Math.ceil(sorted.length / LIB_RENDER_MAX));
    const page = st.page = Math.min(pages, Math.max(1, parseInt(st.page, 10) || 1));
    const shown = sorted.slice((page - 1) * LIB_RENDER_MAX, page * LIB_RENDER_MAX);
    if (atlas) atlasRows = shown;
    listBox.innerHTML = shown.map((e, ord) => {
        if (directory) {
            const name = e.label || e.name || e.n || e.tag || e.id;
            const meta = e.count != null ? e.count + ' 部作品' : [e.cat, e.region || e.wt, e.year].filter(Boolean).join(' · ');
            return '<button type="button" class="dna-atlas-row" data-atlas-action="row" data-value="' + ord + '"><strong>' + esc(name) + '</strong><small>' + esc(meta) + '</small><span aria-hidden="true">›</span></button>';
        }
        const on = sel.has(e.k);
        const alias = (e.a || []).slice(0, 4).join('、');
        const tagline = [ipLabel(e.w), e.t].filter(Boolean).join(' · ');
        /* v4.6.0 的 variantNotes：这个角色有哪些形态 / 变体，正文里一句话说明 */
        const vnote = String((RANOBE_VARIANT_NOTES && RANOBE_VARIANT_NOTES[e.t]) || '').trim();
        const vshort = vnote ? (vnote.length > 40 ? (vnote.slice(0, 40) + '…') : vnote) : '';
        return dnaEntryRowHtml({
            on,
            boxClass: 'dna-lib-row',
            badge: tag === 'ranobewb' ? '世界书' : '同人',
            badgeColor: tag === 'ranobewb' ? '#06b6d4' : '#f97316',
            cbAttr: 'data-libsel="' + esc(e.k) + '"',
            boxAttr: 'data-librow="' + esc(e.k) + '" data-ord="' + ord + '"',
            toggleTitle: '选中这条一起发给 AI',
            title: (e.n || '') + (alias ? ' · ' + alias : ''),
            nameHtml: esc(e.n || '（没名字）'),
            meta: '',
            nameClass: 'dna-lib-name',
            pvClass: 'dna-lib-meta',
            pvTitle: [tagline, vnote].filter(Boolean).join('\n'),
            previewHtml: esc([alias, tagline].filter(Boolean).join(' · ') || '（这条没有别名和作品信息）')
                + (vshort ? (' <span style="opacity:.62">｜形态：' + esc(vshort) + '</span>') : ''),
            buttons: (vnote ? '<button class="dna-mini" data-vnote="' + esc(e.t) + '" title="查看完整形态说明">形态</button>' : '')
                + '<button class="dna-mini" data-libedit="' + esc(e.k) + '">编辑</button>'
                + '<button class="dna-mini dna-mini-del" data-libdel="' + esc(e.k) + '" title="删掉这一条">删</button>'
        });
    }).join('');
    /* 翻页条写到列表外面的常驻容器里：列表是滚动区，写进去要滚到底才看得见 */
    if (pagerBox) pagerBox.innerHTML = pages > 1 ? libPagerHtml(page, pages, sorted.length) : '';
}

function libPicked(tag) {
    const scope = libScopeOf(tag);
    const sel = new Set(libState(scope).sel || []);
    return (LIB_CACHE[scope] || []).filter((e) => sel.has(e.k));
}

function libSaveSel(tag, keys) {
    const st = libState(libScopeOf(tag));
    st.sel = keys.filter((k) => typeof k === 'string' && k);
    saveSettings(true);
    renderLib(tag);
}

function downloadJson(filename, obj) {
    const blob = new Blob([JSON.stringify(obj)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}

/* 单独导出一个角色的档案：文件名带角色名，文件里套一层 entries，
   以后要做「单条导入」时照这个结构读就行 */
function exportOneRecord(name, rec) {
    if (!name || !rec) return false;
    const d = {};
    for (const k of Object.keys(rec)) {
        if (k === '_hist') continue;
        d[k] = rec[k];
    }
    const payload = {
        dna_single_export: 1,
        exported: new Date().toISOString(),
        card: cardLabel(),
        global: !!rec._global,
        name,
        entries: {}
    };
    payload.entries[name] = d;
    downloadJson('dna-' + String(name).replace(/[\\/:*?"<>|]/g, '_') + '.json', payload);
    log('已导出角色档案「' + name + '」');
    toast('已导出「' + name + '」的档案文件');
    return true;
}

/* 下载一份纯文本（导出某条消息用） */
function downloadText(filename, text) {
    const blob = new Blob([String(text == null ? '' : text)], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}

/* 列表上直接删掉一条（和编辑弹窗里的「删除这条」同一套规则） */
function libDeleteEntry(tag, k) {
    const scope = libScopeOf(tag);
    const st = libState(scope);
    const all = LIB_CACHE[scope] || [];
    const e = all.find((x) => String(x.k) === String(k));
    if (!e) return;
    if (!confirm('删除条目「' + (e.n || k) + '」？\n\n内置条目删掉后可以点「重载内置库」找回来。')) return;
    const isCustom = String(k).indexOf('u:') === 0;
    if (isCustom) st.added = (st.added || []).filter((x) => String(x.k) !== String(k));
    else {
        delete st.edits[k];
        st.deleted = (st.deleted || []).concat([String(k)]);
    }
    st.sel = (st.sel || []).filter((x) => String(x) !== String(k));
    saveSettings(true);
    log(LIB_LABEL[tag] + '：已删除条目「' + (e.n || k) + '」');
    toast('已删除「' + (e.n || k) + '」');
    renderLib(tag).catch(() => { /* 忽略 */ });
}

/* ------------------------------ 自定义内置库（IndexedDB） ------------------------------ */
/* 「导入内置库」导入的是几十 MB 的 JSON，settings（localStorage）根本存不下，
   所以放 IndexedDB：一个库、一个 store、一个键，存一份整库对象。 */
const BUILTIN_DB_NAME = 'st-chatu8-dna-builtin';
const BUILTIN_DB_STORE = 'kv';
const BUILTIN_DB_KEY = 'ranobe';
let BUILTIN_DB_PROMISE = null;

function builtinStoreOpen() {
    if (BUILTIN_DB_PROMISE) return BUILTIN_DB_PROMISE;
    BUILTIN_DB_PROMISE = new Promise((res, rej) => {
        try {
            const req = indexedDB.open(BUILTIN_DB_NAME, 1);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains(BUILTIN_DB_STORE)) db.createObjectStore(BUILTIN_DB_STORE);
            };
            req.onsuccess = () => res(req.result);
            req.onerror = () => { BUILTIN_DB_PROMISE = null; rej(req.error || new Error('打不开内置库存储')); };
        } catch (e) { BUILTIN_DB_PROMISE = null; rej(e); }
    });
    return BUILTIN_DB_PROMISE;
}

function builtinStoreDo(mode, fn) {
    return builtinStoreOpen().then((db) => new Promise((res, rej) => {
        const tx = db.transaction(BUILTIN_DB_STORE, mode);
        const out = fn(tx.objectStore(BUILTIN_DB_STORE));
        tx.oncomplete = () => res(mode === 'readonly' ? (out ? out.result : undefined) : true);
        tx.onerror = () => rej(tx.error);
        tx.onabort = () => rej(tx.error || new Error('内置库存储事务被中断'));
    }));
}

function builtinStoreGet() { return builtinStoreDo('readonly', (s) => s.get(BUILTIN_DB_KEY)); }
function builtinStorePut(v) { return builtinStoreDo('readwrite', (s) => s.put(v, BUILTIN_DB_KEY)); }
function builtinStoreDel() { return builtinStoreDo('readwrite', (s) => s.delete(BUILTIN_DB_KEY)); }

/* 插件自带那份（分类条目包解出来的结果）的落盘缓存：另一个键、同一个 store。
   以前解压出来的结果只放在内存里，重进酒馆就没了，得再点一次「重载内置库」等十几秒——
   这就是「重载完重进游戏内置库又消失」的根因。现在解压成功顺手存一份，
   下次进游戏直接从 IndexedDB 读回来（比解压 9630 个 json 快得多）。 */
/* v2：内置库做过一轮「同 IP 分类合并 + 重复人物清理」，
   键名换掉让老缓存自然失效，不然升级后还在用解压前的旧库。 */
const BUILTIN_DB_KEY_ZIP = 'zipcache_v2';
function builtinStoreGetZip() { return builtinStoreDo('readonly', (s) => s.get(BUILTIN_DB_KEY_ZIP)); }
function builtinStorePutZip(v) { return builtinStoreDo('readwrite', (s) => s.put(v, BUILTIN_DB_KEY_ZIP)); }
function builtinStoreDelZip() { return builtinStoreDo('readwrite', (s) => s.delete(BUILTIN_DB_KEY_ZIP)); }

/* 「内置库来源」下拉要显示的那几行字：查一次就留着。
   以前每次渲染都从 IndexedDB 把导入的那整份库（几十 MB）读出来，只为看名字和条数，卡得厉害。 */
let BUILTIN_SRC_INFO = null;

async function builtinSrcInfo() {
    if (BUILTIN_SRC_INFO) return BUILTIN_SRC_INFO;
    let custom = null;
    try { custom = await builtinStoreGet(); } catch (e) { custom = null; }
    BUILTIN_SRC_INFO = (custom && Array.isArray(custom.chars) && custom.chars.length)
        ? { has: true, name: String(custom.name || ''), n: custom.chars.length }
        : { has: false, name: '', n: 0 };
    return BUILTIN_SRC_INFO;
}

/* 「内置库来源」下拉：把「我导入的那份」的库名与条数写进选项，没有就禁用 */
async function fillBuiltinSrcSelect(tag) {
    const sel = document.querySelector('#dna-tab [data-dna="' + tag + 'BuiltinSrc"]');
    if (!sel) return;
    const info = await builtinSrcInfo();
    const hasCustom = info.has;
    const opt = sel.querySelector('option[value="custom"]');
    if (opt) {
        opt.textContent = hasCustom
            ? ('我导入的内置库（' + String(info.name || '未命名') + ' · ' + info.n + ' 条）')
            : '我导入的内置库（还没导入）';
        opt.disabled = !hasCustom;
    }
    const want = String(S.ranobeBuiltinSrc || 'remote');
    const eff = (want === 'custom' && !hasCustom) ? 'remote' : want;
    if (sel.value !== eff) sel.value = eff;
    if (S.ranobeBuiltinSrc !== eff) S.ranobeBuiltinSrc = eff;
}

/* 导入新内置库：存进 IndexedDB，然后当作内置库重新载入 */
async function onBuiltinImport(tag, file) {
    if (!file) return;
    let data = null;
    try { data = JSON.parse(await file.text()); }
    catch (e) { toast('这个文件不是 JSON', 'error'); return; }
    const chars = Array.isArray(data) ? data : (Array.isArray(data && data.chars) ? data.chars : []);
    if (!chars.length) { toast('文件里没找到条目（要 chars 或数组）', 'error'); return; }
    const works = (data && data.works && typeof data.works === 'object') ? data.works : {};
    toast('正在保存内置库（' + chars.length + ' 条）…');
    try {
        await builtinStorePut({
            name: String((data && data.name) || file.name || '导入的内置库'),
            exportedAt: new Date().toISOString(),
            works,
            chars
        });
    } catch (e) {
        const msg = (e && e.message) || String(e);
        toast('存不进浏览器本地：' + msg, 'error');
        log('导入内置库失败：' + msg, 'error');
        return;
    }
    RANOBE_BUILTIN = null;
    RANOBE_WORKS = {};
    RANOBE_CACHE_TRIED = {};         /* 换了库，缓存结论作废，下次重新读 */
    BUILTIN_SRC_INFO = null;         /* 来源下拉里的库名 / 条数也重查 */
    S.ranobeBuiltinSrc = 'custom';   /* 导入完就把来源切到这份 */
    saveSettings(true);
    log('已导入新内置库：' + chars.length + ' 条（' + file.name + '）');
    toast('已导入新内置库 ' + chars.length + ' 条，正在载入…');
    await onLibReloadRestore(tag);
}

/* 导出内置库：当前生效的那份（你导入的，或插件自带的） */
function onBuiltinExport(tag) {
    const b = RANOBE_BUILTIN;
    if (!b || !(b.chars || []).length) { toast('内置库还没载入，先点「重载内置库」', 'error'); return; }
    downloadJson('内置库_' + String(b.name || '').replace(/[\\/:*?"<>|]/g, '_') + '_' + b.chars.length + '条.json', {
        type: 'st-chatu8-dna-builtin',
        name: b.name,
        source: 'builtin',
        count: b.chars.length,
        exportedAt: new Date().toISOString(),
        works: RANOBE_WORKS,
        chars: b.chars
    });
    log(LIB_LABEL[tag] + '：已导出内置库 ' + b.chars.length + ' 条');
    toast('已导出内置库 ' + b.chars.length + ' 条');
}

/* 删除内置库：删掉导入的那份，回到插件自带的 */
async function onBuiltinDelete(tag) {
    let has = null;
    try { has = await builtinStoreGet(); } catch (e) { has = null; }
    if (!has) { toast('现在用的就是插件自带的内置库，没有可删的', 'error'); return; }
    if (!confirm('删除你导入的那份内置库，回到插件自带的那份？\n\n（条目要重新点「重载内置库」才会回来）')) return;
    try { await builtinStoreDel(); }
    catch (e) { toast('删不掉：' + ((e && e.message) || e), 'error'); return; }
    RANOBE_BUILTIN = null;
    RANOBE_WORKS = {};
    RANOBE_CACHE_TRIED = {};         /* 库删了，缓存结论作废 */
    BUILTIN_SRC_INFO = null;         /* 来源下拉里的库名 / 条数也重查 */
    S.ranobeBuiltinSrc = 'remote';   /* 删掉导入的那份，来源回到远程资料库 */
    saveSettings(true);
    log(LIB_LABEL[tag] + '：已删除导入的内置库，回到远程资料库');
    toast('已删除导入的内置库，点「重载内置库」从资料库重新下载');
    renderLib(tag).catch(() => { /* 忽略 */ });
}

function openLibEntry(tag, k, isNew, prefillW) {
    const scope = libScopeOf(tag);
    const st = libState(scope);
    const all = LIB_CACHE[scope] || [];
    const cur = isNew ? null : (all.find((e) => e.k === k) || null);
    if (!isNew && !cur) { toast('这条已经不在列表里了，刷新一下再试', 'error'); return; }
    const v = cur || { k: '', n: '', a: [], c: '', w: (prefillW || ''), t: '', p: '', d: '', x: '' };
    const row = (label, field, ph, rows) => '<div class="st-chatu8-field-col"><label>' + label + '</label>'
        + (rows
            ? '<textarea class="st-chatu8-textarea" data-libf="' + field + '" rows="' + rows + '" placeholder="' + esc(ph) + '">' + esc(String(v[field] == null ? '' : (Array.isArray(v[field]) ? v[field].join('、') : v[field]))) + '</textarea>'
            : '<input type="text" class="st-chatu8-text-input" data-libf="' + field + '" placeholder="' + esc(ph) + '" value="' + esc(String(v[field] == null ? '' : v[field])) + '">')
        + '</div>';
    const sec = (icon, text) => '<div class="dna-modal-sec"><i class="fa-solid ' + icon + '"></i>' + text + '</div>';
    const body = sec('fa-circle-info', '基本信息')
        + row('名字（必填）', 'n', '例：来生泪', 0)
        + row('别名（多个用、隔开）', 'a', '例：来生淚、Rui Kisugi', 0)
        + row('全名 / 标识', 'c', '例：C001｜来生泪｜kisugi_rui', 0)
        + sec('fa-image', '生图信息')
        + row('作品', 'w', '例：cats_eye', 0)
        + row('角色 tag', 't', '例：kisugi_rui', 0)
        + row('生图前缀', 'p', '例：kisugi_rui,cats_eye,long_hair', 0)
        + row('默认服装', 'd', '例：none', 0)
        + sec('fa-align-left', '资料正文')
        + row('资料正文（生成 DNA 时喂给 AI 的内容，最重要）', 'x', '把这个人物的设定写在这里；也可以留空，只用上面的字段', 10)
        + '<div class="st-chatu8-edit-buttons dna-modal-foot">'
        + (isNew ? '' : '<button type="button" class="st-chatu8-edit-button cancel" data-libdel="' + esc(k) + '">删除这条</button>')
        + '<button type="button" class="st-chatu8-edit-button cancel" data-modal-cancel>取消</button>'
        + '<button type="button" class="st-chatu8-edit-button send" data-libsav="1">保存</button>'
        + '</div>';
    dnaModalOpen(isNew ? ('新增' + LIB_LABEL[tag] + '条目') : ('编辑：' + (cur.n || k)), body);
    const mask = dnaModalMask;
    if (!mask) return;
    const cancelBtn = mask.querySelector('[data-modal-cancel]');
    if (cancelBtn) cancelBtn.addEventListener('click', () => dnaModalClose());
    const save = mask.querySelector('[data-libsav]');
    if (save) {
        save.addEventListener('click', () => {
            const get = (f) => {
                const el = mask.querySelector('[data-libf="' + f + '"]');
                return el ? String(el.value == null ? '' : el.value) : '';
            };
            const n = get('n').trim();
            if (!n) { toast('名字不能空', 'error'); return; }
            const aRaw = get('a').trim();
            const item = {
                k: isNew ? ('u:' + Date.now().toString(36)) : k,
                n,
                a: aRaw ? aRaw.split(/[、,，]/).map((x) => x.trim()).filter(Boolean) : [],
                c: get('c').trim(),
                w: get('w').trim(),
                t: get('t').trim(),
                p: get('p').trim(),
                d: get('d').trim(),
                x: get('x')
            };
            const isCustom = String(item.k).indexOf('u:') === 0;
            if (isCustom) {
                const i = (st.added || []).findIndex((e) => e.k === item.k);
                if (i >= 0) st.added[i] = item; else st.added.push(item);
            } else {
                st.edits[item.k] = item;
            }
            if ((st.deleted || []).indexOf(item.k) >= 0) st.deleted = st.deleted.filter((x) => x !== item.k);
            st.sel = (st.sel || []).indexOf(item.k) >= 0 ? st.sel : (st.sel || []).concat([item.k]);
            saveSettings(true);
            dnaModalClose();
            log(LIB_LABEL[tag] + '：已保存条目「' + n + '」');
            toast('已保存「' + n + '」');
            renderLib(tag);
        });
    }
    const del = mask.querySelector('[data-libdel]');
    if (del) {
        del.addEventListener('click', () => {
            const which = del.getAttribute('data-libdel');
            if (!which) return;
            if (!confirm('删除「' + (cur.n || which) + '」？内置条目删掉后可以点「恢复内置」找回来。')) return;
            const isCustom = String(which).indexOf('u:') === 0;
            if (isCustom) st.added = (st.added || []).filter((e) => e.k !== which);
            else { delete st.edits[which]; st.deleted = (st.deleted || []).concat([which]); }
            st.sel = (st.sel || []).filter((x) => x !== which);
            saveSettings(true);
            dnaModalClose();
            log(LIB_LABEL[tag] + '：已删除条目「' + (cur.n || which) + '」');
            renderLib(tag);
        });
    }
}

function onLibExport(tag) {
    const scope = libScopeOf(tag);
    const all = LIB_CACHE[scope] || [];
    if (!all.length) { toast('还没有条目', 'error'); return; }
    const st = libState(scope);
    const data = {
        type: 'st-chatu8-dna-ranobe',
        name: LIB_LABEL[tag] + (tag === 'wblib' ? '（' + (WB_LIB_BOOK || '世界书') + '）' : ''),
        source: 'user',
        count: all.length,
        exportedAt: new Date().toISOString(),
        chars: all
    };
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '同人库_' + (data.name || '').replace(/[\\/:*?"<>|]/g, '_') + '_' + all.length + '条.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    log(LIB_LABEL[tag] + '：已导出 ' + all.length + ' 条');
    toast('已导出 ' + all.length + ' 条');
}

async function onLibImportFile(tag, file) {
    if (!file) return;
    const scope = libScopeOf(tag);
    const st = libState(scope);
    try {
        const txt = await file.text();
        const data = JSON.parse(txt);
        const arr = Array.isArray(data) ? data : (Array.isArray(data.chars) ? data.chars : (Array.isArray(data.entries) ? data.entries : []));
        if (!arr.length) { toast('这个文件里没找到条目（要 chars 或数组）', 'error'); return; }
        const stamp = Date.now().toString(36);
        let n = 0;
        arr.forEach((raw, i) => {
            const e = normLibEntry(raw);
            if (!e.n) return;
            e.k = 'u:' + stamp + i;
            st.added.push(e);
            n++;
        });
        saveSettings(true);
        log(LIB_LABEL[tag] + '：导入 ' + n + ' 条（来自 ' + file.name + '）');
        toast('已导入 ' + n + ' 条');
        await renderLib(tag);
    } catch (e) {
        const msg = e && e.message ? e.message : String(e);
        log(LIB_LABEL[tag] + '：导入失败 ' + msg, 'error');
        toast('导入失败：' + msg, 'error');
    }
}

async function onLibReset(tag) {
    const scope = libScopeOf(tag);
    const st = libState(scope);
    const mine = (st.added || []).length + Object.keys(st.edits || {}).length + (st.deleted || []).length + (st.wiped ? 1 : 0);
    if (!confirm(mine
        ? ('把 ' + mine + ' 处改动全部清掉，回到' + (tag === 'wblib' ? '当前角色卡的世界书' : '插件自带的同人库') + '？')
        : ('重新载入' + (tag === 'wblib' ? '当前角色卡的世界书' : '插件自带的同人库') + '？'))) return;
    st.edits = {};
    st.added = [];
    st.deleted = [];
    st.sel = [];
    st.wiped = false;      /* 「清空全部」的标记一起解除，恢复回来 */
    if (libScopeOf(tag) === 'wb') await loadWbLibSource(true);
    else await loadRanobeBuiltin(true);
    saveSettings(true);
    log(LIB_LABEL[tag] + '：已恢复内置');
    toast('已恢复内置');
    await renderLib(tag);
}

async function onLibReload(tag) {
    if (libScopeOf(tag) === 'wb') await loadWbLibSource(true);
    else await loadRanobeBuiltin(true);
    await renderLib(tag);
    toast('已重新读取');
}

/* 同人库的「重载内置库」：重读插件里的内置库，并把「删掉的 / 改过的 / 自己新增的」条目全部还原。
   以前这里只重读文件、不动用户层，所以清空过条目再点它什么都不会变。
   世界书页的「重新读取世界书」还是走 onLibReload，不动用户改过的条目。 */
async function onLibReloadRestore(tag) {
    const scope = libScopeOf(tag);
    const st = libState(scope);
    const mine = (st.added || []).length + Object.keys(st.edits || {}).length + (st.deleted || []).length + (st.wiped ? 1 : 0);
    if (!confirm(mine
        ? ('重新载入内置库（远程资料库，或你导入的那份），并把你改动过的 ' + mine + ' 处（删掉的 / 改过的 / 自己新增的）全部还原？'
            + '\n\n自建的分类会留着，只是分类里的条目回到内置库里的样子。')
        : '重新载入内置库？')) return;
    toast('正在从资料库下载，进度看下面的进度条…');
    /* 先真去解压：解不出来就停手——既不动你的改动，也不谎报「已还原」 */
    const b = await loadRanobeBuiltin(true);
    if (!b || !(b.chars || []).length) {
        toast('资料库下载失败（看日志面板的报错），你的条目没动', 'error');
        log(LIB_LABEL[tag] + '：重载内置库失败，远程资料库没读出来', 'error');
        await renderLib(tag);
        return;
    }
    st.edits = {};
    st.added = [];
    st.deleted = [];
    st.sel = [];
    st.q = '';      /* 搜索词留着会让人以为「没还原」，一起清掉 */
    if (scope === 'ranobe') atlasReset(st);
    st.page = 1;
    st.wiped = false;   /* 「清空全部」的标记一起解除，内置条目全回来 */
    saveSettings(true);
    log(LIB_LABEL[tag] + '：已重载内置库，条目已还原（资料库 ' + b.chars.length + ' 条角色 / ' + RANOBE_OUTFITS.length + ' 套服装）');
    toast('已重载内置库，条目已还原（' + b.chars.length + ' 条）');
    await renderLib(tag);
}

/* 「清空全部」：把当前库的所有分类和所有条目一次清空。
   内置库是插件里的静态文件（10 万条），没法真删，逐条记 deleted 也会把设置撑爆、
   每次合库还要多查 10 万次——所以只打一个「整库已清空」的标记，合库时跳过内置本体。
   想找回来点「重载内置库」（世界书页是「恢复内置」），标记会和其它改动一起还原。 */
function onLibWipeAll(tag) {
    const scope = libScopeOf(tag);
    const st = libState(scope);
    const all = LIB_CACHE[scope] || [];
    const total = all.length || ((scope === 'ranobe' && RANOBE_BUILTIN && RANOBE_BUILTIN.chars) ? RANOBE_BUILTIN.chars.length : 0);
    const cats = new Set(all.map(e => e.w).filter(Boolean)).size;
    const label = LIB_LABEL[tag] || '库';
    const back = scope === 'wb' ? '恢复内置' : '重载内置库';
    if (!total && !cats && !Object.keys(st.ipName || {}).length && !(st.added || []).length) {
        toast('现在本来就是空的', 'error');
        return;
    }
    if (!confirm('把' + label + '里当前全部 ' + total + ' 条条目和 ' + cats + ' 个分类一次清空？'
        + '\n\n内置条目不会被真的删掉，只是整库标记成「已清空」；你自己新增的条目、改过的内容、'
        + '勾选的条目、改过名 / 自己建的分类也一起清掉。'
        + '\n想找回来点「库操作 → ' + back + '」（会连同其它改动一起还原）。')) return;
    st.wiped = true;
    st.edits = {};
    st.added = [];
    st.deleted = [];     /* 整库都清了，不用再逐条记「删掉哪条」 */
    st.sel = [];
    st.q = '';
    if (scope === 'ranobe') atlasReset(st);
    st.page = 1;
    st.ipName = {};      /* 分类名（改过的 / 自己建的）也全清 */
    saveSettings(true);
    log(label + '：已清空全部分类和条目（想找回来点「' + back + '」）');
    toast('已清空全部分类和条目');
    renderLib(tag).catch(() => { /* 忽略 */ });
}

/* 把勾选条目拼成给 AI 的资料正文 */
function buildLibText(tag) {
    const scope = libScopeOf(tag);
    const picked = libPicked(tag);
    if (!picked.length) return '';
    const parts = [];
    if (scope === 'wb') {
        parts.push('【世界书资料】');
        for (const e of picked) parts.push('—— ' + (e.n || '') + ' ——\n' + (e.x || ''));
        parts.push('',
            '请为上面这些条目里出现的每一个具体人物各出一份 DNA 档案，一个都不许漏（泛称群体、地名、组织名不算人物）。',
            '资料里没写到的字段，按这个世界观合理补全，不要留空、不要写“未知”。',
            '不要因为戏份少或只是配角就跳过某个具体人物，也不要额外编造条目里没有的人物——收录范围由用户勾选决定。');
    } else {
        /* 标记要和上下文预设里 §1.1 认的那三个对齐，否则预设会走「三种都没有」的兜底分支 */
        parts.push('【同人资料库资料】');
        for (const e of picked) {
            /* 每条只贴一次机器记录：NAME / TAG / WORK / PROMPT / WARDROBE 都在 [CHARACTER_LIBRARY_RECORD] 里，
               不再逐行重复一遍（旧版重复两遍，勾几十条时白白翻倍）。记录里没有的才单独补一行。 */
            const cn = ipLabel(e.w, scope);
            const extra = [];
            if (e.a && e.a.length) extra.push('ALIASES=' + e.a.join(','));
            if (cn && cn !== e.w) extra.push('作品中文名=' + cn);
            parts.push('—— 条目 ' + (e.k || '') + ' ——' + (extra.length ? ('\n' + extra.join('\n')) : ''));
            if (e.x) {
                parts.push(String(e.x).trim());
            } else {
                /* 老数据可能没有整段记录，退回逐行字段，格式跟记录里一致 */
                parts.push([
                    e.n ? ('NAME=' + e.n) : '',
                    'SOURCE=A_LIBRARY',
                    e.t ? ('CHARACTER_TAG=' + e.t) : '',
                    e.w ? ('WORK_TAG=' + e.w) : '',
                    e.p ? ('PROMPT_PREFIX=' + e.p) : '',
                    'DEFAULT_WARDROBE=' + (e.d || 'none')
                ].filter(Boolean).join('\n'));
            }
        }
        parts.push('',
            '请为上面这些同人条目里提到的每一个具体人物各出一份 DNA 档案，一个都不许漏（泛称群体、作品名、组织名不算人物）。',
            '资料里没写到的字段，按角色在原作里的设定与气质合理补全，不要留空、不要写“未知”。',
            '「同人标签」栏直接用资料里的 WORK_TAG 与 CHARACTER_TAG 拼成「作品tag, 角色tag」，不要翻成中文；两个 tag 都没有的写「无」。',
            '不要额外编造资料里没有的人物——收录范围由用户勾选决定。');
    }
    const extra = String(libState(scope).req || '').trim();
    if (extra) parts.push('', '【额外要求】', extra);
    return parts.join('\n');
}

function buildLibPrompt(tag) {
    const scope = libScopeOf(tag);
    const picked = libPicked(tag);
    const text = buildLibText(tag);
    /* 同人库把条目的身份信息当「角色底子」一起给模型；世界书那页只靠条目正文 */
    const origins = scope === 'wb' ? [] : picked.map((e) => ({
        name: e.n,
        content: [e.c, e.w ? ('作品：' + (ipLabel(e.w, scope) !== e.w ? ipLabel(e.w, scope) + '（' + e.w + '）' : e.w)) : '', e.t ? ('角色 tag：' + e.t) : '', e.p ? ('生图前缀：' + e.p) : '', e.d ? ('默认服装：' + e.d) : '']
            .filter(Boolean).join('\n')
    })).filter((o) => o.content);
    const olds = S.updateExisting ? pickOldRecords(picked.map((e) => e.n).join(' '), OLD_RECORD_BUDGET) : [];
    return { picked, text, origins, olds, prompt: buildRecordPrompt(text, { origins, olds }, 'ranobe') };
}

/* 预览弹窗：把真正要发出去的 messages 一条条摊开 */
function openPromptPreview(title, prompt, info) {
    const msgs = normalizeMessages(prompt);
    const body = '<div class="dna-hint dna-hint-inline">' + esc(info || '') + '</div>'
        + msgs.map((m) => '<div class="st-chatu8-field-col"><label>'
            + esc(m.role) + ' · ' + m.content.length + ' 字</label>'
            + '<textarea class="st-chatu8-textarea dna-mono" rows="10" readonly>' + esc(m.content) + '</textarea></div>').join('')
        + '<div class="st-chatu8-edit-buttons dna-modal-foot">'
        + '<button type="button" class="st-chatu8-edit-button cancel" data-modal-cancel>关闭</button></div>';
    const mask = dnaModalOpen(title, body);
    const close = mask ? mask.querySelector('[data-modal-cancel]') : null;
    if (close) close.addEventListener('click', () => dnaModalClose());
}

/* 同人库 / 世界书：生成 DNA（写进档案库） */
async function onLibDna(tag) {
    const scope = libScopeOf(tag);
    const label = LIB_LABEL[tag];
    if (scanning) { toast('上一轮还在跑，等它跑完'); return; }
    if (!S.enabled) { toast('插件已停用，先打开「设置」里的启用插件'); return; }
    const picked = libPicked(tag);
    if (!picked.length) { toast('先在列表里勾至少一条', 'error'); return; }
    const g = buildLibPrompt(tag);
    setBusy(true, '生成中…');
    dnaBanner('DNA建档中', 'run');
    let created = 0, updated = 0, skipped = 0, locked = 0, failed = 0;
    let firstName = '';
    try {
        const api = resolveApi('ranobe');
        const usePreset = presetEnabledOf('ranobe') && presetEntries(undefined, 'ranobe').length > 0;
        log(label + '：勾选 ' + picked.length + ' 条 / 资料 ' + g.text.length + ' 字');
        log('使用 ' + api.source + ' · ' + api.model + '（' + label + '）');
        logBreakthrough();
        log('提示词：' + (usePreset ? '同人库预设「' + activePresetName('ranobe') + '」' : '插件内置 batchPrompt')
            + ' · ' + promptChars(g.prompt) + ' 字 / ' + normalizeMessages(g.prompt).length + ' 条');
        liveBegin('ranobe', label);
        let raw;
        try {
            raw = await callSafe(
                g.prompt,
                buildRecordPrompt(clipText(g.text, 400), { origins: g.origins, olds: g.olds }, 'ranobe'),
                'ranobe',
                usePreset ? batchPrompt(g.text, { origins: g.origins, olds: g.olds }, !!archiveTransports.get(g.prompt)?.framed) : undefined,
                S.replyMaxTokens,
                (full) => liveDelta('ranobe', full)
            );
            liveEnd('ranobe', raw);
        } catch (e) {
            liveEnd('ranobe', '', (e && e.message) || e);
            throw e;
        }
        const list = parseProfileList(raw, g.prompt);
        if (lastProfileTruncated) {
            appendAiReplyMeta('ranobe', '被截断，本轮不收录');
            dnaBanner('建档失败，此次记录被截断', 'err', 4200);
            return;
        }
        if (!list) {
            appendAiReplyMeta('ranobe', '解析失败，看原文');
            log('AI 返回无法解析：' + String(raw || '').slice(0, 300), 'error');
            toast('返回解析不了，看「AI 回复（实时）」', 'error');
            dnaBanner('建档失败，无法解析，可能是缺少解析需要的格式', 'err', 4600);
            return;
        }
        appendAiReplyMeta('ranobe', list.length + ' 份档案');
        log('AI 返回 ' + list.length + ' 份档案');
        const done = Object.create(null);
        for (const item of list) {
            const prof = normalizeProfile(item, item && item['姓名']);
            if (!prof || !String(prof['姓名'] || '').trim()) { failed++; continue; }
            const nm = String(prof['姓名']).trim();
            if (done[nm]) continue;
            done[nm] = 1;
            try {
                const res = saveProfile(prof, label);
                if (res.split) log('「' + nm + '」一条里写了多种形态，自动拆成 ' + res.results.length + ' 条档案');
                for (const one of res.results) {
                    if (one.r === 'created') { created++; log('新建「' + one.name + '」'); if (!firstName) firstName = one.name; }
                    else if (one.r === 'updated') { updated++; log('更新「' + one.name + '」'); if (!firstName) firstName = one.name; }
                    else if (one.r === 'locked') { locked++; log('「' + one.name + '」已锁定，AI 不改它'); }
                    else { skipped++; log('跳过「' + one.name + '」（已建档，且没开「AI自动更新档案库」）'); }
                }
            } catch (e) {
                failed++;
                log('「' + nm + '」写入失败：' + (e && e.message ? e.message : e), 'error');
            }
        }
        if (created || updated) saveSettings(true);
        log(label + '完成：新建 ' + created + ' · 更新 ' + updated + ' · 跳过 ' + skipped
            + (locked ? (' · 锁定跳过 ' + locked) : '') + ' · 失败 ' + failed);
        toast('生成完成：新建 ' + created + ' / 更新 ' + updated + (locked ? (' / 锁定跳过 ' + locked) : ''));
        renderList();
        if (created + updated > 0 && firstName) { selected = firstName; renderList(); }
        if (created + updated > 0) dnaBanner('建档成功', 'ok', 2600);
    } catch (e) {
        const msg = e && e.message ? e.message : String(e);
        if (/已手动中断/.test(msg)) {
            log(label + '已中断' + ((created + updated) ? ('：已经建档 ' + (created + updated) + ' 条，保留不动') : '，没写任何档案'));
            toast('已中断这次生成');
            dnaBanner('已中断', 'err', 2400);
        } else {
            log(label + '失败：' + msg, 'error');
            toast('生成失败：' + msg, 'error');
            dnaBanner('建档失败', 'err', 3600);
        }
    } finally {
        if (created || updated) saveSettings(true);
        setBusy(false);
        syncAbortBtns();
        if (dnaBannerKind === 'run') dnaBannerHide();
    }
}


/* 测试工具：只组装（不请求）/ 组装 + 发一次测试请求（结果只显示，不写档案） */
function libPromptDump(prompt) {
    return normalizeMessages(prompt).map((m) => '==== ' + m.role + ' · ' + m.content.length + ' 字 ====\n' + m.content).join('\n\n');
}

async function onLibTest(tag, send) {
    const label = LIB_LABEL[tag];
    const out = libEl(tag, 'TestPrompt');
    const res = libEl(tag, 'TestResult');
    if (!libPicked(tag).length) { toast('先在列表里勾至少一条', 'error'); return; }
    if (!send) {
        const g = buildLibPrompt(tag);
        if (out) out.value = libPromptDump(g.prompt) + '\n\n==== 资料正文 · ' + g.text.length + ' 字 ====\n' + g.text;
        toast('已组装：' + normalizeMessages(g.prompt).length + ' 条消息，' + promptChars(g.prompt) + ' 字（没发请求）');
        return;
    }
    if (scanning) { toast('上一轮还在跑，等它跑完'); return; }
    setBusy(true, '测试中…');
    const btn = libEl(tag, 'TestLLM');
    const old = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.textContent = '请求中…'; }
    if (res) res.value = '正在请求……';
    try {
        const g = buildLibPrompt(tag);
        if (out) out.value = libPromptDump(g.prompt);
        const api = resolveApi('ranobe');
        log(label + '测试请求：' + api.model + ' · ' + promptChars(g.prompt) + ' 字');
        liveBegin('ranobe', label + ' · 测试');
        let reply;
        try {
            reply = await callSafe(g.prompt,
                buildRecordPrompt(clipText(g.text, 400), { origins: g.origins, olds: g.olds }, 'ranobe'),
                'ranobe', undefined, S.replyMaxTokens, (full) => liveDelta('ranobe', full));
            liveEnd('ranobe', reply);
        } catch (e) {
            liveEnd('ranobe', '', (e && e.message) || e);
            throw e;
        }
        if (res) res.value = reply;
        toast('测试完成：回复 ' + reply.length + ' 字（没写档案）');
        log(label + '测试完成：回复 ' + reply.length + ' 字（没写进档案库）');
    } catch (e) {
        const msg = e && e.message ? e.message : String(e);
        if (res) res.value = '失败：' + msg;
        log(label + '测试失败：' + msg, 'error');
    } finally {
        setBusy(false);
        if (btn) { btn.disabled = false; btn.innerHTML = old; }
    }
}

/* 生成两个新页签的 HTML（同人资料库 / 按世界书生成），结构一样只有标题与数据源不同 */
/* LLM 配置 / 上下文预设这两个卡片：手动生成与同人库各一份，结构完全一样，只是控件前缀（scope）不同。
   档案库那一份是静态写在 PANEL_HTML 里的，这里生成的 gen / ranobe 版与它保持同一套类名与排版。 */
function profileCardHtml(scope) {
    const k = (b) => 'data-dna="' + dkey(scope, b) + '"';
    const fold = scope + 'LLM';
    return [
        '    <div class="st-chatu8-settings-section dna-fold" data-fold="' + fold + '">',
        '      <div class="dna-fold-head">',
        '        <h3><i class="fa-solid fa-microchip"></i> LLM 配置</h3>',
        '        <button type="button" class="dna-fold-btn" data-fold-btn="' + fold + '" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>',
        '      </div>',
        '      <div class="dna-channel-block" ' + k('channelBox') + '></div>',
        '      <div class="st-chatu8-field" ' + k('profileRow') + '>',
        '        <label>使用哪份配置</label>',
        '        <select class="st-chatu8-select" ' + k('profileSelect') + '></select>',
        '      </div>',
        '      <div class="dna-actions">',
        '        <button class="st-chatu8-btn" ' + k('gotoLLM') + '><i class="fa-solid fa-arrow-right-to-bracket"></i>去 LLM 页签编辑</button>',
        '        <button class="st-chatu8-btn dna-proxy-btn" ' + k('stProxy') + ' title="开启后请求改走酒馆后端转发（可解决 Failed to fetch / 跨域问题）"><i class="fa-solid fa-server"></i><span ' + k('stProxyLabel') + '>酒馆后端代理</span></button>',
        '      </div>',
        '    </div>'
    ].join('\n');
}

function presetCardHtml(scope, cfg) {
    const C = cfg || {};
    const k = (b) => 'data-dna="' + dkey(scope, b) + '"';
    const fold = C.fold || (scope + 'Preset');
    const boxTitle = C.boxTitle || '预设操作';
    return [
        '    <div class="st-chatu8-settings-section dna-fold" data-fold="' + fold + '">',
        '      <div class="dna-fold-head">',
        '        <h3><i class="fa-solid fa-layer-group"></i> 上下文预设</h3>',
        '        <div class="dna-sec-actions">',
        '          <button type="button" class="dna-fold-btn" data-fold-btn="' + fold + '" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>',
        '        </div>',
        '      </div>',
        '      <div class="dna-status-row">',
        '        <span class="dna-badge" ' + k('presetLabel') + '>未导入</span>',
        '      </div>',
        '      <div class="st-chatu8-field">',
        '        <label>用这份预设组装提示词</label>',
        '        <div class="st-chatu8-toggle"><input type="checkbox" ' + k('presetEnabled') + '><span class="st-chatu8-slider"></span></div>',
        '      </div>',
        '      <div class="st-chatu8-field">',
        '        <label>把 system 消息合并到开头一条</label>',
        '        <div class="st-chatu8-toggle"><input type="checkbox" ' + k('presetMergeSystem') + '><span class="st-chatu8-slider"></span></div>',
        '      </div>',
        '      <div class="st-chatu8-field">',
        '        <label>当前预设</label>',
        '        <div class="st-chatu8-profile-controls">',
        '          <select class="st-chatu8-select" ' + k('presetSelect') + '></select>',
        '          <div class="st-chatu8-preset-box-wrapper">',
        '            <button type="button" class="st-chatu8-icon-btn st-chatu8-preset-box-btn" title="预设操作收纳盒"><i class="fa-solid fa-table-cells"></i></button>',
        '            <div class="st-chatu8-preset-box-dropdown">',
        '              <div class="st-chatu8-preset-box-header">',
        '                <span class="st-chatu8-preset-box-title"><i class="fa-solid fa-box-archive"></i> ' + boxTitle + '</span>',
        '                <button type="button" class="st-chatu8-preset-box-close" title="关闭">&times;</button>',
        '              </div>',
        '              <div class="st-chatu8-preset-box-group">',
        '                <span class="st-chatu8-preset-box-group-label">导入与导出</span>',
        '                <div class="st-chatu8-preset-box-grid">',
        '                  <button type="button" class="st-chatu8-preset-box-item" ' + k('presetSave') + ' title="把当前这份预设存下来"><i class="fa-solid fa-floppy-disk"></i><span>保存</span></button>',
        '                  <button type="button" class="st-chatu8-preset-box-item" ' + k('presetImport') + ' title="导入预设文件"><i class="fa-solid fa-file-import"></i><span>导入</span></button>',
        '                  <button type="button" class="st-chatu8-preset-box-item" ' + k('presetExport') + ' title="导出当前预设"><i class="fa-solid fa-file-export"></i><span>导出</span></button>',
        '                </div>',
        '              </div>',
        '              <div class="st-chatu8-preset-box-group">',
        '                <span class="st-chatu8-preset-box-group-label">管理</span>',
        '                <div class="st-chatu8-preset-box-grid">',
        '                  <button type="button" class="st-chatu8-preset-box-item" ' + k('presetRename') + ' title="重命名预设"><i class="fa-solid fa-pen"></i><span>改名</span></button>',
        '                  <button type="button" class="st-chatu8-preset-box-item" ' + k('presetReseed') + ' title="把内置预设刷新成插件里的最新版本（自己导入 / 新建的预设不受影响）"><i class="fa-solid fa-rotate"></i><span>更新内置</span></button>',
        '                </div>',
        '              </div>',
        '              <div class="st-chatu8-preset-box-group">',
        '                <span class="st-chatu8-preset-box-group-label">危险操作</span>',
        '                <div class="st-chatu8-preset-box-grid">',
        '                  <button type="button" class="st-chatu8-preset-box-item danger" ' + k('presetRemove') + ' title="删除预设"><i class="fa-solid fa-trash"></i><span>删除</span></button>',
        '                </div>',
        '              </div>',
        '            </div>',
        '          </div>',
        '        </div>',
        '      </div>',
        '      <input type="file" accept=".json,application/json" ' + k('presetFile') + ' style="display:none">',
        '      <div class="st-chatu8-field">',
        '        <label>默认预设（新角色卡 / 没单独选过时用这份）</label>',
        '        <div class="dna-actions">',
        '          <button class="st-chatu8-btn dna-btn-sm" ' + k('presetSetDefault') + '><i class="fa-solid fa-star"></i>把当前预设设为默认</button>',
        '          <span class="dna-badge" ' + k('presetDefaultLabel') + '>默认：—</span>',
        '        </div>',
        '      </div>',
        '      <div class="dna-kv" ' + k('presetInfo') + '></div>',
        '      <div class="dna-entry-head">',
        '        <span class="dna-entry-head-t">预设条目 <span class="dna-count" ' + k('presetEntryCount') + '>0 / 0</span></span>',
        '        <span class="dna-entry-tools">',
        '          <button class="st-chatu8-btn dna-btn-sm" ' + k('presetAllOn') + '>全开</button>',
        '          <button class="st-chatu8-btn dna-btn-sm" ' + k('presetAllOff') + '>全关</button>',
        '        </span>',
        '      </div>',
        '      <div class="dna-entries" ' + k('presetEntries') + '></div>',
        '    </div>'
    ].join('\n');
}


/* ------------------------------ 角色照片：拿档案生图 ------------------------------ */
/* 生图直接借智绘姬自己那套：往 SillyTavern 的事件源上发 generate-image-request，
   哪个渠道开着（novelai / comfyui / banana / runninghub / sd）就由谁接，
   回来是一张 data URI。这样 DNA 里不用再实现一遍各种渠道。 */
const PHOTO_REQ_EVENT = 'generate-image-request';
const PHOTO_RES_EVENT = 'generate-image-response';
const PHOTO_TIMEOUT = 180000;
let photoBusy = false;
let photoTimer = null;
let photoLast = null;

function photoEntries() {
    const entries = currentEntries();
    const out = [];
    for (const k in entries) {
        const rec = entries[k];
        if (!rec) continue;
        const nm = String(rec['姓名'] == null ? '' : rec['姓名']).trim() || String(k || '');
        if (!nm) continue;
        out.push({ key: String(k), name: nm, rec });
    }
    out.sort((a, b) => a.name.localeCompare(b.name, 'zh'));
    return out;
}

/* 提示词：先拿给生图用的那几栏（分部位的四串），没有再退回描述栏 */
/* 手选：拿档案里的哪几栏拼生图提示词。选择记在设置里，换角色也沿用。
   拆成上半身/下半身之后默认四串全要：只取上半身会丢掉腿脚，只取下半身会丢掉脸。 */
const PHOTO_PICK_DEFAULT = ['上半身外貌串', '下半身外貌串', '上半身服装串', '下半身服装串'];

function photoPickList() {
    if (!Array.isArray(S.photoPick)) S.photoPick = PHOTO_PICK_DEFAULT.slice();
    return S.photoPick;
}

function photoPickSet(name, on) {
    const list = photoPickList();
    const i = list.indexOf(name);
    if (on && i < 0) list.push(name);
    if (!on && i >= 0) list.splice(i, 1);
    S.photoPick = list;
    try { saveSettingsDebounced(); } catch (e) { /* 存不了也不影响这次 */ }
}

/* 把该角色每一栏有没有内容画成开关；空的置灰、点不了 */
function renderPhotoPick() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const box = tab.querySelector('[data-dna="photoPick"]');
    if (!box) return;
    const selEl = tab.querySelector('[data-dna="photoChar"]');
    const key = String((selEl && selEl.value) || '');
    const hit = photoEntries().find((x) => x.key === key);
    const rec = hit ? hit.rec : null;
    const picks = photoPickList();
    box.innerHTML = DNA_FIELDS.map((f) => {
        const v = rec ? String(rec[f] == null ? '' : rec[f]).trim() : '';
        const on = picks.indexOf(f) >= 0 && !!v;
        const cls = 'dna-sendfield' + (on ? ' is-on' : '') + (v ? '' : ' is-empty');
        return '<div class="' + cls + '" data-pk="' + esc(f) + '">'
            + '<span class="dna-sendfield-name" title="' + esc(v ? v.slice(0, 80) : '这一栏是空的') + '">'
            + esc(f) + (v ? '' : '（空）') + '</span>'
            + '<div class="st-chatu8-entry-toggle"><input type="checkbox" data-pk-in="' + esc(f) + '"'
            + (on ? ' checked' : '') + (v ? '' : ' disabled') + '><span class="st-chatu8-slider"></span></div>'
            + '</div>';
    }).join('');
}

function photoPromptFor(rec) {
    if (!rec) return '';
    const g = (k) => String(rec[k] == null ? '' : rec[k]).trim();
    const picks = photoPickList();
    const parts = [];
    /* 按档案字段表的顺序拼，勾了哪几栏就拼哪几栏，空的跳过 */
    for (const f of DNA_FIELDS) {
        if (picks.indexOf(f) < 0) continue;
        const v = g(f);
        if (v) parts.push(v);
    }
    if (parts.length) return parts.join('，');
    /* 勾的那几栏这个角色恰好都是空的：退回默认规则，别让提示词空着 */
    /* 勾的栏全空时的兜底：新四串 → 旧两串（旧档案）→ 自然语言描述栏 */
    const ext = g('上半身外貌串') || g('下半身外貌串') || g('外貌串') || g('外貌特征');
    const wear = g('上半身服装串') || g('下半身服装串') || g('服装串') || g('当前衣着/装扮');
    if (ext) parts.push(ext);
    if (wear) parts.push(wear);
    if (!parts.length) {
        const nm = g('姓名');
        const sex = g('性别/年龄');
        if (nm) parts.push(nm);
        if (sex) parts.push(sex);
    }
    return parts.join('，');
}

function renderPhotoChars() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const sel = tab.querySelector('[data-dna="photoChar"]');
    const cnt = tab.querySelector('[data-dna="photoCount"]');
    if (!sel) return;
    const list = photoEntries();
    if (cnt) cnt.textContent = String(list.length);
    const keep = String(sel.value || '');
    if (!list.length) {
        sel.innerHTML = '<option value="">档案库还是空的，先去记一条</option>';
        return;
    }
    sel.innerHTML = list.map((x) => '<option value="' + esc(x.key) + '">' + esc(x.name) + '</option>').join('');
    if (keep && list.some((x) => x.key === keep)) sel.value = keep;
    renderPhotoPick();
    /* 提示词还空着就顺手补一份 */
    const ta = tab.querySelector('[data-dna="photoPrompt"]');
    if (ta && !String(ta.value || '').trim()) photoFillPrompt();
}

function photoFillPrompt() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const sel = tab.querySelector('[data-dna="photoChar"]');
    const ta = tab.querySelector('[data-dna="photoPrompt"]');
    if (!sel || !ta) return;
    const key = String(sel.value || '');
    const hit = photoEntries().find((x) => x.key === key);
    ta.value = hit ? photoPromptFor(hit.rec) : '';
}

function onPhotoSave() {
    if (!photoLast || !photoLast.src) { toast('还没有图片', 'error'); return; }
    const nm = String(photoLast.name || '角色').replace(/[\\/:*?"<>|]/g, '_');
    const a = document.createElement('a');
    a.download = nm + '_' + Date.now() + '.png';
    a.href = photoLast.src;
    a.click();
}

function onPhotoGen() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    if (photoBusy) { toast('上一张还在生成，等它回来', 'error'); return; }
    const ta = tab.querySelector('[data-dna="photoPrompt"]');
    const prompt = String((ta && ta.value) || '').trim();
    if (!prompt) { toast('提示词还是空的：先选个角色，或者自己写一句', 'error'); return; }
    let es = null;
    try { es = SillyTavern.getContext().eventSource; } catch (e) { es = null; }
    if (!es || typeof es.emit !== 'function') { toast('读不到智绘姬的事件源，生图发不出去', 'error'); return; }
    const selEl = tab.querySelector('[data-dna="photoChar"]');
    const whoKey = String((selEl && selEl.value) || '');
    const who = (photoEntries().find((x) => x.key === whoKey) || {}).name || '这个角色';
    const info = tab.querySelector('[data-dna="photoInfo"]');
    const btn = tab.querySelector('[data-dna="photoGen"]');
    const id = 'dna_photo_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    const finish = () => {
        photoBusy = false;
        if (photoTimer) { clearTimeout(photoTimer); photoTimer = null; }
        try { es.removeListener(PHOTO_RES_EVENT, onRes); } catch (e) { /* 忽略 */ }
        if (btn) btn.disabled = false;
    };
    const onRes = (data) => {
        if (!data || String(data.id == null ? '' : data.id) !== id) return;
        finish();
        if (!data.success || !data.imageData) {
            const why = data.error || '渠道没给图片，看看生图渠道开着没';
            if (info) info.textContent = '生成失败：' + why;
            toast('生成失败：' + why, 'error');
            return;
        }
        let src = String(data.imageData);
        if (src.indexOf('data:') !== 0) src = 'data:image/png;base64,' + src;
        const img = tab.querySelector('[data-dna="photoImg"]');
        const empty = tab.querySelector('[data-dna="photoEmpty"]');
        const save = tab.querySelector('[data-dna="photoSave"]');
        if (img) { img.src = src; img.style.display = 'block'; }
        if (empty) empty.style.display = 'none';
        if (save) save.disabled = false;
        photoLast = { src, name: who };
        if (info) info.textContent = who + ' · ' + new Date().toLocaleTimeString();
        toast('图片生成好了');
    };
    photoBusy = true;
    if (btn) btn.disabled = true;
    if (info) info.textContent = '正在生成 ' + who + ' 的图片…';
    es.on(PHOTO_RES_EVENT, onRes);
    photoTimer = setTimeout(() => {
        if (!photoBusy) return;
        finish();
        if (info) info.textContent = '等了 180 秒没等到结果，可能渠道卡住了或者没开生图';
        toast('等太久没等到图片，看看智绘姬的生图渠道开着没', 'error');
    }, PHOTO_TIMEOUT);
    try {
        es.emit(PHOTO_REQ_EVENT, { id, prompt });
    } catch (e) {
        finish();
        if (info) info.textContent = '发请求的时候就出错了：' + (e && e.message ? e.message : e);
        toast('发请求出错', 'error');
    }
}

function libPanelHtml(tag, cfg) {
    const d = (n) => 'data-dna="' + tag + n + '"';
    const C = cfg || {};
    const reply = '<div class="st-chatu8-settings-section dna-fold" data-fold="' + tag + 'AI">'
        + '<div class="dna-fold-head"><h3><i class="fa-solid fa-comments"></i> AI 回复（实时）</h3>'
        + '<button type="button" class="dna-fold-btn" data-fold-btn="' + tag + 'AI" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button></div>'
        + '<div class="dna-status-row"><span class="dna-badge" data-dna="aiReplyRanobeState">待命</span></div>'
        + '<div class="st-chatu8-field-col">'
        + '<textarea class="st-chatu8-textarea dna-mono" data-dna="aiReplyRanobe" rows="8" readonly placeholder="还没有内容。点一次「生成 DNA」，AI 正在写什么、写了多少，都会实时出现在这里。"></textarea>'
        + '<div class="dna-hint dna-hint-inline">'
        + '<button class="st-chatu8-btn dna-btn-sm" ' + d('Copy') + '><i class="fa-regular fa-copy"></i>复制</button>'
        + '<button class="st-chatu8-btn dna-btn-sm" ' + d('ClearReply') + '>清空</button>'
        + '</div></div></div>';
    const foldLib = tag + 'Lib';
    const head = '<div class="st-chatu8-settings-section dna-fold" data-fold="' + foldLib + '">'
        + '<div class="dna-sec-head dna-fold-head"><h3><i class="' + C.icon + '"></i> ' + C.title + ' <span class="dna-count" ' + d('Count') + '>0</span></h3>'
        + '<div class="dna-sec-actions">'
        /* 同人库那一页的「库操作」已经全部并进库操作收纳盒，这里只给世界书生成页留一份 */
        + (C.atlas ? '' : ('<div class="st-chatu8-preset-box-wrapper">'
        + '<button type="button" class="st-chatu8-icon-btn st-chatu8-preset-box-btn" title="库操作收纳盒"><i class="fa-solid fa-table-cells"></i></button>'
        + '<div class="st-chatu8-preset-box-dropdown">'
        + '<div class="st-chatu8-preset-box-header">'
        + '<span class="st-chatu8-preset-box-title"><i class="fa-solid fa-box-archive"></i> 库操作</span>'
        + '<button type="button" class="st-chatu8-preset-box-close" title="关闭">&times;</button>'
        + '</div>'
        + '<div class="st-chatu8-preset-box-group">'
        + '<span class="st-chatu8-preset-box-group-label">导入与导出</span>'
        + '<div class="st-chatu8-preset-box-grid">'
        + '<button type="button" class="st-chatu8-preset-box-item" ' + d('Import') + ' title="导入一份同人库 JSON（同格式即可）"><i class="fa-solid fa-file-import"></i><span>导入</span></button>'
        + '<button type="button" class="st-chatu8-preset-box-item" ' + d('Export') + ' title="把当前这份库导成 JSON"><i class="fa-solid fa-file-export"></i><span>导出</span></button>'
        + '</div></div>'
        + '<div class="st-chatu8-preset-box-group">'
        + '<span class="st-chatu8-preset-box-group-label">编辑</span>'
        + '<div class="st-chatu8-preset-box-grid">'
        + '<button type="button" class="st-chatu8-preset-box-item" ' + d('Add') + ' title="自己加一条"><i class="fa-solid fa-plus"></i><span>新增条目</span></button>'
        + '</div></div>'
        + '<div class="st-chatu8-preset-box-group">'
        + '<span class="st-chatu8-preset-box-group-label">危险操作</span>'
        + '<div class="st-chatu8-preset-box-grid">'
        + '<button type="button" class="st-chatu8-preset-box-item danger" ' + d('Reset') + ' title="' + C.resetTip + '"><i class="fa-solid fa-rotate-left"></i><span>恢复内置</span></button>'
        + '</div></div>'
        + '</div></div>'))
        + '<button type="button" class="dna-fold-btn" data-fold-btn="' + foldLib + '" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>'
        + '</div></div>'
        + '<div class="dna-status-row"><span class="dna-badge" ' + d('Meta') + '>—</span>'
        + (C.source ? ('<span class="dna-badge" ' + d('Source') + '>—</span>') : '')
        + '</div>'
        + (C.atlas ? ('<section class="dna-atlas" ' + d('Atlas') + '></section>'
            + '<div class="dna-hint dna-ranobe-progress" data-dna="ranobeProgress" style="display:none"></div>'
            + '<div class="dna-ver-tip" data-dna="ranobeVerTip" style="display:none"></div>') : '')
        + '<div class="dna-lib-filters">'
        + '<div class="st-chatu8-field"><label>搜索</label>'
        + '<div class="dna-search-row">'
        + '<input type="text" class="st-chatu8-text-input" ' + d('Search') + ' placeholder="' + C.searchPh + '">'
        + (C.atlas
            ? ('<div class="st-chatu8-preset-box-wrapper">'
                + '<button type="button" class="st-chatu8-icon-btn st-chatu8-preset-box-btn" title="库操作收纳盒"><i class="fa-solid fa-table-cells"></i></button>'
                + '<div class="st-chatu8-preset-box-dropdown">'
                + '<div class="st-chatu8-preset-box-header">'
                + '<span class="st-chatu8-preset-box-title"><i class="fa-solid fa-box-archive"></i> 库操作</span>'
                + '<button type="button" class="st-chatu8-preset-box-close" title="关闭">&times;</button>'
                + '</div>'
                + '<div class="st-chatu8-preset-box-group">'
                + '<span class="st-chatu8-preset-box-group-label">库</span>'
                + '<div class="st-chatu8-preset-box-grid">'
                + '<button type="button" class="st-chatu8-preset-box-item" ' + d('Import') + ' title="导入一份同人库 JSON（同格式即可）"><i class="fa-solid fa-file-import"></i><span>导入</span></button>'
                + '<button type="button" class="st-chatu8-preset-box-item" ' + d('Export') + ' title="把当前这份库导成 JSON"><i class="fa-solid fa-file-export"></i><span>导出</span></button>'
                + '<button type="button" class="st-chatu8-preset-box-item" ' + d('Add') + ' title="自己加一条"><i class="fa-solid fa-plus"></i><span>新增条目</span></button>'
                + '</div></div>'
                + '<div class="st-chatu8-preset-box-group">'
                + '<span class="st-chatu8-preset-box-group-label">内置库</span>'
                + '<div class="st-chatu8-preset-box-grid">'
                + '<button type="button" class="st-chatu8-preset-box-item" ' + d('BuiltinImport') + ' title="导入一份 JSON 当新的内置库（存在浏览器本地，替换插件自带的那份）"><i class="fa-solid fa-file-arrow-up"></i><span>导入内置库</span></button>'
                + '<button type="button" class="st-chatu8-preset-box-item" ' + d('BuiltinExport') + ' title="把当前生效的内置库导成 JSON"><i class="fa-solid fa-file-arrow-down"></i><span>导出内置库</span></button>'
                + '<button type="button" class="st-chatu8-preset-box-item danger" ' + d('BuiltinDelete') + ' title="删掉你导入的内置库，回到插件自带的那份"><i class="fa-solid fa-trash"></i><span>删除内置库</span></button>'
                + '</div></div>'
                + '<div class="st-chatu8-preset-box-group">'
                + '<span class="st-chatu8-preset-box-group-label">维护</span>'
                + '<div class="st-chatu8-preset-box-grid">'
                + '<button type="button" class="st-chatu8-preset-box-item" ' + d('Reload') + ' title="按下面选的来源重新载入内置库，并把删掉的 / 改过的 / 自己新增的条目全部还原"><i class="fa-solid fa-rotate"></i><span>重载内置库</span></button>'
                + '</div>'
                + '<div class="st-chatu8-field-col" style="margin-top:8px">'
                + '<label>内置库来源</label>'
                + '<select class="st-chatu8-select" ' + d('BuiltinSrc') + '>'
                + '<option value="remote">远程资料库（按清单下载，带进度）</option>'
                + '<option value="custom">我导入的内置库</option>'
                + '</select>'
                + '<div class="dna-hint" ' + d('BuiltinSrcHint') + '>点「重载内置库」才会按这里选的来源重新载入。</div>'
                + '</div></div>'
                + '<div class="st-chatu8-preset-box-group">'
                + '<span class="st-chatu8-preset-box-group-label">危险操作</span>'
                + '<div class="st-chatu8-preset-box-grid">'
                + '<button type="button" class="st-chatu8-preset-box-item danger" ' + d('LibWipe') + ' title="把当前库的全部分类和条目一次清空（想找回来点「重载内置库」）"><i class="fa-solid fa-broom"></i><span>清空全部</span></button>'
                + '</div></div>'
                + '</div></div>'
                + '<input type="file" accept=".json,application/json" style="display:none" ' + d('BuiltinFile') + '>'
                + '</div>')
            : '')
        + '</div></div>'
        + '<div class="dna-actions">'
        + '<button class="st-chatu8-btn" ' + d('SelAll') + '>全选搜索结果</button>'
        + '<button class="st-chatu8-btn" ' + d('SelNone') + '>取消全选</button>'
        + (!C.atlas ? ('<button class="st-chatu8-btn" ' + d('Reload') + '><i class="fa-solid fa-rotate"></i>' + C.reloadLabel + '</button>') : '')
        + '</div>'
        + '<div class="dna-list" ' + d('List') + '></div>'
        + '<div class="dna-pager-box" ' + d('Pager') + '></div>'
        + '<div class="st-chatu8-field-col"><label>额外要求（可留空）</label>'
        + '<textarea class="st-chatu8-textarea" ' + d('Req') + ' rows="3" placeholder="' + C.reqPh + '"></textarea></div>'
        + '<div class="dna-actions">'
        + '<button class="st-chatu8-btn" ' + d('Run') + '><i class="fa-solid fa-wand-magic-sparkles"></i>生成 DNA</button>'
        + '<button class="st-chatu8-btn dna-btn-abort" ' + d('Abort') + ' disabled><i class="fa-solid fa-stop"></i>中断请求</button>'
        + '</div>'
        + '<div class="dna-kv" ' + d('Info') + '></div>'
        + '<input type="file" accept=".json,application/json" ' + d('File') + ' style="display:none">'
        + '</div>';
    const test = '<div class="st-chatu8-settings-section">'
        + '<h3><i class="fa-solid fa-flask"></i> 测试工具</h3>'
        + '<div class="dna-actions">'
        + '<button class="st-chatu8-btn" ' + d('TestPreview') + '><i class="fa-solid fa-eye"></i>① 只组装（不请求）</button>'
        + '<button class="st-chatu8-btn" ' + d('TestLLM') + '><i class="fa-solid fa-paper-plane"></i>② 组装 + 发测试请求</button>'
        + '<button class="st-chatu8-btn" ' + d('TestClear') + '>清空</button>'
        + '</div>'
        + '<div class="st-chatu8-field-col"><label>要发出去的 messages</label>'
        + '<textarea class="st-chatu8-textarea dna-mono" ' + d('TestPrompt') + ' rows="10" readonly></textarea></div>'
        + '<div class="st-chatu8-field-col"><label>AI 回复</label>'
        + '<textarea class="st-chatu8-textarea dna-mono" ' + d('TestResult') + ' rows="8" readonly></textarea></div>'
        + '</div>';
    /* 同人资料库页里额外挂一块「世界书生成」：读当前角色卡的世界书，搜索 / 编辑条目 / 勾选生成 */
    const w = (n) => 'data-dna="ranobewb' + n + '"';
    const foldWb = tag + 'Wbgen';
    const wbgen = C.wbGen ? ('<div class="st-chatu8-settings-section dna-fold" data-fold="' + foldWb + '">'
        + '<div class="dna-sec-head dna-fold-head"><h3><i class="fa-solid fa-book-open"></i> 世界书生成 <span class="dna-count" ' + w('Count') + '>0</span></h3>'
        + '<div class="dna-sec-actions">'
        + '<button class="st-chatu8-btn" ' + w('Reload') + '><i class="fa-solid fa-rotate"></i>重新读取世界书</button>'
        + '<button type="button" class="dna-fold-btn" data-fold-btn="' + foldWb + '" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>'
        + '</div></div>'
        + '<div class="dna-status-row"><span class="dna-badge" ' + w('Source') + '>—</span></div>'
        + '<div class="dna-hint dna-hint-inline">读的是当前角色卡的世界书。'
        + '点条目右边的「编辑」可以改标题 / 关键词 / 正文，改动只保存在插件里，不会改动世界书文件。</div>'
        + '<div class="st-chatu8-field"><label>搜索条目</label>'
        + '<input type="text" class="st-chatu8-text-input" ' + w('Search') + ' placeholder="条目标题 / 关键词 / 内容"></div>'
        + '<div class="dna-actions">'
        + '<button class="st-chatu8-btn" ' + w('SelAll') + '>全选搜索结果</button>'
        + '<button class="st-chatu8-btn" ' + w('SelNone') + '>取消全选</button>'
        + '</div>'
        + '<div class="dna-list" ' + w('List') + '></div>'
        + '<div class="dna-pager-box" ' + w('Pager') + '></div>'
        + '<div class="st-chatu8-field-col"><label>额外要求（可留空）</label>'
        + '<textarea class="st-chatu8-textarea" ' + w('Req') + ' rows="3" placeholder="例如：这次只写新出场的角色"></textarea></div>'
        + '<div class="dna-actions">'
        + '<button class="st-chatu8-btn" ' + w('Run') + '><i class="fa-solid fa-wand-magic-sparkles"></i>按所选世界书条目生成 DNA</button>'
        + '<button class="st-chatu8-btn dna-btn-abort" ' + w('Abort') + ' disabled><i class="fa-solid fa-stop"></i>中断请求</button>'
        + '</div>'
        + '<div class="dna-kv" ' + w('Info') + '></div>'
        + '</div>') : '';
    /* 同人资料库页：AI 回复下面按顺序先放 LLM 配置、上下文预设（与手动生成同一套 UI） */
    const cards = C.profileCards ? (profileCardHtml(tag) + '\n' + presetCardHtml(tag, { boxTitle: '同人库预设操作' })) : '';
    return '<div class="dna-panel" data-dna-panel="' + tag + '">' + reply + cards + head + wbgen + test + '</div>';
}

const PANEL_HTML = `
<div id="dna-tab" class="dna-wrap">

  <!-- 状态条 -->
  <div class="st-chatu8-settings-section dna-status-section">
    <div class="dna-notice-bar">
      <button type="button" class="dna-notice-btn" data-dna="noticeBtn" title="查看档案库公告">
        <i class="fa-solid fa-bullhorn"></i>
        <span class="dna-notice-btn-txt">公告 · 档案库在插件区开帖了，求个赞</span>
        <span class="dna-notice-dot" style="display:none"></span>
      </button>
    </div>
    <div class="dna-sec-head">
      <h3><i class="fa-solid fa-dna"></i> 档案库</h3>
      <div class="dna-sec-actions">
        <span class="dna-author-mark">漠漠君</span>
        <button class="st-chatu8-btn" data-dna="scanNow"><i class="fa-solid fa-bolt"></i><span data-dna="scanLabel">立即记录</span></button>
        <button class="st-chatu8-btn dna-btn-abort" data-dna="abortScan" disabled><i class="fa-solid fa-stop"></i>中断请求</button>
        <a class="st-chatu8-btn dna-help-btn" data-dna="helpLink"
           href="https://docs.qq.com/doc/DQ1RrTGtkZWpGUU5B"
           target="_blank" rel="noopener noreferrer"
           title="打开档案库使用说明"><i class="fa-solid fa-book-open"></i>使用说明</a>
      </div>
    </div>
    <div class="dna-status-row">
      <span class="dna-dot"></span>
      <span data-dna="status">空闲</span>
      <span class="dna-sep">·</span>
      <span data-dna="autoState">自动记录已开启</span>
    </div>
    <div class="dna-countdown" data-dna="cdRow" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;font-size:0.9rem;">
      <span style="display:inline-flex;align-items:center;gap:6px;opacity:0.85;"><i class="fa-solid fa-hourglass-half"></i>楼层倒计时</span>
      <span data-dna="cdNum" style="min-width:26px;text-align:center;font-weight:700;font-size:1.05rem;line-height:1.4;padding:1px 8px;border-radius:6px;background:rgba(128,128,128,0.18);">0</span>
      <span data-dna="cdHint" style="font-size:0.82rem;opacity:0.8;">—</span>
    </div>
  </div>

  <!-- 子板块 -->
  <div class="st-chatu8-sub-nav dna-sub-nav" data-dna="subtabs">
    <a href="#" class="st-chatu8-sub-nav-link active" data-dna-tab="arch"><i class="fa-solid fa-box-archive"></i> 档案库</a>
    <a href="#" class="st-chatu8-sub-nav-link" data-dna-tab="auto"><i class="fa-solid fa-robot"></i> 自动生成</a>
    <a href="#" class="st-chatu8-sub-nav-link" data-dna-tab="batch"><i class="fa-solid fa-list-check"></i> 批量重做</a>
    <a href="#" class="st-chatu8-sub-nav-link" data-dna-tab="gen"><i class="fa-solid fa-wand-magic-sparkles"></i> 手动生成</a>
    <a href="#" class="st-chatu8-sub-nav-link" data-dna-tab="ranobe"><i class="fa-solid fa-users-viewfinder"></i> 同人资料库</a>
    <a href="#" class="st-chatu8-sub-nav-link" data-dna-tab="send"><i class="fa-solid fa-share-nodes"></i> 发送数据</a>
    <a href="#" class="st-chatu8-sub-nav-link" data-dna-tab="photo"><i class="fa-solid fa-camera-retro"></i> 角色照片</a>
    <a href="#" class="st-chatu8-sub-nav-link" data-dna-tab="tools"><i class="fa-solid fa-paper-plane"></i> 发送 &amp; 日志</a>
    <a href="#" class="st-chatu8-sub-nav-link" data-dna-tab="settings"><i class="fa-solid fa-sliders"></i> 设置</a>
  </div>

  <!-- ============ 档案库：只管存角色档案 ============ -->
  <div class="dna-panel active" data-dna-panel="arch">

    <div class="st-chatu8-settings-section">
      <div class="dna-sec-head">
        <h3><i class="fa-solid fa-box-archive"></i> 档案库 <span class="dna-count" data-dna="count">0</span></h3>
        <div class="dna-sec-actions">
          <button class="st-chatu8-btn" data-dna="lockAll" title="把本库所有档案锁上，AI 一条都改不了"><i class="fa-solid fa-lock"></i>全部锁定</button>
          <button class="st-chatu8-btn" data-dna="unlockAll" title="把本库所有锁解开"><i class="fa-solid fa-lock-open"></i>全部解锁</button>
          <button class="st-chatu8-btn" data-dna="export"><i class="fa-solid fa-file-export"></i>导出 JSON</button>
          <button class="st-chatu8-btn" data-dna="import"><i class="fa-solid fa-file-import"></i>导入 JSON</button>
          <button class="st-chatu8-btn danger" data-dna="clearAll"><i class="fa-solid fa-trash"></i>清空本库</button>
        </div>
      </div>
      <div class="dna-status-row">
        <span class="dna-badge" data-dna="cardLabel">—</span>
        <span class="dna-badge" data-dna="lockCount">未锁定</span>
      </div>
      <div class="st-chatu8-field">
        <label>搜索档案</label>
        <input type="text" class="st-chatu8-text-input" data-dna="search" placeholder="角色名 / 别称">
      </div>
      <div class="dna-split dna-split-solo">
        <div class="dna-list" data-dna="list"></div>
        <div class="dna-detail" data-dna="detail" style="display:none"></div>
      </div>
      <input type="file" accept=".json,application/json" data-dna="file" style="display:none">
    </div>

    <div class="st-chatu8-settings-section dna-fold" data-fold="archTpl">
      <div class="dna-fold-head">
        <h3><i class="fa-solid fa-clipboard-list"></i> 档案模板</h3>
        <button type="button" class="dna-fold-btn" data-fold-btn="archTpl" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>
      </div>
      
      <div class="st-chatu8-field">
        <label>当前模板（只对这张角色卡生效）</label>
        <div class="dna-tpl-row">
          <select class="st-chatu8-select" data-dna="tplSelect"></select>
          <button type="button" class="st-chatu8-btn dna-tpl-lock" data-dna="tplLock" title="锁定：这张角色卡就固定用这份模板，随时可以再点开解锁"><i class="fa-solid fa-lock-open"></i><span>锁定</span></button>
        </div>
      </div>
      <div class="dna-status-row">
        <span class="dna-badge" data-dna="tplBadge">默认模板</span>
        
      </div>
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="tplNew"><i class="fa-solid fa-plus"></i>新建模板</button>
        <button class="st-chatu8-btn" data-dna="tplEdit"><i class="fa-solid fa-pen-to-square"></i>编辑模板</button>
        <button class="st-chatu8-btn" data-dna="tplExport"><i class="fa-solid fa-file-export"></i>导出模板</button>
        <button class="st-chatu8-btn" data-dna="tplImport"><i class="fa-solid fa-file-import"></i>导入模板</button>
        <button class="st-chatu8-btn" data-dna="tplDelete"><i class="fa-solid fa-trash"></i>删除这个模板</button>
        <button class="st-chatu8-btn" data-dna="tplReset"><i class="fa-solid fa-rotate-left"></i>恢复默认模板</button>
      </div>
      <div class="st-chatu8-field-col">
        <label>发送给 AI 的字段 <span class="dna-count" data-dna="sendFieldsCount">0 / 0</span></label>
        <div class="dna-sendfields" data-dna="sendFields"></div>
        <div class="dna-hint">勾上的才会跟着<b>「发送数据」</b>一起发出去。不勾的字段档案里照样留着，编辑器里照样能改，自动记录也照旧读全部字段。姓名不勾也没关系——档案块的标题本来就写着名字。外貌特征、当前衣着/装扮和四条生图串默认不发送（内容跟分部位 DNA / 服装重复，白占上下文），需要发就手动打开。</div>
      </div>
      <div class="st-chatu8-field-col">
        <label>当前模板内容（只读，点「编辑模板」改）</label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="tplPreview" rows="7" readonly></textarea>
      </div>
      <input type="file" accept=".json,application/json" data-dna="tplFile" style="display:none">
      
      
    </div>

    <div class="st-chatu8-settings-section dna-fold" data-fold="archBan">
      <div class="dna-fold-head">
        <h3><i class="fa-solid fa-ban"></i> 别称禁词 <span class="dna-count" data-dna="banCount">0</span></h3>
        <button type="button" class="dna-fold-btn" data-fold-btn="archBan" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>
      </div>
      <div class="dna-hint">这里列出的词<b>不会被录成别称</b>：它们说的是关系或职业（妈妈、老板、店长…），谁都能用，正文里一出现就会同时点亮好几个人。误杀的词点它右边的 × 删掉就行。</div>
      <div class="dna-ban-chips" data-dna="banChips"></div>
      <div class="dna-ban-add">
        <input type="text" class="st-chatu8-text-input" data-dna="banInput" placeholder="要禁的词，可用顿号或逗号一次加多个">
        <button class="st-chatu8-btn" data-dna="banAdd"><i class="fa-solid fa-plus"></i>添加</button>
      </div>
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="banEdit"><i class="fa-solid fa-pen-to-square"></i>编辑整份</button>
        <button class="st-chatu8-btn" data-dna="banExport"><i class="fa-solid fa-file-export"></i>导出禁词</button>
        <button class="st-chatu8-btn" data-dna="banImport"><i class="fa-solid fa-file-import"></i>导入禁词</button>
      </div>
      <input type="file" accept=".json,.txt,text/plain,application/json" data-dna="banFile" style="display:none">
    </div>
  </div>

  <!-- ============ 自动生成 ============ -->
  <div class="dna-panel" data-dna-panel="auto">

    <div class="st-chatu8-settings-section dna-fold" data-fold="libAI">
      <div class="dna-fold-head">
        <h3><i class="fa-solid fa-comment-dots"></i> AI 回复（实时）</h3>
        <button type="button" class="dna-fold-btn" data-fold-btn="libAI" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>
      </div>
      
      <div class="dna-status-row">
        <span class="dna-badge" data-dna="aiReplyLibState">待命</span>
        
      </div>
      <div class="st-chatu8-field-col">
        <textarea class="st-chatu8-textarea dna-mono" data-dna="aiReplyLib" rows="10" readonly placeholder="还没有内容。跑一次自动记录 / 手动生成，AI 正在写什么、写了多少，都会实时出现在这里。"></textarea>
        <div class="dna-hint dna-hint-inline"><button class="st-chatu8-btn dna-btn-sm" data-dna="aiReplyLibCopy"><i class="fa-regular fa-copy"></i>复制</button><button class="st-chatu8-btn dna-btn-sm" data-dna="aiReplyLibClear">清空</button></div>
      </div>
    </div>

    <div class="st-chatu8-settings-section dna-fold" data-fold="libLLM">
      <div class="dna-fold-head">
        <h3><i class="fa-solid fa-microchip"></i> LLM 配置</h3>
        <button type="button" class="dna-fold-btn" data-fold-btn="libLLM" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>
      </div>
      
      <div class="dna-channel-block" data-dna="channelBox"></div>
      <div class="st-chatu8-field" data-dna="profileRow">
        <label>使用哪份配置</label>
        <select class="st-chatu8-select" data-dna="profileSelect"></select>
      </div>
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="gotoLLM"><i class="fa-solid fa-arrow-right-to-bracket"></i>去 LLM 页签编辑</button>
        <button class="st-chatu8-btn dna-proxy-btn" data-dna="stProxy" title="开启后请求改走酒馆后端转发（可解决 Failed to fetch / 跨域问题）"><i class="fa-solid fa-server"></i><span data-dna="stProxyLabel">酒馆后端代理</span></button>
      </div>
      
    </div>

    <div class="st-chatu8-settings-section dna-fold" data-fold="libPreset">
      <div class="dna-fold-head">
        <h3><i class="fa-solid fa-layer-group"></i> 上下文预设</h3>
        <div class="dna-sec-actions">
          <button type="button" class="dna-fold-btn" data-fold-btn="libPreset" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>
        </div>
      </div>
      
      <div class="dna-status-row">
        <span class="dna-badge" data-dna="presetLabel">未导入</span>
        
      </div>
      <div class="st-chatu8-field">
        <label>用这份预设组装提示词</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="presetEnabled"><span class="st-chatu8-slider"></span></div>
      </div>
      <div class="st-chatu8-field">
        <label>把 system 消息合并到开头一条</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="presetMergeSystem"><span class="st-chatu8-slider"></span></div>
      </div>
      <div class="st-chatu8-field">
        <label>当前预设</label>
        <div class="st-chatu8-profile-controls">
          <select class="st-chatu8-select" data-dna="presetSelect"></select>
          <div class="st-chatu8-preset-box-wrapper">
            <button type="button" class="st-chatu8-icon-btn st-chatu8-preset-box-btn" title="预设操作收纳盒"><i class="fa-solid fa-table-cells"></i></button>
            <div class="st-chatu8-preset-box-dropdown">
              <div class="st-chatu8-preset-box-header">
                <span class="st-chatu8-preset-box-title"><i class="fa-solid fa-box-archive"></i> 档案库预设操作</span>
                <button type="button" class="st-chatu8-preset-box-close" title="关闭">&times;</button>
              </div>
              <div class="st-chatu8-preset-box-group">
                <span class="st-chatu8-preset-box-group-label">导入与导出</span>
                <div class="st-chatu8-preset-box-grid">
                  <button type="button" class="st-chatu8-preset-box-item" data-dna="presetSave" title="把当前这份预设存下来（顺带同步到智绘姬 LLM 页签的那份副本）"><i class="fa-solid fa-floppy-disk"></i><span>保存</span></button>
                  <button type="button" class="st-chatu8-preset-box-item" data-dna="presetImport" title="导入预设文件"><i class="fa-solid fa-file-import"></i><span>导入</span></button>
                  <button type="button" class="st-chatu8-preset-box-item" data-dna="presetExport" title="导出当前预设"><i class="fa-solid fa-file-export"></i><span>导出</span></button>
                </div>
              </div>
              <div class="st-chatu8-preset-box-group">
                <span class="st-chatu8-preset-box-group-label">管理</span>
                <div class="st-chatu8-preset-box-grid">
                  <button type="button" class="st-chatu8-preset-box-item" data-dna="presetRename" title="重命名预设"><i class="fa-solid fa-pen"></i><span>改名</span></button>
                  <button type="button" class="st-chatu8-preset-box-item" data-dna="presetReseed" title="把内置预设刷新成插件里的最新版本（自己导入 / 新建的预设不受影响）"><i class="fa-solid fa-rotate"></i><span>更新内置</span></button>
                </div>
              </div>
              <div class="st-chatu8-preset-box-group">
                <span class="st-chatu8-preset-box-group-label">危险操作</span>
                <div class="st-chatu8-preset-box-grid">
                  <button type="button" class="st-chatu8-preset-box-item danger" data-dna="presetRemove" title="删除预设"><i class="fa-solid fa-trash"></i><span>删除</span></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <input type="file" accept=".json,application/json" data-dna="presetFile" style="display:none">
      <div class="st-chatu8-field">
        <label>默认预设（新角色卡 / 没单独选过时用这份）</label>
        <div class="dna-actions">
          <button class="st-chatu8-btn dna-btn-sm" data-dna="presetSetDefault"><i class="fa-solid fa-star"></i>把当前预设设为默认</button>
          <span class="dna-badge" data-dna="presetDefaultLabel">默认：—</span>
        </div>
      </div>
      <div class="dna-kv" data-dna="presetInfo"></div>

      <div class="dna-entry-head">
        <span class="dna-entry-head-t">预设条目 <span class="dna-count" data-dna="presetEntryCount">0 / 0</span></span>
        <span class="dna-entry-tools">
          <button class="st-chatu8-btn dna-btn-sm" data-dna="presetAllOn">全开</button>
          <button class="st-chatu8-btn dna-btn-sm" data-dna="presetAllOff">全关</button>
        </span>
      </div>
      <div class="dna-entries" data-dna="presetEntries"></div>

    </div>

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-scissors"></i> 正则 &amp; 测试工具</h3>
      
      <div class="dna-kv" data-dna="regexInfo"></div>
      <div class="st-chatu8-field-col">
        <label>原始正文（粘一段想试的文本，留空则取最近 N 层 AI 回复）</label>
        <textarea class="st-chatu8-textarea" data-dna="testInput" rows="4" placeholder="留空 = 用最近 N 层 AI 回复的正文（不含玩家输入）"></textarea>
      </div>
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="testRegex"><i class="fa-solid fa-scissors"></i>① 只跑正则</button>
        <button class="st-chatu8-btn" data-dna="testAssemble"><i class="fa-solid fa-eye"></i>只组装（不请求）</button>
        <button class="st-chatu8-btn" data-dna="testLLM"><i class="fa-solid fa-paper-plane"></i>② 跑正则 + 发测试请求</button>
        <button class="st-chatu8-btn" data-dna="clearTest">清空</button>
      </div>
      <div class="st-chatu8-field-col">
        <label>正则后正文（这就是要发给 AI 的东西）</label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="testCleaned" rows="5" readonly></textarea>
      </div>
      <div class="st-chatu8-field-col">
        <label>组合提示词（真正发出去的 messages + tools）</label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="testPrompt" rows="5" readonly></textarea>
      </div>
      <div class="st-chatu8-field-col">
        <label>AI 回复</label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="testResult" rows="6" readonly></textarea>
      </div>
      
    </div>

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-clock-rotate-left"></i> 扫描与记录节奏</h3>
      
      <div class="st-chatu8-field">
        <label>每次扫描最近 N 层 AI 回复</label>
        <input type="number" min="1" max="300" class="st-chatu8-text-input" data-dna="scanDepth">
      </div>
      <div class="st-chatu8-field">
        <label>自动记录间隔（每 N 层）</label>
        <input type="number" min="1" max="50" class="st-chatu8-text-input" data-dna="autoEvery">
      </div>
      <div class="st-chatu8-field">
        <label>最新一层正文至少 N 字才记录（0 = 不限）</label>
        <input type="number" min="0" max="100000" step="100" class="st-chatu8-text-input" data-dna="autoMinChars">
      </div>
    </div>
  </div>

  <!-- ============ 手动生成 ============ -->
  <!-- ============ 批量重做：跟随档案库的角色档案，按当前模板分批重写 ============ -->
  <div class="dna-panel" data-dna-panel="batch">
    <div class="st-chatu8-settings-section">
      <div class="dna-batch-hero">
        <div class="dna-batch-hero-t">
          <h3><i class="fa-solid fa-list-check"></i> 批量重做</h3>
          <p>勾上不满意的角色，按<b>当前模板</b>整份重写：旧内容搬进新字段、缺的补全、四条串重新编译；新字段填满后旧字段会自动清掉。<br>列表跟随档案库的分组与顺序。</p>
        </div>
        <span class="dna-badge dna-batch-count" data-dna="batchCount"></span>
      </div>

      <div class="dna-batch-tools">
        <div class="dna-batch-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" class="st-chatu8-text-input" data-dna="batchSearch" placeholder="搜名字 / 别称 / 同人标签">
          <button type="button" class="dna-batch-clear" data-dna="batchClear" title="清空筛选"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="dna-batch-sel">
          <button type="button" class="st-chatu8-btn dna-btn-sm" data-dna="batchAll"><i class="fa-solid fa-check-double"></i> 全选这批</button>
          <button type="button" class="st-chatu8-btn dna-btn-sm" data-dna="batchInvert"><i class="fa-solid fa-right-left"></i> 反选</button>
          <button type="button" class="st-chatu8-btn dna-btn-sm" data-dna="batchNone"><i class="fa-solid fa-eraser"></i> 清空勾选</button>
        </div>
      </div>

      <div class="dna-batch-step">
        <span class="dna-batch-step-lb">每轮送</span>
        <span class="dna-batch-num">
          <button type="button" class="dna-batch-num-btn" data-batch-step="-1" title="少一个"><i class="fa-solid fa-minus"></i></button>
          <b class="dna-batch-num-v" data-dna="batchMaxNum">5</b>
          <button type="button" class="dna-batch-num-btn" data-batch-step="1" title="多一个"><i class="fa-solid fa-plus"></i></button>
        </span>
        <span class="dna-batch-step-lb">个</span>
        <span class="dna-batch-quick">
          <button type="button" data-batch-quick="3">3</button>
          <button type="button" data-batch-quick="5">5</button>
          <button type="button" data-batch-quick="10">10</button>
          <button type="button" class="is-wide" data-batch-quick="all">一轮跑完</button>
        </span>
      </div>

      <div class="dna-list dna-batch-list" data-dna="batchList"></div>
      <div class="dna-batch-empty" data-dna="batchEmpty" style="display:none"><i class="fa-solid fa-inbox"></i><span data-dna="batchEmptyTxt"></span></div>

      <div class="dna-actions dna-batch-act">
        <button type="button" class="st-chatu8-btn dna-batch-go" data-dna="batchRun"><i class="fa-solid fa-wand-magic-sparkles"></i><span data-dna="batchRunLabel">开始批量重做</span></button>
        <button type="button" class="st-chatu8-btn dna-btn-abort" data-dna="batchAbort" disabled><i class="fa-solid fa-stop"></i> 中断</button>
      </div>
      <div class="dna-batch-prog" data-dna="batchProg"></div>
    </div>

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-flask"></i> 测试工具</h3>
      <p class="dna-batch-note">拿当前勾选的角色试组装，确认预设和字段对不对再正式跑。测试<b>不会写档案</b>。</p>
      <div class="dna-actions">
        <button type="button" class="st-chatu8-btn" data-dna="batchTestPreview"><i class="fa-solid fa-eye"></i>① 只组装（不请求）</button>
        <button type="button" class="st-chatu8-btn" data-dna="batchTestRun"><i class="fa-solid fa-paper-plane"></i>② 组装 + 发测试请求</button>
        <button type="button" class="st-chatu8-btn" data-dna="batchTestClear">清空</button>
      </div>
      <div class="st-chatu8-field-col">
        <label>组合提示词（真正发出去的 messages + tools）</label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="batchTestPrompt" rows="8" readonly placeholder="点「① 只组装」看看这一轮到底发什么给 AI。"></textarea>
      </div>
      <div class="st-chatu8-field-col">
        <label>测试结果（只看不存）</label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="batchTestResult" rows="8" readonly placeholder="点「② 组装 + 发测试请求」，AI 返回的原文显示在这里，不会写进档案库。"></textarea>
        <div class="dna-hint dna-hint-inline" data-dna="batchTestHint"></div>
      </div>
    </div>

    <div class="st-chatu8-settings-section dna-fold" data-fold="batchAI">
      <div class="dna-fold-head">
        <h3><i class="fa-solid fa-comment-dots"></i> AI 回复（实时）</h3>
        <button type="button" class="dna-fold-btn" data-fold-btn="batchAI" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>
      </div>
      <div class="dna-status-row">
        <span class="dna-badge" data-dna="aiReplyBatchState">待命</span>
        <span class="dna-hint" data-dna="aiReplyBatchMeta"></span>
      </div>
      <div class="st-chatu8-field-col">
        <textarea class="st-chatu8-textarea dna-mono" data-dna="aiReplyBatch" rows="10" readonly placeholder="还没有内容。跑一批重做，AI 正在写什么、写了多少，都会实时出现在这里。"></textarea>
        <div class="dna-hint dna-hint-inline"><button class="st-chatu8-btn dna-btn-sm" data-dna="aiReplyBatchCopy"><i class="fa-regular fa-copy"></i>复制</button><button class="st-chatu8-btn dna-btn-sm" data-dna="aiReplyBatchClear">清空</button></div>
      </div>
    </div>

    ${presetCardHtml('batch', { boxTitle: '批量重做预设操作' })}
    ${profileCardHtml('batch')}
  </div>

  <div class="dna-panel" data-dna-panel="gen">

    <div class="st-chatu8-settings-section dna-fold" data-fold="genAI">
      <div class="dna-fold-head">
        <h3><i class="fa-solid fa-comment-dots"></i> AI 回复（实时）</h3>
        <button type="button" class="dna-fold-btn" data-fold-btn="genAI" title="收起 / 展开这块"><i class="fa-solid fa-chevron-up"></i></button>
      </div>
      
      <div class="dna-status-row">
        <span class="dna-badge" data-dna="aiReplyGenState">待命</span>
        
      </div>
      <div class="st-chatu8-field-col">
        <textarea class="st-chatu8-textarea dna-mono" data-dna="aiReplyGen" rows="10" readonly placeholder="还没有内容。点一次「按…生成 DNA」，AI 正在写什么、写了多少，都会实时出现在这里。"></textarea>
        <div class="dna-hint dna-hint-inline"><button class="st-chatu8-btn dna-btn-sm" data-dna="aiReplyGenCopy"><i class="fa-regular fa-copy"></i>复制</button><button class="st-chatu8-btn dna-btn-sm" data-dna="aiReplyGenClear">清空</button></div>
      </div>
    </div>

    ${profileCardHtml('gen')}

    ${presetCardHtml('gen', { boxTitle: '手动生成预设操作' })}

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-book-open"></i> ① 按世界书条目生成</h3>
      <div class="st-chatu8-field">
        <label>世界书来源</label>
        <select class="st-chatu8-select" data-dna="genSource">
          <option value="st">酒馆世界书（书 + 条目）</option>
          <option value="chatu8">智绘姬世界书（条目列表）</option>
        </select>
      </div>
      <div class="st-chatu8-field" data-dna="genBookToolsRow">
        <label>跟随角色卡的主世界书</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="genBookFollowCard"><span class="st-chatu8-slider"></span></div>
      </div>
      <div class="dna-inline-row" data-dna="genBookRow">
        <select class="st-chatu8-select" data-dna="genBook"></select>
        <button class="st-chatu8-btn" data-dna="genReload"><i class="fa-solid fa-rotate"></i>重新读取</button>
      </div>
      
      <div class="dna-fold" data-fold="genEntryPick">
        <div class="dna-entry-head dna-fold-head">
          <span class="dna-entry-head-t">世界书条目 <span class="dna-count" data-dna="genEntryCount">0 / 0</span></span>
          <span class="dna-entry-tools">
            <button type="button" class="dna-fold-btn" data-fold-btn="genEntryPick" title="收起 / 展开条目列表"><i class="fa-solid fa-chevron-up"></i></button>
            <input type="text" class="st-chatu8-text-input dna-search" data-dna="genEntrySearch" placeholder="搜条目…">
            <button class="st-chatu8-btn dna-btn-sm" data-dna="genEntryAll">全选</button>
            <button class="st-chatu8-btn dna-btn-sm" data-dna="genEntryNone">全不选</button>
          </span>
        </div>
        <div class="dna-entries" data-dna="genEntryList"></div>
        <div class="dna-pager-box" data-dna="genEntryPager"></div>
      </div>
      
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="genRunWorld"><i class="fa-solid fa-wand-magic-sparkles"></i>按世界书生成 DNA</button>
        <button class="st-chatu8-btn dna-btn-abort" data-dna="genAbortWorld" disabled><i class="fa-solid fa-stop"></i>中断请求</button>
      </div>
    </div>

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-user-pen"></i> ② 按角色生成</h3>
      <div class="dna-entry-head">
        <span class="dna-entry-head-t">角色（智绘姬「角色管理」）<span class="dna-count" data-dna="genCharCount">0 / 0</span></span>
        <span class="dna-entry-tools">
          <input type="text" class="st-chatu8-text-input dna-search" data-dna="genCharSearch" placeholder="搜角色…">
          <button class="st-chatu8-btn dna-btn-sm" data-dna="genCharAll">全选</button>
          <button class="st-chatu8-btn dna-btn-sm" data-dna="genCharNone">全不选</button>
        </span>
      </div>
      <div class="dna-entries dna-entries-sm" data-dna="genCharList"></div>
      <div class="dna-inline-row">
        <input type="text" class="st-chatu8-text-input" data-dna="genExtraName" placeholder="角色管理里没有的角色，可以在这里手动加名字">
        <button class="st-chatu8-btn" data-dna="genExtraAdd"><i class="fa-solid fa-plus"></i>加入</button>
      </div>
      <div class="dna-chips" data-dna="genExtraList"></div>
      
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="genRunChars"><i class="fa-solid fa-wand-magic-sparkles"></i>按角色生成 DNA</button>
        <button class="st-chatu8-btn dna-btn-abort" data-dna="genAbortChars" disabled><i class="fa-solid fa-stop"></i>中断请求</button>
      </div>
    </div>

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-layer-group"></i> 组合生成（世界书 + 角色 + 服装）</h3>
      <div class="dna-entry-head">
        <span class="dna-entry-head-t">③ 服装（智绘姬「服装」）<span class="dna-count" data-dna="genOutfitCount">0 / 0</span></span>
        <span class="dna-entry-tools">
          <input type="text" class="st-chatu8-text-input dna-search" data-dna="genOutfitSearch" placeholder="搜服装…">
          <button class="st-chatu8-btn dna-btn-sm" data-dna="genOutfitAll">全选</button>
          <button class="st-chatu8-btn dna-btn-sm" data-dna="genOutfitNone">全不选</button>
        </span>
      </div>
      <div class="dna-entries dna-entries-sm" data-dna="genOutfitList"></div>
      
      
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="genRunMix"><i class="fa-solid fa-wand-magic-sparkles"></i>组合生成 DNA</button>
        <button class="st-chatu8-btn dna-btn-abort" data-dna="genAbortMix" disabled><i class="fa-solid fa-stop"></i>中断请求</button>
      </div>
    </div>

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-file-import"></i> ④ 按导入文本生成</h3>
      
      <div class="dna-actions">
        <input type="file" accept=".txt,text/plain" data-dna="genTxtFile" style="display:none">
        <button class="st-chatu8-btn" data-dna="genTxtPick"><i class="fa-solid fa-folder-open"></i>选择 txt 文件</button>
        <button class="st-chatu8-btn" data-dna="genTxtClearFile"><i class="fa-solid fa-xmark"></i>移除</button>
      </div>
      
      <div class="st-chatu8-field-col">
        <label>文本内容（导入后可以在这里改，改完直接按改过的生成）</label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="genTxtContent" rows="10" placeholder="点「选择 txt 文件」导入；也可以直接把内容粘到这里。"></textarea>
      </div>
      
      <div class="st-chatu8-field">
        <label>分段生成tokens上限（0 = 不分段）</label>
        <input type="number" min="0" max="200000" step="500" class="st-chatu8-text-input" data-dna="genTxtChunk">
      </div>
      
      <div class="dna-inline-row">
        <select class="st-chatu8-select" data-dna="genTxtPart"></select>
        <button class="st-chatu8-btn" data-dna="genTxtResplit"><i class="fa-solid fa-scissors"></i>重新分段</button>
      </div>
      
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="genRunText"><i class="fa-solid fa-wand-magic-sparkles"></i>按文本生成 DNA</button>
        <button class="st-chatu8-btn dna-btn-abort" data-dna="genAbortText" disabled><i class="fa-solid fa-stop"></i>中断请求</button>
      </div>
    </div>

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-comment-dots"></i> 额外要求</h3>
      <div class="st-chatu8-field-col">
        <label>额外要求（两条线共用，可留空）</label>
        <textarea class="st-chatu8-textarea" data-dna="genInstruction" rows="3" placeholder="例如：只写主要角色，配角不要；或者重点写服装"></textarea>
      </div>
      <div class="dna-actions">
        <button class="st-chatu8-btn danger" data-dna="genClear">清空全部选择</button>
      </div>
      <div class="dna-kv" data-dna="genInfo"></div>
    </div>

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-flask"></i> 测试工具</h3>
      
      <div class="st-chatu8-field">
        <label>测试哪条线</label>
        <select class="st-chatu8-select" data-dna="genTestMode">
          <option value="world">① 按世界书条目生成</option>
          <option value="chars">② 按角色生成</option>
          <option value="text">④ 按导入文本生成</option>
          <option value="mix">组合生成（世界书 + 角色 + 服装）</option>
        </select>
      </div>
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="genTestPreview"><i class="fa-solid fa-eye"></i>① 只组装（不请求）</button>
        <button class="st-chatu8-btn" data-dna="genTestLLM"><i class="fa-solid fa-paper-plane"></i>② 组装 + 发测试请求</button>
        <button class="st-chatu8-btn" data-dna="genClearTest">清空</button>
      </div>
      <div class="st-chatu8-field-col">
        <label>组合提示词（真正发出去的 messages + tools）</label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="genTestPrompt" rows="8" readonly></textarea>
      </div>
      <div class="st-chatu8-field-col">
        <label>AI 回复</label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="genTestResult" rows="8" readonly></textarea>
      </div>
      
    </div>
  </div>

  ${libPanelHtml('ranobe', {
    title: '同人库',
    icon: 'fa-solid fa-users-viewfinder',
    searchPh: '名字 / 别名 / 作品 / 标签',
    atlas: true,
    reqPh: '例如：只写勾选到的人；出生地不写',
    wbGen: true,
    profileCards: true,
    resetTip: '清掉所有改动，回到插件自带的那份同人库',
    reloadLabel: '重新载入内置库'
  })}

  <!-- ============ 角色照片：拿档案里的角色生成图片 ============ -->
  <div class="dna-panel" data-dna-panel="photo">
    <div class="st-chatu8-settings-section">
      <div class="dna-sec-head">
        <h3><i class="fa-solid fa-camera-retro"></i> 角色照片 <span class="dna-count" data-dna="photoCount">0</span></h3>
      </div>
      <div class="st-chatu8-field">
        <label>选角色</label>
        <select class="st-chatu8-select" data-dna="photoChar"></select>
      </div>
      <div class="st-chatu8-field-col">
        <label>用档案里的哪些内容</label>
        <div class="dna-sendfields" data-dna="photoPick"></div>
      </div>
      <div class="st-chatu8-field-col">
        <label>生图提示词（可以自己改）</label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="photoPrompt" rows="5" placeholder="选一个角色，这里会自动填上他的外貌串 / 服装串"></textarea>
        <div class="dna-hint dna-hint-inline">
          <button class="st-chatu8-btn dna-btn-sm" data-dna="photoRefill"><i class="fa-solid fa-rotate"></i>按档案重新填写</button>
          <button class="st-chatu8-btn dna-btn-sm" data-dna="photoClear">清空</button>
        </div>
      </div>
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="photoGen"><i class="fa-solid fa-wand-magic-sparkles"></i>生成图片</button>
        <button class="st-chatu8-btn" data-dna="photoSave" disabled><i class="fa-solid fa-download"></i>保存这张</button>
      </div>
      <div class="dna-kv" data-dna="photoInfo">还没生成</div>
      <div class="dna-photo-wrap">
        <div class="dna-photo-empty" data-dna="photoEmpty"><i class="fa-solid fa-image"></i><span>还没有图片</span></div>
        <img data-dna="photoImg" alt="" style="display:none">
      </div>
    </div>
  </div>

  <!-- ============ 发送数据：挑世界书条目 → 【世界书数据】 ============ -->
  <div class="dna-panel" data-dna-panel="send">
    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-share-nodes"></i> 发送数据</h3>

      <div class="dna-actions">
        <button class="st-chatu8-btn dna-proxy-btn" data-dna="sendWbOn" title="关掉后即使勾了世界书条目也不发送（勾选会保留）"><i class="fa-solid fa-share-nodes"></i><span data-dna="sendWbOnLabel">发送世界书数据</span></button>
      </div>

      <div class="st-chatu8-field">
        <label>世界书来源</label>
        <select class="st-chatu8-select" data-dna="sendSource">
          <option value="st">酒馆世界书（书 + 条目）</option>
          <option value="chatu8">智绘姬世界书（条目列表）</option>
        </select>
      </div>
      <div class="st-chatu8-field-col" data-dna="sendBookRow">
        <label>世界书（可多选）<span class="dna-count" data-dna="sendBookCount">0 本</span></label>
        <div class="dna-inline-row dna-send-tools">
          <input type="text" class="st-chatu8-text-input dna-search" data-dna="sendBookSearch" placeholder="搜世界书…">
        </div>
        <div class="dna-send-bookbtns">
          <button class="st-chatu8-btn" data-dna="sendBookAll" title="列表里的世界书全部选上">全选</button>
          <button class="st-chatu8-btn" data-dna="sendBookNone" title="一本书都不选，勾选的条目也一起清掉">取消全选</button>
          <button class="st-chatu8-btn" data-dna="sendBookFollow" title="清掉手动选择，改成跟着当前角色卡的主世界书">跟随</button>
          <button class="st-chatu8-btn" data-dna="sendReload" title="重新读一遍世界书和条目（在酒馆里改过之后用）">重新读取</button>
        </div>
        <div class="dna-entries" data-dna="sendBookList"></div>
      </div>

      <div class="dna-entry-head">
        <span class="dna-entry-head-t">世界书条目 <span class="dna-count" data-dna="sendEntryCount">0 / 0</span> <span class="dna-badge" data-dna="sendEntryScope" style="display:none"></span></span>
        <span class="dna-entry-tools">
          <input type="text" class="st-chatu8-text-input dna-search" data-dna="sendEntrySearch" placeholder="搜条目…">
          <button class="st-chatu8-btn dna-btn-sm" data-dna="sendEntryAllAlways" title="把上面筛出来的条目全设成常驻（每次都发）">全选常驻</button>
          <button class="st-chatu8-btn dna-btn-sm" data-dna="sendEntryAllFilter" title="把上面筛出来的条目全设成触发（正文出现才发）">全选触发</button>
          <button class="st-chatu8-btn dna-btn-sm" data-dna="sendEntryNone" title="全部取消，一条都不发">全不选</button>
        </span>
      </div>
      <div class="dna-entries" data-dna="sendEntryList"></div>

      <div class="st-chatu8-field-col">
        <label>世界书数据 <span class="dna-count" data-dna="sendDataCount">0 字</span></label>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="sendDataPreview" rows="8" readonly></textarea>
      </div>

      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="sendClear"><i class="fa-solid fa-eraser"></i>清空勾选</button>
      </div>

      <div class="st-chatu8-field-col">
        <label>禁词表 <span class="dna-count" data-dna="sendBanCount"></span></label>
        <div class="dna-hint">「触发发送」判定时，正文里出现这些词不算命中。下面是<b>完整的列表</b>——内置的那份已经展开好了，你可以随手删掉不要的、添上自己需要的，用逗号、顿号、空格或换行分开都行（少于 2 个字的会被忽略）。改坏了点「恢复内置默认」就能还原。</div>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="sendBanWords" rows="7"></textarea>
        <div class="dna-actions">
          <button class="st-chatu8-btn dna-btn-sm" data-dna="sendBanSave"><i class="fa-solid fa-floppy-disk"></i>保存禁词</button>
          <button class="st-chatu8-btn dna-btn-sm" data-dna="sendBanReset" title="丢掉你改过的，还原成内置那份"><i class="fa-solid fa-rotate-left"></i>恢复内置默认</button>
        </div>
      </div>

      <div class="st-chatu8-field-col">
        <label>条目禁用表 <span class="dna-count" data-dna="sendEntryBanCount"></span></label>
        <div class="dna-hint">条目<b>名称</b>里带这些词的，不管常驻还是触发，一律不发送。记忆插件批量建的条目用得上（比如填 <code>tavernDB</code> 就能挡掉 tavernDB-ACU-001 这类）；不区分大小写。</div>
        <textarea class="st-chatu8-textarea dna-mono" data-dna="sendEntryBan" rows="3" placeholder="比如：tavernDB-ACU、记忆库"></textarea>
        <div class="dna-actions">
          <button class="st-chatu8-btn dna-btn-sm" data-dna="sendEntryBanSave"><i class="fa-solid fa-floppy-disk"></i>保存禁用词</button>
          <button class="st-chatu8-btn dna-btn-sm" data-dna="sendEntryBanReset"><i class="fa-solid fa-eraser"></i>清空</button>
        </div>
      </div>
    </div>
  </div>

  <!-- ============ 发送 & 日志 ============ -->
  <div class="dna-panel" data-dna-panel="tools">
    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-paper-plane"></i> 发送数据</h3>
      
      <div class="st-chatu8-field">
        <label>发送 DNA</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="sendEnabled"><span class="st-chatu8-slider"></span></div>
      </div>
      
    </div>

    <div class="st-chatu8-settings-section">
      <div class="dna-sec-head">
        <h3><i class="fa-solid fa-clipboard-list"></i> 日志</h3>
        <div class="dna-sec-actions">
          <button class="st-chatu8-btn" data-dna="clearLog"><i class="fa-solid fa-eraser"></i>清空日志</button>
        </div>
      </div>
      <div class="dna-log" data-dna="log"></div>
      <div class="dna-reqbreak" data-dna="reqBreak"></div>
    </div>
  </div>

  <!-- ============ 设置 ============ -->
  <div class="dna-panel" data-dna-panel="settings">
    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-gear"></i> 运行</h3>
      <div class="st-chatu8-field">
        <label>启用插件</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="enabled"><span class="st-chatu8-slider"></span></div>
      </div>
      <div class="st-chatu8-field">
        <label>自动记录</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="autoScan"><span class="st-chatu8-slider"></span></div>
      </div>
      <div class="st-chatu8-field">
        <label>档案按什么分库</label>
        <select class="st-chatu8-select" data-dna="followMode">
          <option value="global">全局共用一份（所有角色卡、所有存档都一样）</option>
          <option value="card">跟随角色卡（同一张角色卡的存档共用一份）</option>
          <option value="chat">跟随角色卡存档（每个存档各一份）</option>
        </select>
      </div>
      <div class="st-chatu8-field">
        <label>AI自动更新档案库</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="updateExisting"><span class="st-chatu8-slider"></span></div>
      </div>
      
      <div class="st-chatu8-field">
        <label>完成后弹提示</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="notify"><span class="st-chatu8-slider"></span></div>
      </div>
      <div class="st-chatu8-field">
        <label>流式输出（实时显示 AI 写的字，只影响档案库）</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="libStream"><span class="st-chatu8-slider"></span></div>
      </div>
      <div class="st-chatu8-field">
        <label>AI 回复上限（token，0 = 不设上限）</label>
        <input type="number" min="0" max="200000" step="1000" class="st-chatu8-text-input" data-dna="replyMaxTokens">
      </div>
      
      <div class="st-chatu8-field">
        <label>自动重试次数（0 = 不重试）</label>
        <input type="number" min="0" max="5" step="1" class="st-chatu8-text-input" data-dna="retryCount">
      </div>
      
      <div class="st-chatu8-field">
        <label>正文先过智绘姬正则</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="useRegex"><span class="st-chatu8-slider"></span></div>
      </div>
      <div class="st-chatu8-field">
        <label>界面</label>
        <select class="st-chatu8-select" data-dna="uiMode"><option value="auto">自动检测</option><option value="desktop">一直用电脑版</option><option value="mobile">一直用手机版</option></select>
      </div>
      
    </div>

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-wrench"></i> Tool 与末尾消息</h3>
      
      <div class="st-chatu8-field">
        <label>启用自定义 Tool</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="breakTool"><span class="st-chatu8-slider"></span></div>
      </div>
      <div class="st-chatu8-field">
        <label>启用末尾多 Role 消息</label>
        <div class="st-chatu8-toggle"><input type="checkbox" data-dna="breakTail"><span class="st-chatu8-slider"></span></div>
      </div>
    </div>

    <div class="st-chatu8-settings-section">
      <h3><i class="fa-solid fa-floppy-disk"></i> 保存</h3>
      
      <div class="dna-actions">
        <button class="st-chatu8-btn" data-dna="saveAll"><i class="fa-solid fa-floppy-disk"></i>保存设置</button>
        
      </div>
    </div>

    <!-- ===== 版本与更新 ===== -->
    <div class="st-chatu8-settings-section dna-update-section">
      <div class="dna-sec-head">
        <h3><i class="fa-solid fa-code-branch"></i> 版本与更新 <span class="dna-update-dot" data-dna="updDot" style="display:none"></span></h3>
        <div class="dna-sec-actions">
          <button class="st-chatu8-btn" data-dna="checkUpdate"><i class="fa-solid fa-rotate"></i><span data-dna="checkLabel">检查更新</span></button>
          <button class="st-chatu8-btn dna-btn-update" data-dna="doUpdate" style="display:none"><i class="fa-solid fa-cloud-arrow-down"></i>立即更新</button>
        </div>
      </div>
      <div class="dna-status-row">
        <span class="dna-badge" data-dna="curVer">当前 v4.1.3</span>
        <span class="dna-badge" data-dna="newVer" style="display:none"></span>
      </div>
      <div class="dna-update-note" data-dna="updNote" style="font-size:.85rem;opacity:.78;margin-top:8px;line-height:1.7;"></div>

      <div class="dna-log-wrap">
        <button type="button" class="dna-log-toggle open" data-dna="logToggle">
          <i class="fa-solid fa-clock-rotate-left"></i><span>更新日志</span>
          <i class="fa-solid fa-chevron-down dna-log-arrow"></i>
        </button>
        <div class="dna-log-list" data-dna="logList"></div>
      </div>
    </div>

  </div>

</div>
`;

/* ============================ 手动生成：世界书 + 角色 → DNA ============================ */
/* 世界书支持两种来源：
   ① 酒馆世界书（书 → 条目），走 ST 自己的 /api/worldinfo/get，只读不改
   ② 智绘姬世界书（worldBookList，一条一段文本）                                    */

let genEntriesCache = [];   // 当前来源下能选的全部条目
let genCharsCache = [];     // 智绘姬「角色管理」里的角色预设
let genOutfitsCache = [];   // 智绘姬「服装」里的服装预设

/* 酒馆世界书名列表（只读，不动任何数据） */
async function stWorldNames() {
    /* 首选 ST 自己的世界书列表接口 */
    try {
        const res = await fetch('/api/worldinfo/list', {
            method: 'POST',
            headers: getRequestHeaders(),
            body: JSON.stringify({}),
            cache: 'no-cache'
        });
        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length) {
                const names = data.map((x) => String((x && (x.file_id || x.name)) || '').trim()).filter(Boolean);
                if (names.length) return names;
            }
        }
    } catch (e) { /* 落到下面的兜底 */ }
    /* 兜底：直接问 ST 的 world-info 模块 */
    try {
        const mod = await import('../../../../scripts/world-info.js');
        if (mod && Array.isArray(mod.world_names)) return mod.world_names.slice();
    } catch (e) { /* 老版本路径不同就算了，界面会提示换来源 */ }
    return [];
}

/* 读一本酒馆世界书的全部条目 */
async function stWorldEntries(book) {
    const res = await fetch('/api/worldinfo/get', {
        method: 'POST',
        headers: getRequestHeaders(),
        body: JSON.stringify({ name: book }),
        cache: 'no-cache'
    });
    if (!res.ok) throw new Error('读取世界书失败：HTTP ' + res.status);
    const data = await res.json();
    const entries = (data && data.entries) || {};
    return Object.keys(entries).map((uid) => {
        const e = entries[uid] || {};
        const keys = Array.isArray(e.key) ? e.key.join('、') : String(e.key || '');
        const title = String(e.comment || keys || ('条目 ' + uid)).trim() || ('条目 ' + uid);
        return {
            key: book + '::' + uid,
            title,
            keywords: keys,
            content: String(e.content || ''),
            disabled: !!e.disable
        };
    }).filter((e) => e.content.trim());
}

/* 智绘姬世界书：{ 条目名: { content } } */
function chatu8WorldEntries() {
    let ch = null;
    try { ch = extension_settings[CHATU8]; } catch (e) { ch = null; }
    const list = (ch && ch.worldBookList && typeof ch.worldBookList === 'object') ? ch.worldBookList : {};
    return Object.keys(list).map((name) => ({
        key: name,
        title: name,
        keywords: '',
        content: String((list[name] && list[name].content) || '')
    })).filter((e) => e.content.trim());
}

/* 智绘姬「角色管理」里的角色预设 */
function chatu8CharPresets() {
    let ch = null;
    try { ch = extension_settings[CHATU8]; } catch (e) { ch = null; }
    const p = (ch && ch.characterPresets && typeof ch.characterPresets === 'object') ? ch.characterPresets : {};
    return Object.keys(p).map((key) => {
        const v = (p[key] && typeof p[key] === 'object') ? p[key] : {};
        const nm = String(v.nameCN || v.nameEN || key).trim() || key;
        return { key, name: nm, preset: v };
    });
}

/* 智绘姬「服装」里的服装预设：{ 服装名: { nameCN, nameEN, owner, upperBody, ... } } */
function chatu8OutfitPresets() {
    let ch = null;
    try { ch = extension_settings[CHATU8]; } catch (e) { ch = null; }
    const p = (ch && ch.outfitPresets && typeof ch.outfitPresets === 'object') ? ch.outfitPresets : {};
    return Object.keys(p).map((key) => {
        const v = (p[key] && typeof p[key] === 'object') ? p[key] : {};
        const owner = String(v.owner || '').trim();
        return { key, name: key, owner, text: outfitText(key, v) };
    });
}

const OUTFIT_FIELD_LABELS = {
    upperBody: '上半身', upperBodyBack: '上半身（背面）',
    fullBody: '全身', fullBodyBack: '全身（背面）',
    photoPrompt: '照片提示词'
};

/* 一套服装压成一段给模型看的资料 */
function outfitText(name, v) {
    const val = (v && typeof v === 'object') ? v : {};
    const owner = String(val.owner || '').trim();
    const lines = ['—— 服装「' + String(name || '') + '」' + (owner ? ('（归属：' + owner + '）') : '（没写归属人）') + ' ——'];
    for (const k of Object.keys(OUTFIT_FIELD_LABELS)) {
        const t = String(val[k] || '').trim();
        if (t) lines.push(OUTFIT_FIELD_LABELS[k] + '：' + t);
    }
    const extra = [];
    if (String(val.nameCN || '').trim()) extra.push('中文名：' + String(val.nameCN).trim());
    if (String(val.nameEN || '').trim()) extra.push('英文名：' + String(val.nameEN).trim());
    if (lines.length === 1 && extra.length) lines.push(extra.join(' / '));
    return lines.join('\n');
}

/* 角色预设字段的中文名（不认识的字段就不带标签直接列） */
const CHAR_FIELD_LABELS = {
    nameCN: '中文名', nameEN: '英文名',
    characterTraits: '角色特征', facialFeatures: '五官特征', facialFeaturesBack: '五官特征（背面）',
    upperBodySFW: '上半身', upperBodySFWBack: '上半身（背面）',
    fullBodySFW: '全身', fullBodySFWBack: '全身（背面）',
    upperBodyNSFW: '上半身（露骨）', upperBodyNSFWBack: '上半身（露骨·背面）',
    fullBodyNSFW: '全身（露骨）', fullBodyNSFWBack: '全身（露骨·背面）',
    negative: '负面词'
};
const CHAR_FIELD_SKIP = /token|prompt|photo|audio|media|schema|preview|thumb|url|path/i;

/* 把一个角色预设压成一段给模型看的设定摘要 */
function charBrief(v) {
    const lines = [];
    for (const k of Object.keys(CHAR_FIELD_LABELS)) {
        const t = String(v[k] || '').trim();
        if (t && k !== 'nameCN' && k !== 'nameEN') lines.push(CHAR_FIELD_LABELS[k] + '：' + t);
    }
    /* 服装预设：结构不确定，能认出来就带上 */
    const outfits = v.outfits || v.outfitPresets || null;
    if (outfits && typeof outfits === 'object') {
        const names = Object.keys(outfits).filter((n) => {
            const o = outfits[n];
            return o && (typeof o === 'string' || (typeof o === 'object' && Object.keys(o).length));
        });
        if (names.length) lines.push('已有服装：' + names.join('、'));
    }
    return lines.join('\n');
}

/* 条目行统一外观（手动生成里的三个列表 + 同人资料库那两块列表共用）：
   第一行 = 开关 + 名称 + 右侧小字，第二行 = 预览 + 调用方交给它的按钮。
   整条高度钉死 76px、文字单行省略号，跟「上下文预设」里的条目是同一套排版。
   按钮完全由调用方决定：不给就没有——这里不会自己加任何按钮。 */
/* 勾选 / 取消之后按行就地挪位置：勾中的移到最上面，取消的按 data-ord 回到原位。
   只移动现有节点、不重建列表 —— 列表几百行也不卡，滚动位置也不会跳。 */
function onTopRows(box) {
    if (!box || !box.children) return;
    const rows = [];
    const others = [];
    for (let i = 0; i < box.children.length; i++) {
        const el = box.children[i];
        if (el && el.getAttribute && el.hasAttribute('data-ord')) rows.push(el);
        else others.push(el);
    }
    if (!rows.length) return;
    const sorted = rows.slice().sort((a, b) => {
        const oa = a.classList && a.classList.contains('is-on') ? 0 : 1;
        const ob = b.classList && b.classList.contains('is-on') ? 0 : 1;
        if (oa !== ob) return oa - ob;
        return (Number(a.getAttribute('data-ord')) || 0) - (Number(b.getAttribute('data-ord')) || 0);
    });
    let same = true;
    for (let i = 0; i < rows.length; i++) {
        if (rows[i] !== sorted[i]) { same = false; break; }
    }
    if (same) return;
    const frag = document.createDocumentFragment();
    sorted.forEach((r) => frag.appendChild(r));
    others.forEach((r) => frag.appendChild(r));
    box.appendChild(frag);
}

/* 勾选的条目排到最上面。sort 是稳定排序，同一组里保持原本的顺序，
   所以取消勾选后它会自然回到原来的位置，不用记任何东西。
   只影响渲染，不动数据源（genEntriesCache / LIB_CACHE）。 */
function onFirst(list, isOn) {
    return list.slice().sort((a, b) => (isOn(b) ? 1 : 0) - (isOn(a) ? 1 : 0));
}

function dnaEntryRowHtml(o) {
    const ON = 'flex:0 0 auto';
    const LINE = 'display:flex;flex-direction:column;justify-content:center;gap:6px;height:76px;overflow:hidden;padding:6px 10px';
    const ROW = 'display:flex;align-items:center;gap:8px;min-width:0;width:100%';
    const NAME = 'flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;' +
        'font-weight:500;font-size:0.9rem;line-height:1.2;opacity:' + (o.on ? '1' : '.45');
    const META = 'flex:0 1 auto;max-width:38%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;' +
        'font-size:0.75rem;color:var(--st-chatu8-text-secondary, inherit);opacity:.7';
    const PV = 'flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;' +
        'font-size:0.82rem;color:var(--st-chatu8-text-secondary, inherit);opacity:' + (o.on ? '.85' : '.4');
    return '<div class="' + (o.boxClass || 'dna-entry-item') + (o.on ? ' is-on' : '') + '" style="padding:0"' + (o.boxAttr ? ' ' + o.boxAttr : '') + '>'
        + '<div class="dna-entry-line" style="' + LINE + '">'
        + '<div style="' + ROW + '">'
        + (o.noCb ? '' : ('<div class="st-chatu8-entry-toggle" style="' + ON + '" title="' + esc(o.toggleTitle || '选中 / 不选') + '">'
            + '<input type="checkbox"' + (o.on ? ' checked' : '') + (o.cbAttr ? ' ' + o.cbAttr : '') + '><span class="st-chatu8-slider"></span></div>'))
        + (o.badge ? '<span class="st-chatu8-entry-role-badge" style="flex:0 0 auto;background-color:' +
            (o.badgeColor || '#3b82f6') + '33;color:' + (o.badgeColor || '#3b82f6') + '">' + esc(o.badge) + '</span>' : '')
        + '<span class="' + (o.nameClass || 'dna-entry-name') + '" style="' + NAME + '" title="' + esc(o.title || '') + '">'
        + o.nameHtml + '</span>'
        + (o.meta ? '<span style="' + META + '">' + o.meta + '</span>' : '')
        + '</div>'
        + '<div style="' + ROW + '">'
        + '<span class="' + (o.pvClass || 'st-chatu8-entry-preview') + '" style="' + PV + '" title="' + esc(o.pvTitle || '') + '">'
        + (o.previewHtml || '') + '</span>'
        + (o.buttons || '')
        + '</div>'
        + '</div>'
        + '</div>';
}

/* ---------- 渲染：条目列表 ---------- */
/* 条目搜索用的匹配文本：标题 + 关键词 + 正文。
   正文动辄几千字，每次按键都对全部条目做一遍 toLowerCase 会把输入框拖顿，
   所以算一次挂在条目对象上。条目对象是运行时缓存（换书 / 换来源会重建），
   缓存跟着失效，不会读到旧内容。 */
function entryHay(e) {
    if (!e) return '';
    if (typeof e._hay === 'string') return e._hay;
    e._hay = ((e.title || '') + ' ' + (e.keywords || '') + ' ' + (e.content || '')).toLowerCase();
    return e._hay;
}

/* 只有正文命中时，补一小段命中上下文。
   标题和关键词都没沾上、纯粹靠正文搜出来的条目，如果只显示标题，
   用户会看着一堆毫不相干的条目莫名其妙。 */
function bodyHitSnippet(e, q) {
    if (!q) return '';
    const head = ((e.title || '') + ' ' + (e.keywords || '')).toLowerCase();
    if (head.indexOf(q) >= 0) return '';      /* 标题 / 关键词已经命中，不必再解释 */
    const c = String(e.content || '');
    const at = c.toLowerCase().indexOf(q);
    if (at < 0) return '';
    const from = Math.max(0, at - 14);
    const to = Math.min(c.length, at + q.length + 14);
    return (from > 0 ? '…' : '') + c.slice(from, to).replace(/\s+/g, ' ').trim() + (to < c.length ? '…' : '');
}

/* 世界书条目多的时候这里能上千条，而每条都是带勾选框和按钮的行，
   一次性铺满会把面板拖卡；所以按页渲染，一次只建 20 行的 DOM。
   页码只活在内存里（不写存档）：换世界书、改搜索词回第 1 页，
   勾选和保存正文都留在当前页，免得勾一条就被弹回开头。 */
const GEN_PAGE_SIZE = 20;
let genEntryPage = 1;

function renderGenEntries() {
    const box = document.querySelector('#dna-tab [data-dna="genEntryList"]');
    if (!box) return;
    const pager = document.querySelector('#dna-tab [data-dna="genEntryPager"]');
    const picked = new Set(S.genEntries || []);
    const sEl = document.querySelector('#dna-tab [data-dna="genEntrySearch"]');
    const q = String((sEl && sEl.value) || '').trim().toLowerCase();
    const list = onFirst(genEntriesCache.filter((e) => !q || entryHay(e).indexOf(q) >= 0),
        (e) => picked.has(e.key));
    /* 搜索结果变少时当前页可能已经不存在了，先夹回合法页再切 */
    const pages = Math.max(1, Math.ceil(list.length / GEN_PAGE_SIZE));
    const page = genEntryPage = Math.min(pages, Math.max(1, genEntryPage));
    const from = (page - 1) * GEN_PAGE_SIZE;
    if (pager) pager.innerHTML = pages > 1 ? libPagerHtml(page, pages, list.length, 'data-genpage') : '';
    if (!list.length) {
        box.innerHTML = '<div class="dna-entries-empty">' +
            (genEntriesCache.length ? '没有匹配的条目' : '这里没有可选的条目') + '</div>';
        renderGenInfo();
        return;
    }
    box.innerHTML = list.slice(from, from + GEN_PAGE_SIZE).map((e, i) => {
        /* ord 必须是「筛选后列表里的全局序号」，不能是页内下标：
           勾完之后 onTopRows 靠它把取消勾选的行按原顺序排回去。 */
        const ord = from + i;
        const on = picked.has(e.key);
        const genSnip = bodyHitSnippet(e, q);
        return dnaEntryRowHtml({
            on,
            boxAttr: 'data-genentry="' + esc(e.key) + '" data-ord="' + ord + '"',
            badge: '世界书',
            badgeColor: '#a855f7',
            toggleTitle: '选中这条词条一起发给 AI',
            title: (e.keywords || e.title) + (genSnip ? (' · 正文命中：' + genSnip) : ''),
            nameHtml: esc(e.title),
            meta: e.content.length + ' 字',
            pvTitle: e.keywords || '',
            previewHtml: esc(genSnip ? ('正文命中：' + genSnip) : (e.keywords || '（这条词条没有关键词）')),
            buttons: '<button type="button" class="dna-eye" data-genlook="' + esc(e.key) + '" title="看一眼这条的内容（可以改，也可以存回去）"><i class="fa-solid fa-eye"></i></button>'
        });
    }).join('');
    renderGenInfo();
}

/* ---------- 渲染：角色列表 ---------- */
function renderGenChars() {
    const box = document.querySelector('#dna-tab [data-dna="genCharList"]');
    if (!box) return;
    const picked = new Set(S.genChars || []);
    const sEl = document.querySelector('#dna-tab [data-dna="genCharSearch"]');
    const q = String((sEl && sEl.value) || '').trim().toLowerCase();
    const list = onFirst(genCharsCache.filter((c) => !q || (c.name + ' ' + c.key).toLowerCase().indexOf(q) >= 0),
        (c) => picked.has(c.key));
    if (!list.length) {
        box.innerHTML = '<div class="dna-entries-empty">' +
            (genCharsCache.length ? '没有匹配的角色' : '智绘姬「角色管理」里还没有角色预设') + '</div>';
        renderGenExtra();
        renderGenInfo();
        return;
    }
    box.innerHTML = list.map((c, ord) => {
        const on = picked.has(c.key);
        const brief = charBrief(c.preset);
        return dnaEntryRowHtml({
            on,
            boxAttr: 'data-genchar="' + esc(c.key) + '" data-ord="' + ord + '"',
            badge: '角色',
            badgeColor: '#3b82f6',
            toggleTitle: '选中这个角色一起发给 AI',
            title: brief.slice(0, 400),
            nameHtml: esc(c.name) + (c.key !== c.name ? '（' + esc(c.key) + '）' : ''),
            meta: brief.length ? (brief.length + ' 字设定') : '无设定',
            pvTitle: brief.slice(0, 400),
            previewHtml: esc(brief ? brief.replace(/\s+/g, ' ').slice(0, 200) : '（这个角色没有设定正文）')
        });
    }).join('');
    renderGenExtra();
    renderGenInfo();
}

/* ---------- 渲染：服装列表 ---------- */
function renderGenOutfits() {
    const box = document.querySelector('#dna-tab [data-dna="genOutfitList"]');
    if (!box) return;
    const picked = new Set(S.genOutfits || []);
    const sEl = document.querySelector('#dna-tab [data-dna="genOutfitSearch"]');
    const q = String((sEl && sEl.value) || '').trim().toLowerCase();
    const list = onFirst(genOutfitsCache.filter((o) => !q || (o.name + ' ' + o.owner).toLowerCase().indexOf(q) >= 0),
        (o) => picked.has(o.key));
    if (!list.length) {
        box.innerHTML = '<div class="dna-entries-empty">' +
            (genOutfitsCache.length ? '没有匹配的服装' : '智绘姬「服装」里还没有服装预设') + '</div>';
        renderGenInfo();
        return;
    }
    box.innerHTML = list.map((o, ord) => {
        const on = picked.has(o.key);
        return dnaEntryRowHtml({
            on,
            boxAttr: 'data-genoutfit="' + esc(o.key) + '" data-ord="' + ord + '"',
            badge: '服装',
            badgeColor: '#22c55e',
            toggleTitle: '选中这套服装一起发给 AI',
            title: o.text.slice(0, 400),
            nameHtml: esc(o.name) + (o.owner ? '（→ ' + esc(o.owner) + '）' : ''),
            meta: o.owner ? ('归属 ' + esc(o.owner)) : '没写归属',
            pvTitle: o.text.slice(0, 400),
            previewHtml: esc(String(o.text || '').replace(/\s+/g, ' ').slice(0, 200) || '（这套服装没有描述）')
        });
    }).join('');
    renderGenInfo();
}

function toggleGenOutfit(key, on) {
    const set = new Set(S.genOutfits || []);
    if (on) set.add(key); else set.delete(key);
    S.genOutfits = [...set];
    saveSettings(true);
    renderGenInfo();
}

function setAllGenOutfits(on) {
    const sEl = document.querySelector('#dna-tab [data-dna="genOutfitSearch"]');
    const q = String((sEl && sEl.value) || '').trim().toLowerCase();
    const list = genOutfitsCache.filter((o) => !q || (o.name + ' ' + o.owner).toLowerCase().indexOf(q) >= 0);
    const set = new Set(S.genOutfits || []);
    list.forEach((o) => { if (on) set.add(o.key); else set.delete(o.key); });
    S.genOutfits = [...set];
    saveSettings(true);
    renderGenOutfits();
}

/* ---------- 渲染：手动加的角色 ---------- */
function renderGenExtra() {
    const box = document.querySelector('#dna-tab [data-dna="genExtraList"]');
    if (!box) return;
    const list = S.genExtraChars || [];
    box.innerHTML = list.length
        ? list.map((n) => '<span class="dna-tag">' + esc(n) +
            '<button class="dna-tag-x" data-genextra="' + esc(n) + '" title="移除">×</button></span>').join('')
        : '';
}

/* ---------- 汇总：勾到了什么 ---------- */
function pickedGenEntries() {
    const picked = new Set(S.genEntries || []);
    return genEntriesCache.filter((e) => picked.has(e.key));
}

function pickedGenChars() {
    const picked = new Set(S.genChars || []);
    const out = genCharsCache.filter((c) => picked.has(c.key)).map((c) => ({ name: c.name, brief: charBrief(c.preset) }));
    for (const n of (S.genExtraChars || [])) {
        const nm = String(n || '').trim();
        if (!nm) continue;
        if (out.some((c) => c.name === nm)) continue;
        out.push({ name: nm, brief: '' });
    }
    return out;
}

function pickedGenOutfits() {
    const picked = new Set(S.genOutfits || []);
    return genOutfitsCache.filter((o) => picked.has(o.key));
}

function renderGenInfo() {
    const box = document.querySelector('#dna-tab [data-dna="genInfo"]');
    if (!box) return;
    const entries = pickedGenEntries();
    const chars = pickedGenChars();
    const outs = pickedGenOutfits();
    const oCnt = document.querySelector('#dna-tab [data-dna="genOutfitCount"]');
    if (oCnt) oCnt.textContent = outs.length + ' / ' + genOutfitsCache.length;
    const eCnt = document.querySelector('#dna-tab [data-dna="genEntryCount"]');
    if (eCnt) eCnt.textContent = entries.length + ' / ' + genEntriesCache.length;
    const cCnt = document.querySelector('#dna-tab [data-dna="genCharCount"]');
    if (cCnt) cCnt.textContent = chars.length + ' / ' + (genCharsCache.length + (S.genExtraChars || []).length);
    const chars2 = entries.reduce((n, e) => n + e.content.length, 0);
    const rows = [
        ['① 世界书', (S.genSource === 'chatu8' ? '智绘姬世界书' : ('酒馆世界书 · ' + (S.genBook || '未选')))
            + ' → ' + (entries.length ? ('已勾 ' + entries.length + ' 条 / ' + chars2 + ' 字') : '（还没勾）')],
        ['② 角色', chars.length ? ('已勾 ' + chars.length + ' 个：' + chars.map((c) => c.name).join('、')) : '（还没勾）'],
        ['③ 服装', outs.length ? ('已勾 ' + outs.length + ' 套：' + outs.map((o) => o.name + (o.owner ? '→' + o.owner : '')).join('、')) : '（还没勾）'],
        ['组装方式', (presetEnabledOf('gen') && presetEntries(undefined, 'gen').length) ? ('手动生成预设「' + activePresetName('gen') + '」') : '插件内置提示词'],
        ['LLM 配置', currentProfileName('gen') || '（没选）']
    ];
    if (chars2 > 40000) rows.push(['提醒', '世界书勾了 ' + chars2 + ' 字（超过 4 万），容易超出模型上下文，建议少勾几条']);
    /* 真正决定成败的是发出去的总量（含预设）。这里只做字符级粗估，不组装提示词，免得勾一下就卡。 */
    const presetTxt = (presetEnabledOf('gen') && presetEntries(undefined, 'gen').length)
        ? presetEntries(undefined, 'gen').map((e) => String(e.content || '')).join('\n') : '';
    const estTok = estimateTokens(presetTxt) + estimateTokens(entries.map((e) => e.content).join('\n')) + 2000;
    const txtLen = genTxtGet().length;
    if (txtLen) rows.push(['导入文本', (S.genTxtName || '(粘贴的内容)') + ' · ' + txtLen + ' 字']);
    rows.push(['请求规模', '约 ' + estTok + ' token（含预设）' + (estTok > 30000 ? ' · 偏大，可能超出模型上下文' : '')]);
    box.innerHTML = rows.map((r) =>
        '<div class="dna-kv-row"><span class="dna-kv-k">' + esc(r[0]) + '</span>' +
        '<span class="dna-kv-v">' + esc(String(r[1])) + '</span></div>'
    ).join('');
}

/* ---------- 导入的 txt ---------- */
/* 正文只放内存（几百 KB 塞 localStorage 会炸），持久化只存文件名。 */
let genTxtBody = '';

function genTxtGet() {
    const ta = document.querySelector('#dna-tab [data-dna="genTxtContent"]');
    if (ta && ta.value) return ta.value;
    return genTxtBody;
}

function genTxtHint(text) {
    const h = document.querySelector('#dna-tab [data-dna="genTxtHint"]');
    if (h) h.textContent = text || '';
}

function genTxtRefresh() {
    const body = genTxtGet();
    const name = S.genTxtName || '';
    if (!body) {
        genTxtHint(name ? ('文件「' + name + '」的内容是空的') : '还没导入文件。');
        return;
    }
    genTxtHint((name ? ('文件「' + name + '」· ') : '粘贴内容 · ') + body.length + ' 字'
        + (body.length > 100000 ? '（偏大，建议先删掉无关段落）' : ''));
}

/* 中文 txt 常见 UTF-8 和 GBK 两种，先按 UTF-8 解，出现大量乱码再退回 GBK */
async function readTxtFile(file) {
    const buf = await file.arrayBuffer();
    let txt = new TextDecoder('utf-8', { fatal: false }).decode(buf);
    const bad = (txt.match(/\uFFFD/g) || []).length;
    if (bad > 3) {
        try {
            const alt = new TextDecoder('gbk', { fatal: false }).decode(buf);
            if ((alt.match(/\uFFFD/g) || []).length < bad) txt = alt;
        } catch (e) { /* 浏览器不支持 gbk 就用 utf-8 的结果 */ }
    }
    return txt.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
}

async function onGenTxtPick() {
    const inp = document.querySelector('#dna-tab [data-dna="genTxtFile"]');
    if (inp) inp.click();
}

async function onGenTxtFileChosen(file) {
    if (!file) return;
    try {
        const txt = await readTxtFile(file);
        genTxtBody = txt;
        S.genTxtName = file.name || 'text.txt';
        saveSettings(true);
        const ta = document.querySelector('#dna-tab [data-dna="genTxtContent"]');
        if (ta) ta.value = txt;
        genTxtRefresh();
        S.genTxtPart = 0;
        genTxtRefreshSeg();
        log('导入文本「' + S.genTxtName + '」：' + txt.length + ' 字');
        toast('已导入 ' + txt.length + ' 字');
    } catch (e) {
        const msg = e && e.message ? e.message : String(e);
        genTxtHint('读取失败：' + msg);
        log('导入文本失败：' + msg, 'error');
    }
}

function onGenTxtClearFile() {
    genTxtBody = '';
    S.genTxtName = '';
    saveSettings(true);
    const ta = document.querySelector('#dna-tab [data-dna="genTxtContent"]');
    if (ta) ta.value = '';
    S.genTxtPart = 0;
    genTxtRefresh();
    genTxtRefreshSeg();
}

/* ---------- 组装「正文」：三条线各说各的 ---------- */
/* 'world' 只用世界书条目 / 'chars' 只用角色 / 'text' 只用导入的 txt /
   'mix' = 组合生成：世界书 / 角色 / 服装按勾选任意组合成一次请求
   （服装没有单独的 mode —— 它必须搭着世界书或角色一起走） */
const GEN_MODES = ['world', 'chars', 'text', 'mix'];
function genMode(mode) {
    const v = String(mode == null ? '' : mode);
    return GEN_MODES.indexOf(v) >= 0 ? v : 'world';
}

function buildGenText(mode, entries, chars, outs, txt) {
    const parts = [];
    const m = genMode(mode);
    const hasE = (m === 'world' || m === 'mix');
    const hasC = (m === 'chars' || m === 'mix');
    const hasO = (m === 'mix');
    if (m === 'text') {
        parts.push('【导入的文本资料】', String(txt || ''));
        parts.push('',
            '请从上面这份资料里，把出现的每一个具体人物各挑出来建一份 DNA 档案，一个都不许漏（泛称群体、地名、组织名不算人物）。',
            '资料里没写到的字段，按人物在文中表现出的气质和身份合理补全，不要留空、不要写“未知”。',
            '不要因为戏份少或只是提到一句就跳过某个具体人物，也不要额外编造资料里没有的人物。');
    } else {
        /* 三条线：勾了几条就拼几段，哪条没勾就整段不出现 */
        if (hasE && entries.length) {
            parts.push('【世界书资料】');
            for (const e of entries) parts.push('—— ' + e.title + ' ——\n' + e.content);
        }
        if (hasC && chars.length) {
            if (parts.length) parts.push('');
            parts.push('【要建档的角色】');
            for (const c of chars) parts.push('· ' + c.name + (c.brief ? '（设定见「角色卡设定」）' : '（没有设定，按名字和身份合理补全）'));
        }
        if (hasO && outs.length) {
            if (parts.length) parts.push('');
            parts.push('【服装资料】');
            for (const o of outs) parts.push(o.text);
        }
        parts.push('');
        if (m === 'chars' || (m === 'mix' && !entries.length && !outs.length)) {
            parts.push(
                '请为上面列出的每个角色各出一份 DNA 档案，依据「角色卡设定」里的资料写。',
                '设定里没写到的字段，按角色的气质和身份合理补全，不要留空、不要写“未知”。');
        } else if (m === 'mix') {
            parts.push(
                '请综合上面全部资料，为每一个出现的具体人物各出一份 DNA 档案，一个都不许漏（泛称群体、地名、组织名不算人物）。',
                '同一个人只出一份档案：世界书里的资料 + 角色卡设定 + 服装资料合并写，服装按「归属人」并进那个人的服装DNA。',
                '资料里没写到的字段，按世界观和人物气质合理补全，不要留空、不要写“未知”。',
                '不要额外编造资料里没有的人物——收录范围由用户勾选决定。');
        } else {
            parts.push(
                '请为上面这些条目里出现的每一个具体人物各出一份 DNA 档案，一个都不许漏（泛称群体、地名、组织名不算人物）。',
                '资料里没写到的字段，按这个世界观合理补全，不要留空、不要写“未知”。',
                '不要因为戏份少或只是配角就跳过某个具体人物，也不要额外编造条目里没有的人物——收录范围由用户勾选决定。');
        }
    }
    const extra = String(S.genInstruction || '').trim();
    if (extra) parts.push('', '【额外要求】', extra);
    return parts.join('\n');
}

/* mode: 'world' = 只用勾到的世界书条目；'chars' = 只用勾到的角色；'text' = 只用导入的 txt；
   'mix' = 组合生成（世界书 / 角色 / 服装按勾选组合） */
function buildGenPrompt(mode, txtOverride) {
    const m = genMode(mode);
    const entries = (m === 'world' || m === 'mix') ? pickedGenEntries() : [];
    const chars = (m === 'chars' || m === 'mix') ? pickedGenChars() : [];
    const outs = (m === 'mix') ? pickedGenOutfits() : [];
    /* txtOverride：分段生成时只喂这一段；不传就按当前选中的段（或不分段的全篇） */
    const txt = (m === 'text')
        ? (txtOverride === undefined ? genTxtSendText() : String(txtOverride || ''))
        : '';
    const text = buildGenText(m, entries, chars, outs, txt);
    const origins = chars.filter((c) => c.brief).map((c) => ({ name: c.name, content: c.brief }));
    /* 旧档案按本名从文本里找：导入的资料提到同一个角色也能命中已有档案 */
    const scanSrc = m === 'chars' ? chars.map((c) => c.name).join(' ') : (m === 'text' ? txt : text);
    const olds = S.updateExisting ? pickOldRecords(scanSrc, OLD_RECORD_BUDGET) : [];
    return { mode: m, entries, chars, outs, txt, text, origins, olds, prompt: buildRecordPrompt(text, { origins, olds }, 'gen') };
}

/* 这次到底喂了什么，写日志用 */
function genBrief(g) {
    const bits = [];
    if (g && g.entries && g.entries.length) {
        bits.push(g.entries.length + ' 条世界书条目 / ' + g.entries.reduce((n, e) => n + e.content.length, 0) + ' 字');
    }
    if (g && g.chars && g.chars.length) bits.push(g.chars.length + ' 个角色（' + g.chars.map((c) => c.name).join('、') + '）');
    if (g && g.outs && g.outs.length) bits.push(g.outs.length + ' 套服装（' + g.outs.map((o) => o.name + (o.owner ? '→' + o.owner : '')).join('、') + '）');
    if (g && String(g.txt || '').trim()) bits.push('导入文本 ' + String(g.txt || '').length + ' 字');
    return bits.join(' + ') || '（什么都没勾）';
}

/* ---------- 预览 ---------- */
const GEN_MODE_LABEL = { world: '按世界书生成', chars: '按角色生成', text: '按导入文本生成', mix: '组合生成' };

/* 组合生成合法性：返回空串＝能生成，否则是拦截原因。
   允许 ① / ② / ①+② / ①+③ / ②+③ / ①②③；只勾 ③ 服装不行（AI 不知道该把衣服记给谁）。 */
function mixBlockReason(g) {
    const e = (g && g.entries) ? g.entries.length : 0;
    const c = (g && g.chars) ? g.chars.length : 0;
    const o = (g && g.outs) ? g.outs.length : 0;
    if (!e && !c && !o) return '组合生成至少要勾一条线：① 世界书条目 或 ② 角色（服装得搭着它们走）。';
    if (o && !e && !c) return '③ 服装不能单独生成：再勾上 ① 世界书条目 或 ② 角色，这套衣服才知道该记到谁头上。';
    return '';
}

/* ---------- 手动生成的测试工具 ---------- */
/* 用当前勾选的世界书条目 / 角色组装一份请求，预览或试跑；结果只显示，不写档案 */
function genTestMode() {
    const sel = document.querySelector('#dna-tab [data-dna="genTestMode"]');
    const v = sel ? String(sel.value || '') : '';
    return genMode(v);
}

function genTestHint(text) {
    const h = document.querySelector('#dna-tab [data-dna="genTestHint"]');
    if (h) h.textContent = text || '';
}

function genTestFill(m, g) {
    const ta = document.querySelector('#dna-tab [data-dna="genTestPrompt"]');
    if (!ta) return;
    const msgs = normalizeMessages(g.prompt);
    ta.value = '【' + (GEN_MODE_LABEL[m] || GEN_MODE_LABEL.world) + '】\n\n'
        + msgs.map((x, i) => '【' + (i + 1) + ' · ' + x.role + '】\n' + x.content).join('\n\n');
}

function onGenTestPreview() {
    const m = genTestMode();
    const ta = document.querySelector('#dna-tab [data-dna="genTestPrompt"]');
    if (!ta) return;
    try {
        const g = buildGenPrompt(m);
        if (m === 'world' && !g.entries.length) { ta.value = '先在「① 按世界书条目生成」里勾至少一条条目。'; genTestHint(''); return; }
        if (m === 'chars' && !g.chars.length) { ta.value = '先在「② 按角色生成」里勾至少一个角色。'; genTestHint(''); return; }
        if (m === 'text' && !String(g.txt || '').trim()) { ta.value = '先在「④ 按导入文本生成」里导入一份 txt。'; genTestHint(''); return; }
        if (m === 'mix') { const r = mixBlockReason(g); if (r) { ta.value = r; genTestHint(''); return; } }
        genTestFill(m, g);
        const msgs = normalizeMessages(g.prompt);
        genTestHint('组装完成：' + msgs.length + ' 条 / ' + promptChars(g.prompt) + ' 字（没发请求、不花钱）');
        /* 摊开成一个窗口，一条条看清楚要发什么 */
        const usePreset = presetEnabledOf('gen') && presetEntries(undefined, 'gen').length > 0;
        openPromptPreview('只组装 · ' + (GEN_MODE_LABEL[m] || m), g.prompt,
            genBrief(g) + ' · ' + (usePreset ? ('预设「' + activePresetName('gen') + '」') : '插件内置 batchPrompt')
            + ' · ' + msgs.length + ' 条消息 / ' + promptChars(g.prompt) + ' 字（不发请求、不花钱）');
    } catch (e) {
        ta.value = '组装失败：' + (e && e.message ? e.message : e);
    }
}

async function onGenTestLLM() {
    if (scanning) { toast('上一轮还在跑，等它跑完'); return; }
    const m = genTestMode();
    const btn = document.querySelector('#dna-tab [data-dna="genTestLLM"]');
    const res = document.querySelector('#dna-tab [data-dna="genTestResult"]');
    if (scanning) { toast('上一轮还在跑，等它跑完'); return; }
    const old = btn ? btn.innerHTML : '';
    setBusy(true, '测试中…');
    if (btn) { btn.disabled = true; btn.textContent = '请求中…'; }
    if (res) res.value = '正在请求……';
    try {
        const g = buildGenPrompt(m);
        if (m === 'world' && !g.entries.length) { if (res) res.value = ''; genTestHint('先在「① 按世界书条目生成」里勾至少一条条目。'); return; }
        if (m === 'chars' && !g.chars.length) { if (res) res.value = ''; genTestHint('先在「② 按角色生成」里勾至少一个角色。'); return; }
        if (m === 'text' && !String(g.txt || '').trim()) { if (res) res.value = ''; genTestHint('先在「④ 按导入文本生成」里导入一份 txt。'); return; }
        if (m === 'mix') { const r = mixBlockReason(g); if (r) { if (res) res.value = ''; genTestHint(r); return; } }
        genTestFill(m, g);
        const api = resolveApi('gen');
        genTestHint('正在用 ' + api.source + ' · ' + api.model + ' 请求…（结果只显示，不写档案）');
        liveBegin('gen', '手动测试 · ' + (GEN_MODE_LABEL[m] || m));
        let reply;
        try {
            reply = await callSafe(g.prompt, buildRecordPrompt(clipText(g.text, 400), { origins: g.origins, olds: g.olds }, 'gen'),
                'gen', undefined, S.replyMaxTokens, (full) => liveDelta('gen', full));
            liveEnd('gen', reply);
        } catch (e) {
            liveEnd('gen', '', (e && e.message) || e);
            throw e;
        }
        if (res) res.value = reply;
        const n = promptChars(g.prompt);
        genTestHint('完成：prompt ' + n + ' 字 → 回复 ' + reply.length + ' 字（没写进档案库）');
        log('手动生成测试请求完成：' + api.model + ' · prompt ' + n + ' 字 → 回复 ' + reply.length + ' 字');
    } catch (e) {
        const msg = e && e.message ? e.message : String(e);
        if (res) res.value = '失败：' + msg;
        genTestHint('测试请求失败：' + msg);
        log('手动生成测试请求失败：' + msg, 'error');
    } finally {
        setBusy(false);
        if (btn) { btn.disabled = false; btn.innerHTML = old; }
    }
}

/* ---------- 生成 ---------- */
async function onGenDna(mode) {
    const m = genMode(mode);
    if (scanning) { toast('上一轮还在跑，等它跑完'); return; }
    if (!S.enabled) { toast('插件已停用，先打开「运行」里的启用插件'); return; }
    const jobs = buildGenJobs(m);
    if (m === 'chars') {
        if (!jobs.length || !jobs[0].g.chars.length) { toast('先在「② 按角色生成」里勾至少一个角色', 'error'); return; }
    } else if (m === 'mix') {
        const g0 = jobs.length ? jobs[0].g : null;
        const r = g0 ? mixBlockReason(g0) : '组合生成至少要勾一条线，再生成';
        if (r) { toast(r, 'error'); return; }
    } else if (m === 'text') {
        if (!String(genTxtGet() || '').trim()) { toast('先在「按导入文本生成」里导入一份 txt', 'error'); return; }
        if (!jobs.length) { toast('这个分段编号不存在，点「重新分段」再来', 'error'); return; }
    } else {
        if (!jobs.length || !jobs[0].g.entries.length) { toast('先在「按世界书条目生成」里勾至少一条条目', 'error'); return; }
    }
    /* 会分几段发就提前说清楚：每段都是一次独立请求，都算钱 */
    if (jobs.length > 1
        && !confirm('这次会分 ' + jobs.length + ' 段依次生成（共 ' + jobs.length + ' 次请求）。\n\n'
            + '想只发一段，就在「④ 按导入文本生成」的段下拉里挑一个。继续吗？')) return;

    setBusy(true, '生成中…');
    dnaBanner('DNA建档中', 'run');
    let created = 0, updated = 0, skipped = 0, locked = 0, failed = 0;
    let firstName = '', hadTruncation = false;
    try {
        const api = resolveApi('gen');
        const usePreset = presetEnabledOf('gen') && presetEntries(undefined, 'gen').length > 0;
        for (let ji = 0; ji < jobs.length; ji++) {
            if (abortedNow()) { log('已中断，剩下 ' + (jobs.length - ji) + ' 段没有发'); break; }
            const job = jobs[ji];
            const g = job.g;
            if (jobs.length > 1) log('—— 分段 ' + job.tag + ' ——');
            log('手动生成（' + (GEN_MODE_LABEL[m] || '') + '）：' + genBrief(g));
            log('使用 ' + api.source + ' · ' + api.model + '（手动生成）');
            logBreakthrough();
            log('提示词：' + (usePreset ? '手动生成预设「' + activePresetName('gen') + '」' : '插件内置 batchPrompt')
                + ' · ' + (GEN_MODE_LABEL[m] || '') + ' · ' + promptChars(g.prompt) + ' 字 / '
                + normalizeMessages(g.prompt).length + ' 条');
            /* 重试由「自动重试次数」统一管：第 1 次用精简正文，第 2 次换成内置提示词 */
            liveBegin('gen', '手动生成 · ' + (GEN_MODE_LABEL[m] || '') + (job.tag ? ' · ' + job.tag : ''));
            let raw;
            try {
                raw = await callSafe(
                    g.prompt,
                    buildRecordPrompt(clipText(g.text, 400), { origins: g.origins, olds: g.olds }, 'gen'),
                    'gen',
                    usePreset ? batchPrompt(g.text, { origins: g.origins, olds: g.olds }, !!archiveTransports.get(g.prompt)?.framed) : undefined,
                    S.replyMaxTokens,
                    (full) => liveDelta('gen', full)
                );
                liveEnd('gen', raw);
            } catch (e) {
                liveEnd('gen', '', (e && e.message) || e);
                throw e;
            }
            const list = parseProfileList(raw, g.prompt);
            if (lastProfileTruncated) hadTruncation = true;
            if (lastProfileTruncated) {
                appendAiReplyMeta('gen', '被截断，本轮不收录');
                dnaBanner('建档失败，此次记录被截断', 'err', 4200);
                if (jobs.length === 1) return;
                continue;
            }
            if (!list) {
                appendAiReplyMeta('gen', '解析失败，看原文');
                log('AI 返回无法解析：' + String(raw || '').slice(0, 300), 'error');
                toast('返回解析不了，看「AI 回复（实时）」', 'error');
                dnaBanner('建档失败，无法解析，可能是缺少解析需要的格式', 'err', 4600);
                if (jobs.length === 1) return;
                continue;
            }
            appendAiReplyMeta('gen', list.length + ' 份档案');
            log('AI 返回 ' + list.length + ' 份档案');

            const done = Object.create(null);
            const floorTag = '手动生成';
            for (const item of list) {
                const prof = normalizeProfile(item, item && item['姓名']);
                if (!prof || !String(prof['姓名'] || '').trim()) { failed++; continue; }
                const nm = String(prof['姓名']).trim();
                if (done[nm]) continue;
                done[nm] = 1;
                try {
                    const res = saveProfile(prof, floorTag);
                    if (res.split) log('「' + nm + '」一条里写了多种形态，自动拆成 ' + res.results.length + ' 条档案');
                    for (const one of res.results) {
                        if (one.r === 'created') { created++; log('新建「' + one.name + '」'); if (!firstName) firstName = one.name; }
                        else if (one.r === 'updated') { updated++; log('更新「' + one.name + '」'); if (!firstName) firstName = one.name; }
                        else if (one.r === 'locked') { locked++; log('「' + one.name + '」已锁定，AI 不改它'); }
                        else { skipped++; log('跳过「' + one.name + '」（已建档，且没开「AI自动更新档案库」）'); }
                    }
                } catch (e) {
                    failed++;
                    log('「' + nm + '」写入失败：' + (e && e.message ? e.message : e), 'error');
                }
            }
        }
        log('手动生成完成：新建 ' + created + ' · 更新 ' + updated + ' · 跳过 ' + skipped
            + (locked ? (' · 锁定跳过 ' + locked) : '') + ' · 失败 ' + failed);
        toast('生成完成：新建 ' + created + ' / 更新 ' + updated + (locked ? (' / 锁定跳过 ' + locked) : ''));
        renderList();
        if (created + updated > 0 && firstName) { selected = firstName; renderList(); }
        if (created + updated > 0) dnaBanner(hadTruncation ? '出现截断：该批回复未收录' : '建档成功', hadTruncation ? 'err' : 'ok', 2600);
    } catch (e) {
        const msg = e && e.message ? e.message : String(e);
        if (/已手动中断/.test(msg)) {
            log('手动生成已中断' + ((created + updated) ? ('：前面几段已经建档 ' + (created + updated) + ' 条，保留不动') : '，没写任何档案'));
            toast('已中断这次生成');
            dnaBanner('已中断', 'err', 2400);
        } else {
            log('手动生成失败：' + msg, 'error');
            toast('生成失败：' + msg, 'error');
            dnaBanner('建档失败', 'err', 3600);
        }
    } finally {
        setBusy(false);
        syncAbortBtns();
        renderGenInfo();
        if (dnaBannerKind === 'run') dnaBannerHide();
    }
}

/* ---------- 选择状态存取 ---------- */
function toggleGenEntry(key, on) {
    const set = new Set(S.genEntries || []);
    if (on) set.add(key); else set.delete(key);
    S.genEntries = [...set];
    saveSettings(true);
    renderGenInfo();
}

function toggleGenChar(key, on) {
    const set = new Set(S.genChars || []);
    if (on) set.add(key); else set.delete(key);
    S.genChars = [...set];
    saveSettings(true);
    renderGenInfo();
}

/* 批量设置：全选常驻 / 全选触发 / 全不选（只看当前搜出来的那些） */
function setAllGenEntries(on) {
    const sEl = document.querySelector('#dna-tab [data-dna="genEntrySearch"]');
    const q = String((sEl && sEl.value) || '').trim().toLowerCase();
    const list = genEntriesCache.filter((e) => !q || entryHay(e).indexOf(q) >= 0);
    const set = new Set(S.genEntries || []);
    list.forEach((e) => { if (on) set.add(e.key); else set.delete(e.key); });
    S.genEntries = [...set];
    saveSettings(true);
    renderGenEntries();
}

function setAllGenChars(on) {
    const sEl = document.querySelector('#dna-tab [data-dna="genCharSearch"]');
    const q = String((sEl && sEl.value) || '').trim().toLowerCase();
    const list = genCharsCache.filter((c) => !q || (c.name + ' ' + c.key).toLowerCase().indexOf(q) >= 0);
    const set = new Set(S.genChars || []);
    list.forEach((c) => { if (on) set.add(c.key); else set.delete(c.key); });
    S.genChars = [...set];
    saveSettings(true);
    renderGenChars();
}

/* ---------- 角色卡的主世界书 ---------- */
/* 角色卡编辑页里那个「主要世界书」。聊天自己绑了世界书时酒馆实际用的是聊天那本，
   取不到角色卡的就退回它。都没有就返回空串（保持手动选择）。 */
let genBookMissing = false;   /* 角色卡绑定的世界书不在酒馆列表里 */

function cardWorldBook() {
    try {
        const ctx = getContext();
        const ch = ctx && ctx.characters && ctx.characters[ctx.characterId];
        const w = ch && ((ch.data && ch.data.extensions && ch.data.extensions.world)
            || (ch.data && ch.data.world)
            || ch.world);
        if (w) return String(w).trim();
        const chatW = ctx && ctx.chatMetadata && ctx.chatMetadata.world_info;
        return chatW ? String(chatW).trim() : '';
    } catch (e) { return ''; }
}

function renderGenBookHint() {
    const hint = document.querySelector('#dna-tab [data-dna="genBookHint"]');
    if (!hint) return;
    if (S.genSource === 'chatu8') { hint.textContent = ''; return; }
    const book = cardWorldBook();
    if (!S.genBookFollowCard) {
        hint.textContent = book
            ? '跟随已关闭，用上面手动选的那本（当前角色卡绑定的是「' + book + '」）。'
            : '跟随已关闭，用上面手动选的那本。';
        return;
    }
    if (!book) { hint.textContent = '当前角色卡没绑定主世界书，保持手动选择。'; return; }
    if (genBookMissing) {
        hint.textContent = '角色卡绑定的是「' + book + '」，它不在酒馆世界书列表里，现在用的是「' + (S.genBook || '无') + '」。';
        return;
    }
    hint.textContent = '已跟随角色卡的主世界书「' + book + '」。想用别的书，直接在下面手动选，跟随会自动关掉。';
}

/* 进入角色卡时把世界书切到卡绑定的那本；返回 true 表示书变了，需要重新读取条目 */
async function followCardWorldBook() {
    const book = cardWorldBook();
    renderGenBookHint();
    if (!S.genBookFollowCard || S.genSource === 'chatu8' || !book) return false;
    if (S.genBook === book) return false;
    S.genBook = book;
    S.genEntries = [];      // 换书后条目 key 全变了，旧勾选作废
    saveSettings(true);
    return true;
}

/* ---------- 初始化 / 换来源 ---------- */
async function loadGenSource() {
    const isSt = S.genSource !== 'chatu8';
    const row = document.querySelector('#dna-tab [data-dna="genBookRow"]');
    if (row) row.style.display = isSt ? '' : 'none';
    const tools = document.querySelector('#dna-tab [data-dna="genBookToolsRow"]');
    if (tools) tools.style.display = isSt ? '' : 'none';
    renderGenBookHint();
    const box = document.querySelector('#dna-tab [data-dna="genEntryList"]');
    if (box) box.innerHTML = '<div class="dna-entries-empty">读取中…</div>';
    try {
        if (S.genSource === 'chatu8') {
            genEntriesCache = chatu8WorldEntries();
        } else {
            const names = await stWorldNames();
            const sel = document.querySelector('#dna-tab [data-dna="genBook"]');
            if (sel) {
                sel.innerHTML = names.length
                    ? names.map((n) => '<option value="' + esc(n) + '">' + esc(n) + '</option>').join('')
                    : '<option value="">（酒馆里还没有世界书）</option>';
                const want = S.genBookFollowCard ? cardWorldBook() : '';
                genBookMissing = !!(want && names.indexOf(want) < 0);
                if (S.genBook && names.indexOf(S.genBook) >= 0) sel.value = S.genBook;
                else { S.genBook = names[0] || ''; if (S.genBook) sel.value = S.genBook; }
                renderGenBookHint();
            }
            genEntriesCache = S.genBook ? await stWorldEntries(S.genBook) : [];
        }
    } catch (e) {
        genEntriesCache = [];
        if (box) box.innerHTML = '<div class="dna-entries-empty">读取失败：' + esc(e && e.message ? e.message : e) + '</div>';
        renderGenInfo();
        return;
    }
    genCharsCache = chatu8CharPresets();
    genOutfitsCache = chatu8OutfitPresets();
    genEntryPage = 1;   /* 数据源整个换了，留在旧页码会是一片空白 */
    renderGenEntries();
    renderGenChars();
    renderGenOutfits();
    renderGenInfo();
}

/* ============================ 发送数据：挑世界书条目 → 【世界书数据】 ============================ */
/* 这一页的勾选和「手动生成 → 按世界书条目生成」完全独立，各自缓存、各存各的。
   而且勾选按「档案库分库键」分开存（S.sendSel），
   A 角色卡 / A 存档勾的条目不会跑到 B 那边去，跟档案库分库口径一致。 */
let sendEntriesCache = [];

/* 老版本是全局一份（S.sendBook / S.sendEntries）。第一次用到这一页时迁进当前分库，
   只迁一次；迁完就清空那两个字段，以后完全按 sendSel 走。 */
let sendLegacyMigrated = false;
function migrateSendSelOnce() {
    if (sendLegacyMigrated) return;
    sendLegacyMigrated = true;
    const legacyEntries = Array.isArray(S.sendEntries) ? S.sendEntries.filter(Boolean) : [];
    const legacyBook = typeof S.sendBook === 'string' ? S.sendBook : '';
    if (!legacyEntries.length && !legacyBook) return;
    const k = cardKey();
    if (!S.sendSel || typeof S.sendSel !== 'object') S.sendSel = {};
    const cur = (S.sendSel[k] && typeof S.sendSel[k] === 'object') ? S.sendSel[k] : { books: [], focus: '', entries: [] };
    const books = Array.isArray(cur.books) ? cur.books.slice() : (cur.book ? [cur.book] : []);
    if (!books.length && legacyBook) books.push(legacyBook);
    const oldEntries = (Array.isArray(cur.entries) && cur.entries.length) ? cur.entries : legacyEntries.slice();
    const oldAlways = Array.isArray(cur.always) ? cur.always : [];
    S.sendSel[k] = {
        books,
        focus: (typeof cur.focus === 'string' && books.indexOf(cur.focus) >= 0) ? cur.focus : '',
        always: oldAlways.length ? oldAlways : oldEntries.slice(),
        filter: Array.isArray(cur.filter) ? cur.filter : [],
        live: (cur.live && typeof cur.live === 'object') ? cur.live : {}
    };
    S.sendEntries = [];
    S.sendBook = '';
    saveSettings(true);
    log('已把「发送数据」原有的勾选迁到当前库「' + cardLabel() + '」（以后各角色卡 / 存档分开存）');
}

/* 当前分库的选择：books = 手动挑的世界书（可多本），focus = 条目区只看哪一本（'' = 全部），
   entries = 勾上的条目 key（带书名，形如「书A::3」）。没记录过就是空的。 */
function sendSelOf(key) {
    migrateSendSelOnce();
    const k = key || cardKey();
    const all = (S.sendSel && typeof S.sendSel === 'object') ? S.sendSel : {};
    const cur = all[k];
    if (cur && typeof cur === 'object') {
        /* 老版本是单本（book）；现在多本（books）+ 当前筛哪本（focus）。
           老数据进来就当成「只选了那一本」，勾选原样留着 */
        let books = Array.isArray(cur.books) ? cur.books.filter((x) => typeof x === 'string' && x) : [];
        if (!books.length && typeof cur.book === 'string' && cur.book) books = [cur.book];
        const focus = (typeof cur.focus === 'string' && books.indexOf(cur.focus) >= 0) ? cur.focus : '';
        /* entries 是老字段，一律折进常驻，保证老存档仍然「勾了就发」 */
        let always = Array.isArray(cur.always) ? cur.always : [];
        let filter = Array.isArray(cur.filter) ? cur.filter : [];
        if (!always.length && !filter.length && Array.isArray(cur.entries)) always = cur.entries.slice();
        const aSet = new Set(always);
        filter = filter.filter((x) => !aSet.has(x));
        const live = {};
        if (cur.live && typeof cur.live === 'object' && !Array.isArray(cur.live)) {
            for (const lb of Object.keys(cur.live)) {
                const m = cur.live[lb];
                if (m === 'always' || m === 'filter') live[lb] = m;
            }
        }
        return { books, focus, always, filter, live };
    }
    return { books: [], focus: '', always: [], filter: [], live: {} };
}

/* 常驻发送：每次请求都发 */
function sendAlwaysNow() { return sendSelOf().always; }
/* 触发发送：正文里出现这条的关键词才发 */
function sendFilterNow() { return sendSelOf().filter; }
/* 勾选的全部条目（两组并集）。计数、全选、预览都按这个来。 */
function sendEntriesNow() {
    const st = sendSelOf();
    return Array.from(new Set(st.always.concat(st.filter)));
}
/* 某条现在是什么模式：'always' / 'filter' / ''（没勾） */
function sendModeOf(key) {
    const st = sendSelOf();
    if (st.always.indexOf(key) >= 0) return 'always';
    if (st.filter.indexOf(key) >= 0) return 'filter';
    return '';
}
/* 把一条设成常驻 / 触发 / 不发送。两种勾选互斥。 */
function setSendEntryMode(key, mode) {
    const st = sendSelOf();
    const always = st.always.filter((k) => k !== key);
    const filter = st.filter.filter((k) => k !== key);
    if (mode === 'always') always.push(key);
    else if (mode === 'filter') filter.push(key);
    saveSendSel({ always, filter });
}

function saveSendSel(patch) {
    const k = cardKey();
    const cur = sendSelOf(k);
    const p = patch || {};
    const books = Array.isArray(p.books)
        ? p.books.filter((x) => typeof x === 'string' && x)
        : cur.books;
    let focus = (typeof p.focus === 'string') ? p.focus : cur.focus;
    if (books.indexOf(focus) < 0) focus = '';
    if (!S.sendSel || typeof S.sendSel !== 'object') S.sendSel = {};
    let always = Array.isArray(p.always) ? p.always.filter((x) => typeof x === 'string' && x) : cur.always.slice();
    let filter = Array.isArray(p.filter) ? p.filter.filter((x) => typeof x === 'string' && x) : cur.filter.slice();
    /* 老调用点只传 entries（语义是「全部勾上的」）：整份替换常驻，触发清空 */
    if (Array.isArray(p.entries) && !Array.isArray(p.always) && !Array.isArray(p.filter)) {
        always = p.entries.filter((x) => typeof x === 'string' && x);
        filter = [];
    }
    const aSet = new Set(always);
    filter = filter.filter((x) => !aSet.has(x));
    let live = (cur.live && typeof cur.live === 'object') ? Object.assign({}, cur.live) : {};
    if (p.live && typeof p.live === 'object') {
        live = {};
        for (const lb of Object.keys(p.live)) {
            const m = p.live[lb];
            if (m === 'always' || m === 'filter') live[lb] = m;
        }
    }
    S.sendSel[k] = { books, focus, always, filter, live };
    saveSettings(true);
}

/* 该读哪几本世界书：手动选过就用选中的那几本；没手动选过优先角色卡自己的主世界书，
   最后才退到列表第一本。跟智绘姬一样：选了几本就并着读。 */
function sendBooksTarget(names) {
    const list = Array.isArray(names) ? names : [];
    const picked = sendSelOf().books.filter((b) => list.indexOf(b) >= 0);
    if (picked.length) return { books: picked, follow: false };
    const card = cardWorldBook();
    if (card && list.indexOf(card) >= 0) return { books: [card], follow: true };
    return { books: list.length ? [list[0]] : [], follow: false };
}

/* 读多本世界书的条目，合并成一份。一条记录读失败就跳过那一本，不让整页塌掉。 */
async function readSendEntries(books) {
    const out = [];
    for (const b of (Array.isArray(books) ? books : [])) {
        try {
            const arr = await stWorldEntries(b);
            for (const e of arr) out.push(e);
        } catch (e) {
            log('发送数据：读世界书「' + b + '」失败：' + (e && e.message ? e.message : e), 'error');
        }
    }
    return out;
}

/* 按需把条目读进缓存：自动记录可能在用户没打开过「发送数据」页时触发，
   这时缓存还是空的，直接取内容会一条都拿不到。只读，不改任何选择。 */
async function ensureSendEntries() {
    if (sendEntriesCache.length) return;
    try {
        if (S.sendSource === 'chatu8') { sendEntriesCache = chatu8WorldEntries(); return; }
        const t = sendBooksTarget(await stWorldNames());
        sendEntriesCache = await readSendEntries(t.books);
    } catch (e) {
        sendEntriesCache = [];
    }
}

/* 组装提示词前统一取一次「发送数据」勾选的内容：
   自动记录、只组装、测试请求三条路必须拿到同一份，否则预览和真发出去的对不上。 */
/* 一条条目该不该因为「触发发送」而跟进这一轮：
   看它的关键词（世界书条目的触发词）有没有出现在正文里，没有关键词才退而用标题。
   判断「这个角色出场了没有」用触发词最准；两样都没有就当作不命中——
   宁可不发，也不要把一堆无关条目塞进上下文。 */
/* 触发发送的判定：正文里出现的词，只要在条目的名称 / 关键词 / 内容里出现过，
   这一条就发送。不要求写在什么固定格式里——不用冒号、不用引号、不用反复出现。

   唯一做的过滤是「不看虚词」：的了是在他她它你这那…这类词，条目内容和剧情正文
   里都必然有，算进来会让每一条都命中，「触发」就等于常驻了。 */
const SEND_HIT_STOP = '的了是在有他她它我你这那个们不也就都和与着过很要会说来去看对把被给让向从到为以及之而其或但如因所可等再还得地呢吧啊吗哦嗯些种样么什时候上下里外前后中点个件把位';

/* 禁词表：正文里出现这些常见词时，不算「对上了」。
   不加的话，条目内容写得越细越容易被无关剧情带出来——正文写一句「她抬起眼睛」，
   整条「角色外貌」就跟着发出去了。这里收的是身体部位、衣物器物、方位时间、颜色、
   常见动作这类到处都在的词；角色名、地名、专有名词不在这里（它们才是要找的）。
   自己世界里有不想禁的词（比如某个条目就该靠「北方」触发），从下面删掉即可。 */
const SEND_HIT_BAN = new Set((
    '眼睛|眼神|眼皮|睫毛|眼角|眼眶|瞳孔|头发|眉头|眉骨|眉毛|肤色|' +
    '皮肤|脸色|表情|神情|嘴角|嘴唇|牙齿|下巴|额头|太阳穴|脖子|喉咙|' +
    '锁骨|肩膀|手臂|手腕|手指|手掌|指尖|手背|胸口|后背|背后|腰上|' +
    '腰间|膝盖|脚踝|小腿|大腿|脚掌|脚步|身影|身体|身子|外套|衣服|' +
    '衣袖|袖子|衣角|领口|衣摆|靴子|鞋子|帽子|斗篷|披风|长袍|裙摆|' +
    '腰带|手套|衣袋|口袋|围巾|面纱|耳环|项链|戒指|手链|发带|头巾|' +
    '短刀|长剑|匕首|武器|弓箭|杯子|酒杯|茶杯|桌子|椅子|柜台|凳子|' +
    '蜡烛|油灯|火把|书架|地毯|帘子|枕头|被子|木桶|酒瓶|酒壶|盘子|' +
    '勺子|钱袋|信封|羽毛笔|钥匙|车轮|马蹄|缰绳|灯笼|雨伞|拐杖|北方|' +
    '南方|东方|西方|上面|下面|前面|后面|里面|外面|旁边|中间|周围|' +
    '远处|近处|门口|窗外|街上|路上|街角|角落|屋顶|天空|地上|地面|' +
    '山头|林间|树下|岸边|桥头|巷子|院子|房间|屋中|大厅|走廊|阶梯|' +
    '台阶|门扉|窗台|树影|阴影|雪原|山林|河边|城墙|城外|城里|镇上|' +
    '村里|集市|码头|酒馆|客栈|时候|白天|夜里|晚上|早上|中午|傍晚|' +
    '半夜|深夜|清晨|黎明|黄昏|午后|现在|之前|之后|以后|以前|很久|' +
    '刚才|片刻|瞬间|须臾|之间|整夜|整日|数日|天气|下雪|下雨|风雪|' +
    '暴雪|细雨|雾气|露水|寒风|雷声|云层|阳光|月光|太阳|月亮|星辰|' +
    '风吹|光线|炉火|灯火|说话|开口|回答|低声|大声|声音|语气|口气|' +
    '走路|站着|坐着|躺着|走了|来了|起来|放下|拿起|抬起|低头|抬头|' +
    '转身|点头|摇头|回头|伸手|迈步|后退|靠近|退开|停下|驻足|起身|' +
    '俯身|弯腰|招手|挥手|耸肩|叹气|呼吸|看着|看见|听到|听见|想起|' +
    '记得|知道|觉得|认为|感觉|发现|皱眉|微笑|沉默|黑色|白色|灰色|' +
    '红色|蓝色|绿色|金色|银色|棕色|深色|浅色|淡色|暗色|记忆|思绪|' +
    '心情|情绪|念头|意识|本能|习惯|规矩|约定|承诺|谎言|真相|理由|' +
    '借口|代价|后果|机会|运气|东西|事情|地方|样子|一点|一些|一会儿|' +
    '已经|突然|终于|慢慢|轻轻|静静|悄悄|忽然|接着|然后|于是|所以|' +
    '但是|不过|只是|甚至|几乎|似乎|好像|仿佛|大约|大概'
).split('|').filter((w) => w.length >= 2));

/* 内置禁词 + 用户在「发送数据」页签底部自己加的，合成一份。
   用户那串只在改动时重新解析（同一份 set 会被 sendBodyWords 复用几百次）。 */
/* 内置那份（SEND_HIT_BAN）只是出厂默认值：
     - 用户没动过（sendBanWords 为空）→ 直接用内置
     - 用户编辑并保存过 → 完全按他那份来，内置不再往里掺
   这样他才能把不想要的内置词删掉。想还原就点「恢复内置默认」。 */
let sendBanCache = { raw: null, set: null };
function sendBanAll() {
    const raw = String(S.sendBanWords || '');
    if (sendBanCache.raw === raw && sendBanCache.set) return sendBanCache.set;
    const set = new Set();
    const src = raw.trim() ? raw : Array.from(SEND_HIT_BAN).join('、');
    src.split(/[\s,，、;；\n\r\/|]+/).map((x) => x.trim()).filter((x) => x.length >= 2).forEach((x) => set.add(x));
    sendBanCache = { raw, set };
    return set;
}

function sendWordOk(w, ban) {
    if (!w || w.length < 2) return false;
    for (let i = 0; i < w.length; i++) if (SEND_HIT_STOP.indexOf(w[i]) >= 0) return false;
    if ((ban || sendBanAll()).has(w)) return false;
    return true;
}

/* 正文里所有 2~6 字的候选词（去重、去虚词），长的排在前面。
   同一段正文只切一次：自动记录 / 只组装 / 测试请求一轮里会查好几条条目。 */
let sendBodyWordsCache = { body: '', ban: null, words: [] };
function sendBodyWords(bodyText) {
    const body = String(bodyText == null ? '' : bodyText);
    if (!body) return [];
    /* 缓存键带上禁词：用户刚在页签底部加了词，同一段正文的候选也要重算 */
    const banRaw = String(S.sendBanWords || '');
    if (sendBodyWordsCache.body === body && sendBodyWordsCache.ban === banRaw) return sendBodyWordsCache.words;
    const ban = sendBanAll();
    const set = new Set();
    const pick = [];
    for (let len = 6; len >= 2; len--) {
        for (let i = 0; i + len <= body.length; i++) {
            const w = body.slice(i, i + len);
            if (!/^[\u4e00-\u9fa5]+$/.test(w)) continue;
            if (!sendWordOk(w, ban)) continue;
            if (set.has(w)) continue;
            set.add(w);
            pick.push(w);
        }
    }
    sendBodyWordsCache = { body, ban: banRaw, words: pick };
    return pick;
}

/* 这一条要不要跟着走：正文里出现的词，有没有在条目的名称 / 关键词 / 内容里出现过。
   长词优先，命中一个就够。 */
function sendEntryHitBody(e, bodyText) {
    if (!e) return false;
    const words = sendBodyWords(bodyText);
    if (!words.length) return false;
    /* 条目填了关键词就只认「名称 + 关键词」，不再看内容。
       世界书的 key 本来就是用来标「这个条目讲什么」的，填了它说明你自己圈定了范围；
       内容里的描述性词（北方、短刀、眼睛）不该再被当成触发条件，否则内容写得越细，
       越容易被无关剧情带出来。没填关键词才退回看内容。 */
    const kw = String(e.keywords || '').trim();
    const hay = kw
        ? ((e.title || '') + '\n' + kw)
        : ((e.title || '') + '\n' + (e.content || ''));
    if (!hay.trim()) return false;
    for (const w of words) if (hay.indexOf(w) >= 0) return true;
    return false;
}

/* 组装提示词前统一取一次「发送数据」勾选的内容。
   bodyText 是这一轮要发出去的正文：常驻条目无条件带上，
   触发条目只有正文里出现对应内容才带上。没传正文时触发条目一律不发（宁可少发）。 */
async function currentSendWb(bodyText) {
    /* 总开关关掉：一个字都不发。勾选不动，下次打开还在。 */
    if (S.sendWbOn === false) return '';
    const always = sendAlwaysNow();
    const filter = sendFilterNow();
    if (!always.length && !filter.length) return '';
    await ensureSendEntries();
    const picked = new Set(always);
    for (const k of filter) {
        const e = sendEntriesCache.find((x) => x.key === k);
        if (e && sendEntryHitBody(e, bodyText)) picked.add(k);
    }
    if (!picked.size) return '';
    return sendWorldDataText(picked);
}

/* 勾选的条目正文，拼成一段交给模型看的资料。没勾就返回空串（提示词里不会出现这一段）。 */
/* 条目禁用表：名称里带这些词的条目不发送。
   有些记忆插件会在世界书里批量建条目（tavernDB-ACU-001 这种），一建就是几十上百条，
   如果不拦，它们会跟着每一轮请求一起发出去。这里按名称子串匹配，不区分大小写，
   常驻和触发两条路都先在 sendWorldDataText 里统一挡掉。 */
let sendEntryBanCache = { raw: null, words: [] };
function sendEntryBanWords() {
    const raw = String(S.sendEntryBan || '');
    if (sendEntryBanCache.raw === raw) return sendEntryBanCache.words;
    const words = raw.split(/[\s,，、;；\n\r\/|]+/).map((x) => x.trim().toLowerCase()).filter((x) => x.length >= 2);
    sendEntryBanCache = { raw, words };
    return words;
}

function sendEntryBanned(e) {
    if (!e) return false;
    const words = sendEntryBanWords();
    if (!words.length) return false;
    const name = String(e.title || '').toLowerCase();
    if (!name) return false;
    for (const w of words) if (name.indexOf(w) >= 0) return true;
    return false;
}

function sendWorldDataText(pickedSet) {
    const picked = (pickedSet instanceof Set) ? pickedSet : new Set(sendEntriesNow());
    if (!picked.size) return '';
    const list = sendEntriesCache.filter((e) => picked.has(e.key) && !sendEntryBanned(e));
    if (!list.length) return '';
    return list.map((e) => '—— ' + e.title + ' ——\n' + String(e.content || '').trim()).join('\n\n');
}

/* 左侧勾选框：勾上默认按「常驻发送」（老行为），取消就整个不发送。
   想改成触发发送，点右边的「触发」胶囊。 */
function toggleSendEntry(key, on) {
    setSendEntryMode(key, on ? (sendModeOf(key) || 'always') : '');
    renderSendInfo();
}

/* 一次勾上 / 勾掉当前搜出来的全部条目（只看当前筛出来的那些，包括按书筛的） */
/* 批量设置当前筛出来的那些条目。mode：
     'always' = 全设成常驻   'filter' = 全设成触发   '' = 全部取消 */
function setAllSendEntries(mode) {
    const sEl = document.querySelector('#dna-tab [data-dna="sendEntrySearch"]');
    const q = String((sEl && sEl.value) || '').trim().toLowerCase();
    const list = sendEntryPool().filter((e) => !q || entryHay(e).indexOf(q) >= 0);
    const keys = new Set(list.map((e) => e.key));
    const want = (mode === 'always' || mode === 'filter') ? mode : '';
    let always = sendAlwaysNow().filter((k) => !keys.has(k));
    let filter = sendFilterNow().filter((k) => !keys.has(k));
    if (want === 'always') always = always.concat(Array.from(keys));
    else if (want === 'filter') filter = filter.concat(Array.from(keys));
    saveSendSel({ always, filter });
    renderSendEntries();
}

/* 条目区当前该显示哪些条目：全部，或「只看某一本」筛出来的那些 */
function sendEntryPool() {
    const focus = sendSelOf().focus;
    if (!focus) return sendEntriesCache;
    const pre = focus + '::';
    return sendEntriesCache.filter((e) => String(e.key || '').indexOf(pre) === 0);
}

/* 计数 / 预览框：勾了什么、一共多少字，直接显示出来，
   免得勾了一堆发现太长把上下文撑爆。 */
/* 「发送世界书数据」总开关的按钮状态：开着是绿底，关掉变回普通按钮并改文案。 */
function renderSendWbOn() {
    const b = document.querySelector('#dna-tab [data-dna="sendWbOn"]');
    if (!b) return;
    const on = S.sendWbOn !== false;
    b.classList.toggle('is-on', on);
    const lb = b.querySelector('[data-dna="sendWbOnLabel"]');
    if (lb) lb.textContent = on ? '发送世界书数据' : '不发送世界书数据';
    b.title = on
        ? '关掉后即使勾了世界书条目也不发送（勾选会保留）'
        : '已关闭：不会带上任何世界书数据，下面的勾选仍保留着';
}

/* 禁词表：把用户自己加的那些填进框里，顺便报一下内置条数 */
function renderSendBan() {
    const raw = String(S.sendBanWords || '');
    const ta = document.querySelector('#dna-tab [data-dna="sendBanWords"]');
    const text = raw.trim() ? raw : Array.from(SEND_HIT_BAN).join('、');
    if (ta && ta.value !== text) ta.value = text;
    const cnt = document.querySelector('#dna-tab [data-dna="sendBanCount"]');
    if (cnt) {
        const n = sendBanAll().size;
        cnt.textContent = n + ' 条' + (raw.trim() ? '（已改成你自己的）' : '（内置默认）');
    }
}

/* 条目禁用表：回填 + 报一下当前挡掉了多少条 */
function renderSendEntryBan() {
    const ta = document.querySelector('#dna-tab [data-dna="sendEntryBan"]');
    if (ta && ta.value !== String(S.sendEntryBan || '')) ta.value = String(S.sendEntryBan || '');
    const cnt = document.querySelector('#dna-tab [data-dna="sendEntryBanCount"]');
    if (!cnt) return;
    const words = sendEntryBanWords();
    if (!words.length) { cnt.textContent = ''; return; }
    const blocked = sendEntriesCache.filter((e) => sendEntryBanned(e)).length;
    cnt.textContent = words.length + ' 个禁用词' + (blocked ? (' · 已挡掉 ' + blocked + ' 条') : '');
}

function renderSendInfo() {
    const picked = new Set(sendEntriesNow());
    const cnt = document.querySelector('#dna-tab [data-dna="sendEntryCount"]');
    if (cnt) cnt.textContent = picked.size + ' / ' + sendEntriesCache.length;
    /* 当前是不是在「只看某一本」的状态 */
    const scopeEl = document.querySelector('#dna-tab [data-dna="sendEntryScope"]');
    if (scopeEl) {
        const focus = sendSelOf().focus;
        scopeEl.style.display = focus ? '' : 'none';
        scopeEl.textContent = focus ? ('只看：' + focus) : '';
        scopeEl.title = focus ? '点上面的书名可以取消筛选，看所有选中书的条目' : '';
    }
    const pv = document.querySelector('#dna-tab [data-dna="sendDataPreview"]');
    if (pv) {
        const txt = sendWorldDataText();
        const aN = sendAlwaysNow().length;
        const fN = sendFilterNow().length;
        let hint = '';
        if (fN) hint = '\n\n（已勾选：常驻发送 ' + aN + ' 条 / 触发发送 ' + fN + ' 条。触发发送的条目只有正文里出现它的内容时才会真的发出去，上面显示的是全部勾选合起来的样子。）';
        /* 勾了但被「条目禁用表」挡掉的，必须说出来，否则用户看着勾选还在却发不出去会以为坏了 */
        const bannedN = sendEntriesCache.filter((e) => sendEntryBanned(e)).length;
        if (bannedN) hint += '\n\n（另有 ' + bannedN + ' 条命中「条目禁用表」，不管常驻还是触发都不会发出去，上面也看不到它们。）';
        pv.value = (S.sendWbOn === false)
            ? '（「发送世界书数据」总开关已关闭，勾选的条目不会发出去。打开开关后这里会显示合并后的正文。）'
            : ((txt || '（还没勾选条目。勾上的条目正文会作为【世界书数据】接在自动生成的【剧情正文】后面发出去。）') + hint);
        const pvCnt = document.querySelector('#dna-tab [data-dna="sendDataCount"]');
        if (pvCnt) pvCnt.textContent = txt ? (txt.length + ' 字') : '0 字';
    }
}

/* 选了哪几本、现在看哪本，直接写在页面上 */
function renderSendBookHint() {
    const el = document.querySelector('#dna-tab [data-dna="sendBookHint"]');
    if (!el) return;
    if (S.sendSource === 'chatu8') { el.textContent = '用智绘姬世界书（只读）。'; return; }
    const st = sendSelOf();
    const card = cardWorldBook();
    const n = st.books.length;
    if (n) {
        el.textContent = '手动选了 ' + n + ' 本：「' + st.books.join('」「') + '」。'
            + (st.focus
                ? ('现在只看「' + st.focus + '」的条目，再点一次书名就回到全部。')
                : '下面是这几本书的全部条目，点某本书的书名可以只看它。')
            + (card && st.books.indexOf(card) < 0
                ? (' 角色卡绑定的是「' + card + '」，点「跟随角色卡」可以切回去。')
                : '');
        return;
    }
    if (card) { el.textContent = '当前跟随角色卡的主世界书「' + card + '」。想读别的就勾上面的书。'; return; }
    el.textContent = '当前角色卡没绑定主世界书，先用列表里第一本。想读别的就勾上面的书。';
}

/* 发送数据页的紧凑勾选行（参考智绘姬那边的列表尺寸：一行 30px、15px 方框、0.8rem 字）。
   比通用条目行矮一半，世界书几十本 / 条目几百条时不用滚半天。 */
/* 条目行：左侧勾选框（发送 / 不发送）+ 右侧两个互斥的模式胶囊。
   常驻发送 = 每次都带；触发发送 = 正文里出现这条的关键词才带。 */
function sendCrowHtml(o) {
    const x = o || {};
    const mode = x.mode || '';
    /* 勾选状态有两个来源：条目列表看 mode（常驻/触发），世界书列表没有 mode、只看 on。
       以前这里只认 mode，世界书那排就永远打不上勾。 */
    const checked = !!mode || !!x.on;
    /* 常驻/触发是"条目"的模式，世界书那边只勾读哪几本，不渲染这两个胶囊 */
    const withMode = x.modeBtns !== false;
    const cls = 'dna-crow' + (checked ? ' is-on' : '') + (x.focus ? ' is-focus' : '');
    return '<div class="' + cls + '"' + (x.attr ? ' ' + x.attr : '') + '>'
        + '<input type="checkbox" class="dna-crow-cb"' + (checked ? ' checked' : '')
        + (x.cbAttr ? ' ' + x.cbAttr : '') + '>'
        + '<span class="dna-crow-name" title="' + esc(x.title || '') + '">' + (x.nameHtml || '') + '</span>'
        + (x.meta ? '<span class="dna-crow-meta">' + esc(x.meta) + '</span>' : '')
        + (withMode
            ? ('<button type="button" class="dna-grp-chip dna-sendmode' + (mode === 'always' ? ' is-on' : '') + '" data-sendmode="always" title="常驻发送：每次请求都带上这条"><i class="fa-solid fa-thumbtack"></i>常驻</button>'
                + '<button type="button" class="dna-grp-chip dna-sendmode' + (mode === 'filter' ? ' is-on' : '') + '" data-sendmode="filter" title="触发发送：正文里出现这条的内容才带上"><i class="fa-solid fa-bolt"></i>触发</button>')
            : '')
        + '</div>';
}

/* 世界书多选列表：每行一本，勾上就并着读；点书名只筛这本书的条目 */
let sendBookNamesCache = [];
/* 跟随角色卡时实际在读的那几本：books 为空时用它显示勾选状态，
   否则「跟随」状态下所有书看起来都是没勾的 */
let sendBookFollowCache = [];
function renderSendBookList(names, target) {
    const box = document.querySelector('#dna-tab [data-dna="sendBookList"]');
    if (!box) return;
    if (Array.isArray(names)) sendBookNamesCache = names.slice();
    const list = sendBookNamesCache;
    const st = sendSelOf();
    const t = target || null;
    const sel = new Set((t && t.books && t.books.length) ? t.books
        : (st.books.length ? st.books : sendBookFollowCache));
    const follow = !!(t && t.follow);
    const cntEl = document.querySelector('#dna-tab [data-dna="sendBookCount"]');
    if (cntEl) cntEl.textContent = sel.size + ' 本';
    if (!list.length) {
        box.innerHTML = '<div class="dna-entries-empty">酒馆里还没有世界书。</div>';
        return;
    }
    const sEl = document.querySelector('#dna-tab [data-dna="sendBookSearch"]');
    const q = String((sEl && sEl.value) || '').trim().toLowerCase();
    const shown = q ? list.filter((n) => String(n).toLowerCase().indexOf(q) >= 0) : list;
    if (!shown.length) {
        box.innerHTML = '<div class="dna-entries-empty">没有匹配的世界书。</div>';
        return;
    }
    box.innerHTML = shown.map((n, ord) => sendCrowHtml({
        on: sel.has(n),
        focus: st.focus === n,
        cbAttr: 'data-sendbook="' + esc(n) + '"',
        attr: 'data-sendbookrow="' + esc(n) + '" data-ord="' + ord + '"',
        modeBtns: false,
        title: n + ('' + (follow && sel.has(n) ? '（跟随角色卡）' : '')) + (st.focus === n ? '（只看这本，再点一次回到全部）' : '（点书名只看这本）'),
        nameHtml: esc(n) + ((follow && sel.has(n)) ? ' <span class="dna-crow-tag">跟随</span>' : ''),
        meta: ''
    })).join('');
}

/* 条目区按世界书分组折叠：一次选好几本书时条目动辄几千条，全铺开又卡又难找。
   现在默认只画每本书的组头，点开哪本才渲染哪本的条目（搜索时自动全展开）。 */
let sendOpenBooks = new Set();

function sendBookOfKey(key) {
    const k = String(key || '');
    const i = k.lastIndexOf('::');
    return i > 0 ? k.slice(0, i) : k;
}

function sendEntryRowHtml(e, picked, q, ord, mode) {
    const snip = bodyHitSnippet(e, q);
    return sendCrowHtml({
        on: picked.has(e.key),
        mode: (typeof mode === 'string') ? mode : sendModeOf(e.key),
        cbAttr: '',
        attr: 'data-sendentry="' + esc(e.key) + '" data-ord="' + ord + '"',
        title: (e.title || '') + (e.keywords ? (' · ' + e.keywords) : '') + (snip ? (' · 正文命中：' + snip) : ''),
        nameHtml: esc(e.title) + (e.keywords ? ' <span class="dna-crow-tag">' + esc(e.keywords.split('、').slice(0, 2).join('、')) + '</span>' : ''),
        meta: e.content.length + ' 字'
    });
}

/* 整本世界书一键设成常驻 / 触发。source 用 sendEntriesCache 而不是
   sendEntryPool()，这样即使正筛选着某一本，也不会只改到筛出来的那些。 */
function setSendBookMode(book, mode) {
    const arr = sendEntriesCache.filter((e) => sendBookOfKey(e.key) === book);
    if (!arr.length) return;
    const cur = sendSelOf();
    const keys = arr.map((e) => e.key);
    const has = (list, k) => list.indexOf(k) >= 0;
    /* 整本已经全是这个模式了 → 再点一次就是取消，省得没路清掉一整本 */
    const allSame = keys.every((k) => has(mode === 'filter' ? cur.filter : cur.always, k));
    const want = allSame ? '' : (mode === 'filter' ? 'filter' : 'always');
    const keySet = new Set(keys);
    let always = cur.always.filter((k) => !keySet.has(k));
    let filter = cur.filter.filter((k) => !keySet.has(k));
    if (want === 'always') always = always.concat(keys);
    else if (want === 'filter') filter = filter.concat(keys);
    saveSendSel({ always, filter });
    renderSendEntries();
    dnaBanner('「' + book + '」' + arr.length + ' 条已' + (want === 'always' ? '设为常驻' : want === 'filter' ? '设为触发' : '取消勾选'), 'ok', 2200);
}

/* 实时勾选：把开着「实时」的那几本书里、还没勾的条目补进对应模式。
   每次读完条目（打开页签、换卡、点重新读取）都会跑一遍，
   所以外部插件往世界书里新增的条目会自动被勾上。返回是否有改动。 */
function sendApplyLive() {
    const st = sendSelOf();
    const live = st.live || {};
    const books = Object.keys(live);
    if (!books.length) return false;
    let always = st.always.slice();
    let filter = st.filter.slice();
    let changed = false;
    for (const b of books) {
        const mode = live[b] === 'filter' ? 'filter' : 'always';
        const pre = b + '::';
        for (const e of sendEntriesCache) {
            if (String(e.key || '').indexOf(pre) !== 0) continue;
            if (mode === 'always') {
                if (always.indexOf(e.key) < 0) { always.push(e.key); changed = true; }
                const i = filter.indexOf(e.key);
                if (i >= 0) { filter.splice(i, 1); changed = true; }
            } else {
                if (filter.indexOf(e.key) < 0) { filter.push(e.key); changed = true; }
                const i = always.indexOf(e.key);
                if (i >= 0) { always.splice(i, 1); changed = true; }
            }
        }
    }
    if (changed) saveSendSel({ always, filter });
    return changed;
}

/* 开 / 关某本书的实时勾选。开启时立刻把现有条目补一遍。 */
function setSendBookLive(book, mode) {
    if (!book) return;
    const cur = sendSelOf();
    const live = Object.assign({}, cur.live || {});
    if (!mode) delete live[book];
    else live[book] = (mode === 'filter') ? 'filter' : 'always';
    saveSendSel({ live });
    if (mode) {
        sendApplyLive();
        dnaBanner('「' + book + '」已开启实时勾选：以后新增的条目会自动' + (live[book] === 'filter' ? '设为触发' : '设为常驻'), 'ok', 2600);
    } else {
        renderSendEntries();
        dnaBanner('「' + book + '」已关闭实时勾选，已有勾选保留', 'ok', 2200);
    }
    renderSendEntries();
}

function renderSendEntries() {
    const box = document.querySelector('#dna-tab [data-dna="sendEntryList"]');
    if (!box) return;
    const picked = new Set(sendEntriesNow());
    /* 一次性拿出勾选表：几千条时逐行调 sendModeOf() 每次都重算一遍库，很慢 */
    const selNow = sendSelOf();
    const aSet = new Set(selNow.always);
    const fSet = new Set(selNow.filter);
    const sEl = document.querySelector('#dna-tab [data-dna="sendEntrySearch"]');
    const q = String((sEl && sEl.value) || '').trim().toLowerCase();
    const pool = sendEntryPool();
    const matched = pool.filter((e) => !q || entryHay(e).indexOf(q) >= 0);
    if (!matched.length) {
        box.innerHTML = '<div class="dna-entries-empty">' +
            (pool.length ? '没有匹配的条目'
                : (sendEntriesCache.length ? '这本书里没有条目，或者条目的正文是空的' : '这里没有可选的条目')) + '</div>';
        renderSendInfo();
        return;
    }
    /* 按世界书分组，顺序照条目池里首次出现的顺序（也就是选书时的顺序） */
    const groups = new Map();
    for (const e of matched) {
        const b = sendBookOfKey(e.key);
        if (!groups.has(b)) groups.set(b, []);
        groups.get(b).push(e);
    }
    const single = groups.size === 1;
    const forceOpen = !!q || single;   /* 只有一本书时没必要折 */
    const parts = [];
    for (const [book, arr] of groups) {
        const open = forceOpen || sendOpenBooks.has(book);
        const onCnt = arr.filter((e) => aSet.has(e.key) || fSet.has(e.key)).length;
        const allAlways = arr.length > 0 && arr.every((e) => aSet.has(e.key));
        const allFilter = arr.length > 0 && arr.every((e) => fSet.has(e.key));
        const liveMode = (selNow.live && selNow.live[book]) || '';
        const bk = esc(book);
        parts.push('<div class="dna-send-group' + (open ? ' is-open' : '') + '">');
        parts.push('<div class="dna-send-group-hd" data-sendgrouptoggle="' + bk + '"'
            + ' title="' + (open ? '收起' : '展开') + '这本世界书的 ' + arr.length + ' 条条目">'
            + '<i class="fa-solid fa-chevron-right dna-send-group-arrow"></i>'
            + '<span class="dna-send-group-name">' + bk + '</span>'
            + '<span class="dna-send-group-cnt">' + arr.length + ' 条'
            + (onCnt ? (' · 已勾 ' + onCnt) : '') + '</span>'
            /* 整本一键：点一下就全是常驻 / 全是触发；已经全是了再点一次就取消 */
            + '<button type="button" class="dna-grp-chip dna-groupmode' + (allAlways ? ' is-on' : '') + '"'
            + ' data-sendgroupmode="always" data-sendgroupbook="' + bk + '"'
            + ' title="把「' + bk + '」的 ' + arr.length + ' 条全部设为常驻（每次请求都发）；已经全是常驻时再点一次取消">'
            + '<i class="fa-solid fa-thumbtack"></i>常驻</button>'
            + '<button type="button" class="dna-grp-chip dna-groupmode' + (allFilter ? ' is-on' : '') + '"'
            + ' data-sendgroupmode="filter" data-sendgroupbook="' + bk + '"'
            + ' title="把「' + bk + '」的 ' + arr.length + ' 条全部设为触发（正文命中才发）；已经全是触发时再点一次取消">'
            + '<i class="fa-solid fa-bolt"></i>触发</button>'
            /* 实时勾选：开着之后这本书里新增的条目会自动补进勾选 */
            + '<button type="button" class="dna-grp-chip dna-grouplive' + (liveMode ? ' is-on' : '') + '"'
            + ' data-sendgrouplive="' + bk + '"'
            + ' title="实时勾选：开着之后，外部插件往「' + bk + '」里新加的条目会自动跟着' + (liveMode === 'filter' ? '设为触发' : '设为常驻') + '。点一下切换开关">'
            + '<i class="fa-solid fa-arrows-rotate"></i>实时</button>'
            + '</div>');
        if (open) {
            const list = onFirst(arr, (e) => picked.has(e.key));
            parts.push('<div class="dna-send-group-bd">'
                + list.map((e, ord) => sendEntryRowHtml(e, picked, q, ord,
                    aSet.has(e.key) ? 'always' : (fSet.has(e.key) ? 'filter' : ''))).join('')
                + '</div>');
        }
        parts.push('</div>');
    }
    box.innerHTML = parts.join('');
    renderSendInfo();
}

/* 读数据源：酒馆世界书（书可多选 → 条目）或智绘姬世界书（条目列表）。只读，不改任何世界书。 */
async function loadSendSource() {
    const isSt = S.sendSource !== 'chatu8';
    const row = document.querySelector('#dna-tab [data-dna="sendBookRow"]');
    if (row) row.style.display = isSt ? '' : 'none';
    const follow = document.querySelector('#dna-tab [data-dna="sendBookFollow"]');
    if (follow) follow.style.display = isSt ? '' : 'none';
    const box = document.querySelector('#dna-tab [data-dna="sendEntryList"]');
    if (box) box.innerHTML = '<div class="dna-entries-empty">读取中…</div>';
    try {
        if (S.sendSource === 'chatu8') {
            sendEntriesCache = chatu8WorldEntries();
            renderSendBookList([], null);
            renderSendBookHint();
        } else {
            const names = await stWorldNames();
            const t = sendBooksTarget(names);
            sendBookFollowCache = t.follow ? t.books.slice() : [];
            renderSendBookList(names, t);
            renderSendBookHint();
            sendEntriesCache = await readSendEntries(t.books);
        }
    } catch (e) {
        sendEntriesCache = [];
        if (box) box.innerHTML = '<div class="dna-entries-empty">读取失败：' + esc(e && e.message ? e.message : e) + '</div>';
        renderSendInfo();
        return;
    }
    /* 实时勾选：条目刚读完，把开着实时的书里新出现的条目补进去 */
    try { if (sendApplyLive()) { log('发送数据：实时勾选已补上新条目'); } } catch (e) { /* 补失败不影响正常使用 */ }
    renderSendEntries();
}

function injectIntoChatu8() {
    const modal = document.querySelector('#ch-settings-modal');
    if (!modal) return false;
    const nav = modal.querySelector('.st-chatu8-nav');
    const content = modal.querySelector('.st-chatu8-content');
    if (!nav || !content) return false;
    /* 关键：必须等智绘姬把所有页签内容灌进 .st-chatu8-content（innerHTML 会覆盖），
       否则我们插进去的页签会被冲掉。以「主要设置」页签出现为准。 */
    if (!content.querySelector('#st-chatu8-tab-main')) return false;
    /* 链接在，但内容元素可能已被智绘姬重灌冲掉（它重灌的是 .st-chatu8-content）。
       这时如果直接 return，用户点「档案库」看到的是空白 / 死面板，
       里面所有按钮（编辑、锁、删除、复制）都点不动 —— 必须重建。 */
    if (nav.querySelector('[data-tab="dna"]')) {
        if (content.querySelector('#st-chatu8-tab-dna') || content.querySelector('#dna-tab')) return true;
        const stale = nav.querySelector('[data-tab="dna"]');
        if (stale) { try { stale.remove(); } catch (e) { /* 忽略 */ } }
    }

    const link = document.createElement('a');
    link.href = '#';
    link.className = 'st-chatu8-nav-link';
    link.dataset.tab = 'dna';
    link.innerHTML = '<i class="fa-solid fa-dna" style="margin-right:6px"></i>档案库<span class="dna-update-dot" data-dna-navdot style="display:none"></span>';
    /* 放在「LLM」页签右边；老版本没有 LLM 页签时还是退回到「关于」前面 */
    const llmLink = nav.querySelector('.st-chatu8-nav-link[data-tab="llm"]') || nav.querySelector('[data-tab="llm"]');
    const aboutLink = nav.querySelector('[data-tab="about"]');
    if (llmLink) nav.insertBefore(link, llmLink.nextSibling);
    else if (aboutLink) nav.insertBefore(link, aboutLink);
    else nav.appendChild(link);

    /* 智绘姬重灌 .st-chatu8-content 时可能留下一个孤儿 DNA 页签
       （nav 里的链接没了、content 里的 div 还在）。不清掉的话会出现两个 #dna-tab，
       querySelector 只拿到第一个，用户看到的第二个就是没绑过事件的死面板——
       折叠点不动、按钮没反应，都是这么来的。 */
    content.querySelectorAll('.st-chatu8-tab-content[data-tab-id="dna"]').forEach((el) => {
        try { el.remove(); } catch (e) { /* 忽略 */ }
    });

    const tab = document.createElement('div');
    tab.id = 'st-chatu8-tab-dna';
    tab.className = 'st-chatu8-tab-content';
    tab.dataset.tabId = 'dna';
    tab.innerHTML = PANEL_HTML;
    content.appendChild(tab);

    link.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        nav.querySelectorAll('.st-chatu8-nav-link').forEach((a) => a.classList.remove('active'));
        link.classList.add('active');
        content.querySelectorAll(':scope > .st-chatu8-tab-content').forEach((d) => d.classList.remove('active'));
        tab.classList.add('active');
        bindPanel();
        renderList();
        renderTemplateUI();
        /* 点开档案库：这一版公告没看过就弹一次 */
        maybeShowDnaNotice();
    });

    bindPanel();
    renderList();
    renderTemplateUI();
    log('已挂载到智绘姬设置面板（侧栏「档案库」）');
    return true;
}

/* 收纳盒弹出来该放哪：纯计算，方便单测。
   wr = 按钮容器的 getBoundingClientRect()，vw / vh = 视口宽高。
   水平上右边缘尽量贴屏幕右侧（用户要的「最右边」），再整体夹回视口；
   垂直上下方放不下就改成往上弹，高度一律封顶到那侧还剩多少。 */
function presetBoxPos(wr, vw, vh) {
    const gap = 6;
    const pad = 8;
    const width = Math.max(200, Math.min(290, vw - pad * 2));
    /* 右边缘：按钮右边再多探一点，最多到屏幕右侧留 pad */
    const rightEdge = Math.min(wr.right + pad, vw - pad);
    const left = Math.max(pad, Math.min(rightEdge - width, vw - width - pad));
    const below = vh - wr.bottom - gap - pad;
    const above = wr.top - gap - pad;
    const down = (below >= 200) || (below >= above);
    return {
        width,
        left,
        up: !down,
        top: down ? (wr.bottom + gap) : null,
        bottom: down ? null : (wr.height + gap),
        maxHeight: Math.max(160, down ? below : above),
        origin: down ? 'top right' : 'bottom right'
    };
}

/* 把算好的位置落到面板上（absolute，坐标相对按钮容器） */
function placePresetBox(wrap, dd) {
    if (!wrap || !dd || typeof wrap.getBoundingClientRect !== 'function') return;
    let wr;
    try { wr = wrap.getBoundingClientRect(); } catch (e) { return; }
    if (!wr || (!wr.width && !wr.height)) return;      /* 还没布局，交给 CSS 默认值 */
    const vw = Math.max(320, window.innerWidth || document.documentElement.clientWidth || 360);
    const vh = Math.max(360, window.innerHeight || document.documentElement.clientHeight || 640);
    const p = presetBoxPos(wr, vw, vh);
    dd.style.width = p.width + 'px';
    dd.style.left = (p.left - wr.left) + 'px';
    dd.style.right = 'auto';
    dd.style.maxHeight = p.maxHeight + 'px';
    dd.style.transformOrigin = p.origin;
    if (p.up) {
        dd.style.top = 'auto';
        dd.style.bottom = p.bottom + 'px';
    } else {
        dd.style.top = (p.top - wr.top) + 'px';
        dd.style.bottom = 'auto';
    }
}

/* 预设收纳盒：本体 setupPresetBoxes 只在设置面板初始化时跑一次，DNA 页签是后注入的，
   所以这里自己绑一份（类名与本体一致，样式直接复用 presetBox.css）。 */
function bindPresetBoxes(tab) {
    const closeAll = (except) => {
        tab.querySelectorAll('.st-chatu8-preset-box-dropdown.is-open').forEach((d) => {
            if (d !== except) d.classList.remove('is-open');
        });
        tab.querySelectorAll('.st-chatu8-preset-box-btn.is-active').forEach((b) => {
            if (!except || !except.parentElement.contains(b)) b.classList.remove('is-active');
        });
    };
    tab.querySelectorAll('.st-chatu8-preset-box-wrapper').forEach((wrap) => {
        /* bindPanel() 每次切页签都会跑，这里必须幂等，否则点一下会开一次又关一次 */
        if (wrap.getAttribute('data-box-bound') === '1') return;
        wrap.setAttribute('data-box-bound', '1');
        const btn = wrap.querySelector('.st-chatu8-preset-box-btn');
        const dd = wrap.querySelector('.st-chatu8-preset-box-dropdown');
        const close = wrap.querySelector('.st-chatu8-preset-box-close');
        if (!btn || !dd) return;
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const open = dd.classList.contains('is-open');
            closeAll(dd);
            dd.classList.toggle('is-open', !open);
            btn.classList.toggle('is-active', !open);
            /* 打开时按当前视口摆位置：贴屏幕右侧、放不下就往上弹、高度封顶 */
            if (!open) placePresetBox(wrap, dd);
        });
        if (close) close.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            dd.classList.remove('is-open');
            btn.classList.remove('is-active');
        });
        dd.addEventListener('click', (e) => {
            if (!e.target.closest('.st-chatu8-preset-box-item')) return;
            setTimeout(() => {
                dd.classList.remove('is-open');
                btn.classList.remove('is-active');
            }, 120);
        });
    });
}

/* 跳到智绘姬「LLM」页签（两个 LLM 卡片上的按钮共用） */
function gotoLLMTab() {
    document.querySelectorAll('.st-chatu8-nav-link').forEach((l) => l.classList.remove('active'));
    document.querySelectorAll('.st-chatu8-tab-content').forEach((t) => t.classList.remove('active'));
    const link = document.querySelector('.st-chatu8-nav-link[data-tab="llm"]');
    const pane = document.querySelector('#st-chatu8-tab-llm');
    if (link) link.classList.add('active');
    if (pane) pane.classList.add('active');
    if (!link) toast('找不到 LLM 页签', 'error');
}

/* LLM 配置那一小块：档案库 / 手动生成各一份，scope 决定绑哪套控件、改哪个字段 */
function bindProfileSection(tab, scope) {
    const sel = tab.querySelector('[data-dna="' + dkey(scope, 'profileSelect') + '"]');
    if (!sel) return;
    sel.addEventListener('change', (e) => {
        const name = e.target.value;
        if (!name) return;
        if (!switchProfile(name, scope)) { toast('切换失败：这份配置不存在', 'error'); return; }
        renderConfigDetail(scope);
        updateModelHint(scope);
        log('已切换 LLM 配置：' + name + ((scope === 'gen' || scope === 'ranobe') ? ('（' + presetScopeLabel(scope) + '）') : ''));
    });
    const go = tab.querySelector('[data-dna="' + dkey(scope, 'gotoLLM') + '"]');
    if (go) go.addEventListener('click', gotoLLMTab);
}

/* 上下文预设那一整套：档案库 / 手动生成各一套，互不影响 */
function bindPresetSection(tab, scope) {
    const q = (base) => tab.querySelector('[data-dna="' + dkey(scope, base) + '"]');
    const en = q('presetEnabled');
    if (!en) return;                     // 这套没渲染出来就跳过

    en.addEventListener('change', (e) => {
        S[presetKey(scope, 'Enabled')] = !!e.target.checked;
        saveSettings(true);
        renderPresetCard(scope);
    });
    const merge = q('presetMergeSystem');
    if (merge) merge.addEventListener('change', (e) => {
        S[presetKey(scope, 'MergeSystem')] = !!e.target.checked;
        saveSettings(true);
        renderPresetCard(scope);
        log('system 消息合并：' + (presetMergeOf(scope) ? '开' : '关') + '（' + presetScopeLabel(scope) + '）');
    });
    const sel = q('presetSelect');
    if (sel) sel.addEventListener('change', (e) => {
        if (!setPresetNameOfScope(scope, e.target.value || '')) { renderPresetCard(scope); return; }
        saveSettings(true);
        renderPresetCard(scope);
    });
    const imp = q('presetImport');
    const file = q('presetFile');
    if (imp && file) {
        imp.addEventListener('click', () => file.click());
        file.addEventListener('change', (ev) => importPreset(ev, scope));
    }
    const exp = q('presetExport');
    if (exp) exp.addEventListener('click', () => exportPreset(scope));
    const ren = q('presetRename');
    if (ren) ren.addEventListener('click', () => renamePreset(scope));
    const reseed = q('presetReseed');
    if (reseed) reseed.addEventListener('click', () => onPresetReseed(scope));
    const sav = q('presetSave');
    if (sav) sav.onclick = () => onPresetSave(scope);
    const rm = q('presetRemove');
    if (rm) rm.addEventListener('click', () => removePreset(scope));
    const allOn = q('presetAllOn');
    if (allOn) allOn.addEventListener('click', () => setAllPresetEntries(true, scope));
    const allOff = q('presetAllOff');
    if (allOff) allOff.addEventListener('click', () => setAllPresetEntries(false, scope));
    const setDef = q('presetSetDefault');
    if (setDef) setDef.addEventListener('click', () => setDefaultPreset(scope, activePresetName(scope)));

    const box = q('presetEntries');
    if (!box) return;
    box.addEventListener('change', (e) => {
        const cb = e.target;
        if (!cb || cb.type !== 'checkbox') return;
        const card = cb.closest('.dna-entry-item');
        if (!card) return;
        const idx = Number(card.dataset.idx);
        const list = presetEntries(undefined, scope);
        if (!list[idx]) return;
        list[idx].enabled = !!cb.checked;
        /* 关掉的条目：只把名字和预览压暗，按钮保持原样（还要能点） */
        const nm = card.querySelector('.dna-entry-name');
        const pv = card.querySelector('.st-chatu8-entry-preview');
        if (nm) nm.style.opacity = cb.checked ? '1' : '.45';
        if (pv) pv.style.opacity = cb.checked ? '.85' : '.4';
        saveSettings(true);
        updatePresetMeta(scope);
    });
    box.addEventListener('click', (e) => {
        /* 上移 / 下移 / 删除（LLM 上下文配置那排图标按钮） */
        const mv = e.target.closest('[data-move]');
        if (mv) {
            e.preventDefault();
            e.stopPropagation();
            const row = mv.closest('.dna-entry-item');
            if (!row) return;
            const idx = Number(row.dataset.idx);
            if (mv.disabled) return;
            if (!movePresetEntry(idx, mv.dataset.move, scope)) toast('已经到头了', 'error');
            return;
        }
        const del = e.target.closest('[data-del]');
        if (del) {
            e.preventDefault();
            e.stopPropagation();
            const row = del.closest('.dna-entry-item');
            if (!row) return;
            removePresetEntry(Number(row.dataset.idx), scope);
            return;
        }
        const editBtn = e.target.closest('[data-edit]');
        if (editBtn) {
            e.preventDefault();
            const idx = Number(editBtn.dataset.edit);
            const list0 = presetEntries(undefined, scope);
            const e0 = list0[idx];
            if (!e0) return;
            const role0 = PRESET_ROLES.includes(e0.role) ? e0.role : 'user';
            dnaModalOpen('编辑条目 ' + (idx + 1) + '：' + (e0.name || ''),
                '<div class="dna-modal-row"><label>名称</label>' +
                    '<input type="text" class="st-chatu8-text-input" data-mf="name" value="' + esc(e0.name || '') + '"></div>' +
                '<div class="dna-modal-row"><label>角色</label>' +
                    '<select class="st-chatu8-select" data-mf="role">' +
                    PRESET_ROLES.map((r) => '<option value="' + r + '"' + (r === role0 ? ' selected' : '') + '>' + r + '</option>').join('') +
                    '</select></div>' +
                '<div class="dna-modal-field"><label>内容（支持 {{正文}} / {{角色卡设定}} / {{旧档案}} 等占位符）</label>' +
                    '<textarea class="st-chatu8-edit-input dna-mono" data-mf="content" rows="18">' + esc(e0.content || '') + '</textarea></div>' +
                '<div class="dna-modal-row"><label>触发方式</label><select class="st-chatu8-select" data-mf="triggerMode"><option value="always"' + (e0.triggerMode === 'trigger' ? '' : ' selected') + '>始终启用</option><option value="trigger"' + (e0.triggerMode === 'trigger' ? ' selected' : '') + '>按触发词启用</option></select></div>' +
                '<div class="dna-modal-row"><label>任一触发词（逗号或换行分隔）</label><input class="st-chatu8-text-input" data-mf="triggerWords" value="' + esc(e0.triggerWords || '') + '"></div>' +
                '<div class="dna-modal-row"><label>必须同时出现（逗号或换行分隔）</label><input class="st-chatu8-text-input" data-mf="andTriggerWords" value="' + esc(e0.andTriggerWords || '') + '"></div>' +
                '<div class="st-chatu8-edit-buttons dna-modal-foot">' +
                    '<button type="button" class="st-chatu8-edit-button cancel" data-modal-cancel>取消</button>' +
                    '<button type="button" class="st-chatu8-edit-button send" data-modal-save>保存这条</button>' +
                '</div>');
            dnaModalWire((mask) => {
                const nameEl = mask.querySelector('[data-mf="name"]');
                const roleEl = mask.querySelector('[data-mf="role"]');
                const contEl = mask.querySelector('[data-mf="content"]');
                if (!savePresetEntry(idx, {
                    name: nameEl ? nameEl.value : undefined,
                    role: roleEl ? roleEl.value : undefined,
                    content: contEl ? contEl.value : undefined,
                    triggerMode: mask.querySelector('[data-mf="triggerMode"]')?.value,
                    triggerWords: mask.querySelector('[data-mf="triggerWords"]')?.value,
                    andTriggerWords: mask.querySelector('[data-mf="andTriggerWords"]')?.value
                }, scope)) { toast('保存失败：这条已经不存在了', 'error'); return; }
                dnaModalClose();
                renderPresetCard(scope);
                log('已修改预设条目 #' + (idx + 1));
            });
            return;
        }
        const act = e.target.closest('[data-eact]');
        if (!act) return;
    });
}


/* ------------------------------ 导入文本：分段 ------------------------------ */
/* 按 token 估算切段：先按空行/换行分块累加，单块自己就超上限的再按句子切，
   单句还超的硬切。切出来的每一段单独发一次请求，提示词里只有这一段。 */
function genTxtSegments(body) {
    const text = String(body || '');
    if (!text.trim()) return [];
    const limit = clampInt(S.genTxtChunk, 0, 200000, 3000);
    if (!limit) return [{ i: 0, text, chars: text.length, tokens: estimateTokens(text) }];
    const out = [];
    const blocks = text.split(/\n+/).map((x) => x.trim()).filter(Boolean);
    let acc = '';
    const pushHard = (sent) => {
        const step = Math.max(200, Math.floor(limit * 0.9));
        for (let i = 0; i < sent.length; i += step) out.push(sent.slice(i, i + step));
    };
    for (const b of blocks) {
        if (estimateTokens(b) > limit) {
            if (acc.trim()) { out.push(acc); acc = ''; }
            let cur = '';
            for (const sent of b.split(/(?<=[。！？；!?;])/)) {
                if (!sent) continue;
                if (!cur && estimateTokens(sent) > limit) { pushHard(sent); continue; }
                if (cur && estimateTokens(cur + sent) > limit) { out.push(cur); cur = ''; }
                cur += sent;
            }
            if (cur.trim()) out.push(cur);
            continue;
        }
        const next = acc ? (acc + '\n' + b) : b;
        if (acc && estimateTokens(next) > limit) { out.push(acc); acc = b; }
        else acc = next;
    }
    if (acc.trim()) out.push(acc);
    return out.map((t, i) => ({ i, text: t, chars: t.length, tokens: estimateTokens(t) }));
}

/* 界面上选中的那段；分段关着、或选了「全部」时就是全篇 */
function genTxtSendText() {
    const body = genTxtGet();
    const segs = genTxtSegments(body);
    const part = clampInt(S.genTxtPart, 0, 9999, 0);
    if (segs.length > 1 && part > 0 && segs[part - 1]) return segs[part - 1].text;
    return body;
}

function genTxtRefreshSeg() {
    const body = genTxtGet();
    const segs = genTxtSegments(body);
    const limit = clampInt(S.genTxtChunk, 0, 200000, 3000);
    let part = clampInt(S.genTxtPart, 0, 9999, 0);
    if (part > segs.length) { part = 0; S.genTxtPart = 0; }
    const sel = document.querySelector('#dna-tab [data-dna="genTxtPart"]');
    if (sel) {
        sel.innerHTML = segs.length <= 1
            ? '<option value="0">不分段（全文一次发）</option>'
            : ('<option value="0">全部 ' + segs.length + ' 段依次生成</option>'
                + segs.map((sg, i) => '<option value="' + (i + 1) + '">第 ' + (i + 1) + ' 段 · '
                    + sg.chars + ' 字 / 约 ' + sg.tokens + ' token</option>').join(''));
        sel.value = String(part);
    }
    const hint = document.querySelector('#dna-tab [data-dna="genTxtSegHint"]');
    if (hint) {
        if (!String(body || '').trim()) hint.textContent = '还没有文本，导入或粘一段再看分段。';
        else if (segs.length <= 1) {
            hint.textContent = '整篇 ' + body.length + ' 字 / 约 ' + estimateTokens(body) + ' token，'
                + (limit ? ('没超过 ' + limit + ' token 的上限，不用分段。') : '分段关着，整篇一次发。');
        } else if (part > 0) {
            hint.textContent = '共 ' + segs.length + ' 段（上限 ' + limit + ' token/段）。这次只生成第 ' + part
                + ' 段：' + segs[part - 1].chars + ' 字 / 约 ' + segs[part - 1].tokens + ' token。';
        } else {
            hint.textContent = '共 ' + segs.length + ' 段（上限 ' + limit + ' token/段）。这次会依次生成全部 '
                + segs.length + ' 段，一共 ' + segs.length + ' 次请求。';
        }
    }
}

/* 一次点击要发几次请求：世界书/角色各一次；导入文本开了分段就是每段一次 */
function buildGenJobs(m) {
    if (m === 'text') {
        const body = genTxtGet();
        const segs = genTxtSegments(body);
        let part = clampInt(S.genTxtPart, 0, 9999, 0);
        if (part > segs.length) part = 0;
        if (segs.length <= 1 || !part) {
            if (segs.length <= 1) return [{ tag: '', g: buildGenPrompt('text', body) }];
            return segs.map((sg, i) => ({
                tag: '第 ' + (i + 1) + '/' + segs.length + ' 段',
                g: buildGenPrompt('text', sg.text)
            }));
        }
        return [{ tag: '第 ' + part + '/' + segs.length + ' 段', g: buildGenPrompt('text', segs[part - 1].text) }];
    }
    return [{ tag: '', g: buildGenPrompt(m) }];
}

/* ------------------------------ 世界书条目：看 / 改 / 存回去 ------------------------------ */
function genEntryByKey(key) {
    return (genEntriesCache || []).find((e) => e.key === key) || null;
}

function openGenEntryViewer(key) {
    const e = genEntryByKey(key);
    if (!e) { toast('这条已经不在列表里了，点「重新读取」再试', 'error'); return; }
    const isCh = S.genSource === 'chatu8';
    const srcName = isCh ? '智绘姬世界书' : '酒馆世界书';
    dnaModalOpen('查看 / 编辑：' + e.title,
        '<div class="dna-modal-meta">来源：' + esc(srcName)
            + (e.keywords ? (' · 关键词：' + esc(e.keywords)) : '')
            + ' · ' + e.content.length + ' 字</div>' +
        '<div class="dna-modal-field"><label>条目内容（改完点右下角保存，会写回' + esc(srcName) + '）</label>' +
            '<textarea class="st-chatu8-edit-input dna-mono" data-mv="content" rows="20">' + esc(e.content) + '</textarea></div>' +
        '<div class="st-chatu8-edit-buttons dna-modal-foot">' +
            '<button type="button" class="st-chatu8-edit-button cancel" data-modal-cancel>关闭</button>' +
            '<button type="button" class="st-chatu8-edit-button send" data-modal-save>保存到' + esc(srcName) + '</button>' +
        '</div>');
    dnaModalWire(async (mask) => {
        const ta = mask.querySelector('[data-mv="content"]');
        const text = ta ? ta.value : '';
        if (text === e.content) { dnaModalClose(); toast('内容没变，没写入'); return; }
        const done = await saveGenEntryContent(key, text);
        if (done) dnaModalClose();
    });
}

async function saveGenEntryContent(key, text) {
    const e = genEntryByKey(key);
    if (!e) { toast('这条已经不在列表里了，点「重新读取」再试', 'error'); return false; }
    const val = String(text == null ? '' : text);
    try {
        if (S.genSource === 'chatu8') {
            /* 独立版只读：不再改写 extension_settings['st-chatu8'].worldBookList，
               避免把智绘姬的内置世界书改坏。要看改了什么，导出 JSON 自己留档。 */
            e.content = val;
            delete e._hay;              /* 正文改了，搜索缓存必须跟着失效，否则搜不到新内容 */
            delete e._names;            /* 名字候选也是从正文里认的，一起重算 */
            delete e._hitWords;
            renderGenEntries();
            log('已在档案库内保存「' + e.title + '」的修改（' + val.length + ' 字），未写回智绘姬世界书');
            toast('已保存在档案库内（智绘姬世界书保持原样，不写回）');
            return true;
        }
        /* 酒馆世界书：key = 书名::uid。整本取回来、只改这一条，再整体写回，别的东西不动。 */
        const cut = key.lastIndexOf('::');
        if (cut < 0) throw new Error('条目 key 认不出来：' + key);
        const book = key.slice(0, cut);
        const uid = key.slice(cut + 2);
        const res = await fetch('/api/worldinfo/get', {
            method: 'POST',
            headers: getRequestHeaders(),
            body: JSON.stringify({ name: book }),
            cache: 'no-cache'
        });
        if (!res.ok) throw new Error('读取世界书失败：HTTP ' + res.status);
        const data = await res.json();
        const entries = (data && data.entries) || {};
        const target = entries[uid];
        if (!target) throw new Error('世界书「' + book + '」里找不到这条（uid ' + uid + '）');
        target.content = val;
        const w = await fetch('/api/worldinfo/edit', {
            method: 'POST',
            headers: getRequestHeaders(),
            body: JSON.stringify({ name: book, data }),
            cache: 'no-cache'
        });
        if (!w.ok) throw new Error('写入世界书失败：HTTP ' + w.status);
        e.content = val;
        delete e._hay;                  /* 正文改了，搜索缓存必须跟着失效 */
        delete e._names;                /* 名字候选也是从正文里认的，一起重算 */
        delete e._hitWords;
        renderGenEntries();
        log('已保存酒馆世界书「' + book + '」的条目「' + e.title + '」（' + val.length + ' 字）');
        toast('已存回酒馆世界书（酒馆里没变就切一下世界书页签刷一下）');
        return true;
    } catch (err) {
        const msg = err && err.message ? err.message : String(err);
        log('保存世界书条目失败：' + msg, 'error');
        toast('保存失败：' + msg, 'error');
        return false;
    }
}

/* ------------------------------ 设置：开关同步 ------------------------------ */
/* 智绘姬本体翻开关的方式是 jQuery：$(this).find('input').prop('checked', !x).trigger('change')。
   jQuery 的 trigger 只走 jQuery 自己的处理器，原生 addEventListener('change') 收不到——
   所以光靠 change 事件，开关点了界面会变、设置却永远是旧值（点保存也存的是旧值，重进就恢复）。
   这里点完等一拍，按 checkbox 的真实状态把设置同步进来；document 级监听，面板被重建也不会丢。 */
let dnaToggleSyncing = false;

/* 开关的中文名（写日志用，用户看不到控制台，靠日志判断有没有同步上） */
function toggleLabelOf(key) {
    const map = {
        enabled: '启用插件', autoScan: '自动记录', followMode: '档案分库方式',
        updateExisting: 'AI自动更新档案库', notify: '完成后弹提示', libStream: '档案库流式输出', useRegex: '正文先过正则',
        breakTool: '自定义 Tool', breakTail: '末尾多 Role', sendEnabled: '发送 DNA',
        presetEnabled: '档案库用上下文预设', presetMergeSystem: '档案库合并 system',
        genPresetEnabled: '手动生成用上下文预设', genPresetMergeSystem: '手动生成合并 system',
        genBookFollowCard: '世界书跟随角色卡'
    };
    return map[key] || key;
}

function syncTogglesFromDom() {
    const tab = document.querySelector('#dna-tab');
    if (!tab || dnaToggleSyncing) return false;
    const changed = [];
    let followChanged = false;
    let bookFollowChanged = false;
    tab.querySelectorAll('input[type="checkbox"][data-dna]').forEach((el) => {
        const key = el.dataset.dna;
        if (!(key in DEFAULTS) || typeof DEFAULTS[key] !== 'boolean') return;
        const now = !!el.checked;
        if (!!S[key] === now) return;
        S[key] = now;
        changed.push(key);
        if (key === 'genBookFollowCard') bookFollowChanged = true;
    });
    if (!changed.length) return false;
    dnaToggleSyncing = true;
    try {
        saveSettings(true);
        updateDerivedUI();
        try { renderPresetCard('lib'); renderPresetCard('gen'); renderPresetCard('ranobe'); } catch (e) { /* 忽略 */ }
        if (followChanged) { selected = null; renderList(); }
        log('设置已更新：' + changed.map(toggleLabelOf).join('、'));
    } finally {
        dnaToggleSyncing = false;
    }
    if (bookFollowChanged) {
        followCardWorldBook().then((ok) => {
            if (ok) {
                log('世界书已跟随角色卡切到「' + S.genBook + '」');
                loadGenSource();
            }
        }).catch(() => { /* 取不到角色卡就保持原样 */ });
    }
    return true;
}

function installDnaToggleSync() {
    if (window.__dnaToggleSync) return;
    window.__dnaToggleSync = true;
    /* 点开关：等本体那次 prop/trigger 做完再看真实状态 */
    document.addEventListener('click', (e) => {
        const hit = (e.target && e.target.closest) ? e.target.closest('#dna-tab .st-chatu8-toggle') : null;
        if (!hit) return;
        setTimeout(() => { try { syncTogglesFromDom(); } catch (err) { /* 忽略 */ } }, 0);
    }, false);
    /* 键盘空格、脚本改值这类真原生 change 也同步一次 */
    document.addEventListener('change', (e) => {
        const el = e.target;
        if (!el || el.type !== 'checkbox' || !el.dataset || !el.dataset.dna) return;
        if (!el.closest || !el.closest('#dna-tab')) return;
        syncTogglesFromDom();
    }, true);
}

/* ------------------------------ 设置：手动保存 ------------------------------ */
/* ==================== 版本与更新（GitHub） ==================== */
/* 想让「检查更新」指向别的仓库，只改这三行即可。 */
const DNA_REPO = { owner: 'momojun2002', repo: 'st-chatu8-dna', branch: 'main' };
const DNA_MANIFEST_URL = 'https://raw.githubusercontent.com/' + DNA_REPO.owner + '/' + DNA_REPO.repo + '/' + DNA_REPO.branch + '/manifest.json';
const DNA_ZIP_URL = 'https://github.com/' + DNA_REPO.owner + '/' + DNA_REPO.repo + '/archive/refs/heads/' + DNA_REPO.branch + '.zip';
const DNA_EXT_FOLDER = 'st-chatu8-dna';   /* 扩展目录名，/api/extensions/update 要用 */
const DNA_VERSION = '4.4.1';

function dnaVerParts(v) {
    return String(v || '').trim().replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
}
function dnaVerCmp(a, b) {
    const x = dnaVerParts(a), y = dnaVerParts(b);
    const n = Math.max(x.length, y.length);
    for (let i = 0; i < n; i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0 ? 1 : -1; }
    return 0;
}

/* 红点画到所有入口：设置里的标题、扩展菜单项、智绘姬 nav 页签、独立弹窗标题 */
function renderUpdateBadges() {
    const on = !!S.updateAvailable;
    document.querySelectorAll('[data-dna="updDot"]').forEach((el) => { el.style.display = on ? 'inline-block' : 'none'; });
    document.querySelectorAll('[data-dna-navdot]').forEach((el) => { el.style.display = on ? 'inline-block' : 'none'; });
    document.querySelectorAll('.dna-menu-entry').forEach((el) => {
        let d = el.querySelector('.dna-update-dot');
        if (on && !d) { d = document.createElement('span'); d.className = 'dna-update-dot'; el.appendChild(d); }
        else if (!on && d) d.remove();
    });
    document.querySelectorAll('.dna-standalone-title').forEach((el) => {
        let d = el.querySelector('.dna-update-dot');
        if (on && !d) { d = document.createElement('span'); d.className = 'dna-update-dot'; el.appendChild(d); }
        else if (!on && d) d.remove();
    });
}

function renderUpdateState(remoteVer, newer, phase) {
    const cur = document.querySelector('[data-dna="curVer"]');
    const nv = document.querySelector('[data-dna="newVer"]');
    const upd = document.querySelector('[data-dna="doUpdate"]');
    const note = document.querySelector('[data-dna="updNote"]');
    if (cur) cur.textContent = '当前 v' + DNA_VERSION;
    if (nv) {
        if (remoteVer) { nv.textContent = '最新 v' + remoteVer; nv.style.display = ''; }
        else nv.style.display = 'none';
    }
    if (upd) upd.style.display = newer ? '' : 'none';
    if (note) {
        if (phase === 'init') note.innerHTML = '每次打开档案库会自动检查一次（后台每 6 小时一次）。';
        else if (String(phase).indexOf('err:') === 0) note.innerHTML = '检查失败：' + esc(String(phase).slice(4)) + '<br>（仓库还没发布或网络不通时会出现。）';
        else if (newer) note.innerHTML = '发现新版本 <b>v' + esc(remoteVer) + '</b>。点「立即更新」会自动拉取；若扩展是手动拷贝安装的（不是 git clone），请 <a href="' + DNA_ZIP_URL + '" target="_blank" rel="noopener noreferrer">下载最新 zip</a> 覆盖。';
        else note.innerHTML = '已是最新版本 v' + esc(DNA_VERSION) + '。';
    }
    renderUpdateBadges();
}

/* 版本来源三源级联：raw → jsDelivr → GitHub API。
   实测某些网络环境里 raw.githubusercontent.com / cdn.jsdelivr.net 会被重置（HTTP 000），
   只有 api.github.com 时不时能通，所以必须多源兜底，任一成功即用。 */
const DNA_VERSION_SOURCES = [
    { url: () => 'https://raw.githubusercontent.com/' + DNA_REPO.owner + '/' + DNA_REPO.repo + '/' + DNA_REPO.branch + '/manifest.json', kind: 'plain' },
    { url: () => 'https://cdn.jsdelivr.net/gh/' + DNA_REPO.owner + '/' + DNA_REPO.repo + '@' + DNA_REPO.branch + '/manifest.json', kind: 'plain' },
    { url: () => 'https://api.github.com/repos/' + DNA_REPO.owner + '/' + DNA_REPO.repo + '/contents/manifest.json?ref=' + DNA_REPO.branch, kind: 'contents' },
];

function dnaBase64ToText(b64) {
    const bin = atob(String(b64 || '').replace(/\s+/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
}

async function dnaFetchRemoteVersion() {
    const errors = [];
    /* 三个源都问一遍，取回来的最高版本。
       以前是「第一个成功就返回」，但 CDN 对 @branch 有缓存：raw 和 GitHub API
       早就返回新版本了，jsDelivr 可能还停在上一版（加时间戳也绕不过，它缓存的是
       那个 commit 的内容）。谁先问通就用谁，一旦那个源滞后，就会误判「已是最新」，
       用户怎么点检查更新都被告知没新版。改成取最高版本后，滞后源不再影响结论。 */
    const one = async (src) => {
        const base = src.url();
        const host = base.split('/')[2];
        const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (e) { /* 忽略 */ } }, 8000) : null;
        try {
            const res = await fetch(base + (base.indexOf('?') >= 0 ? '&' : '?') + 't=' + Date.now(), ctrl ? { cache: 'no-store', signal: ctrl.signal } : { cache: 'no-store' });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const data = await res.json();
            let v = '';
            if (src.kind === 'contents') {
                const text = dnaBase64ToText(data && data.content);
                v = (/"version"\s*:\s*"([^"]+)"/.exec(text) || [])[1] || '';
            } else {
                v = String((data && data.version) || '').trim();
            }
            if (!v) throw new Error('没有 version 字段');
            return { version: v, source: host };
        } catch (e) {
            errors.push(host + ' ' + ((e && e.message) || e));
            return null;
        } finally {
            if (timer) clearTimeout(timer);
        }
    };
    const all = await Promise.all(DNA_VERSION_SOURCES.map((src) => one(src)));
    const ok = all.filter(Boolean);
    if (!ok.length) throw new Error('所有版本源都不可达（' + errors.join('；') + '）');
    /* 高版本优先；版本号一样就保留先问到的那个（顺序即 DNA_VERSION_SOURCES） */
    ok.sort((a, b) => dnaVerCmp(b.version, a.version));
    return ok[0];
}

async function checkDnaUpdate(manual) {
    const btn = document.querySelector('[data-dna="checkUpdate"]');
    const label = btn ? btn.querySelector('[data-dna="checkLabel"]') : null;
    if (btn) btn.disabled = true;
    if (label) label.textContent = '检查中…';
    try {
        const found = await dnaFetchRemoteVersion();
        const rv = found.version;
        S.versionSource = found.source;
        const newer = dnaVerCmp(rv, DNA_VERSION) > 0;
        S.remoteVersion = rv;
        S.updateAvailable = newer;
        saveSettings(true);
        renderUpdateState(rv, newer, 'ok');
        if (manual) toast(newer ? ('发现新版本 v' + rv) : ('已是最新版本 v' + DNA_VERSION), newer ? 'success' : 'info');
        try { console.log('[DNA] 版本检查通过来源：' + found.source + ' → v' + rv); } catch (e) { /* 忽略 */ }
        return newer;
    } catch (e) {
        const msg = (e && e.message) || String(e);
        S.updateAvailable = false;
        S.remoteVersion = '';
        saveSettings(true);
        renderUpdateState('', false, 'err:' + msg);
        if (manual) toast('检查更新失败：' + msg, 'error');
        return false;
    } finally {
        if (btn) btn.disabled = false;
        if (label) label.textContent = '检查更新';
    }
}

/* 从自己的模块 URL 反推真实安装位置，例如：
   http://127.0.0.1:8000/scripts/extensions/third-party/st-chatu8-dna/dna.js
   → "third-party/st-chatu8-dna"
   酒馆的 update 接口要 (extensionName, global) 两个参数，猜不准就会报「扩展目录不存在」，
   所以优先用真实路径来构造参数。 */
function dnaSelfRelPath() {
    try {
        const u = new URL(import.meta.url);
        const p = decodeURIComponent(u.pathname || '');
        const m = /\/scripts\/extensions\/(.+)\/[^/]+\.js$/.exec(p);
        if (m && m[1]) return m[1];
    } catch (e) { /* 忽略 */ }
    return '';
}

async function applyDnaUpdate() {
    const note = document.querySelector('[data-dna="updNote"]');
    const upd = document.querySelector('[data-dna="doUpdate"]');
    if (upd) { upd.disabled = true; upd.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>更新中…'; }
    try {
        /* 扩展可能装在 data/<user>/extensions/ 也可能是 public/scripts/extensions/third-party/，
           酒馆只认 extensionName + global 两个参数，所以把常见组合挨个试一遍，
           哪个目录真实存在且是 git 仓库，哪个就能成功。 */
        const selfRel = dnaSelfRelPath();
        const baseName = (selfRel ? selfRel.split('/').pop() : '') || (typeof DNA_EXT_FOLDER !== 'undefined' ? DNA_EXT_FOLDER : 'st-chatu8-dna');
        const tries = [];
        const addTry = (n, g) => {
            if (!n) return;
            if (!tries.some((t) => t.extensionName === n && t.global === g)) tries.push({ extensionName: n, global: g });
        };
        if (selfRel) { addTry(selfRel, true); addTry(selfRel, false); }
        addTry(baseName, false);
        addTry(baseName, true);
        addTry('third-party/' + baseName, true);
        addTry('third-party/' + baseName, false);
        if (typeof DNA_EXT_FOLDER !== 'undefined') { addTry(DNA_EXT_FOLDER, false); addTry(DNA_EXT_FOLDER, true); }
        let okData = null;
        const errs = [];
        for (const body of tries) {
            try {
                const r = await fetch('/api/extensions/update', {
                    method: 'POST',
                    headers: getRequestHeaders(),
                    body: JSON.stringify(body),
                });
                const t = await r.text();
                if (r.ok) {
                    try { okData = JSON.parse(t); } catch (e) { okData = {}; }
                    break;
                }
                errs.push((body.global ? 'public/' : 'data/') + body.extensionName + ' → ' + String(t || ('HTTP ' + r.status)).replace(/\s+/g, ' ').slice(0, 100));
            } catch (e) {
                errs.push(body.extensionName + ' → ' + ((e && e.message) || e));
            }
        }
        if (!okData) {
            /* 全部路径都失败：几乎一定是「手动拷贝安装」，不是 git 仓库。
               直接给下载入口，不把原始报错甩到脸上。 */
            if (note) note.innerHTML = '这个安装方式不能一键更新（酒馆的更新接口只对 <b>git clone</b> 安装的扩展有效）。<br>请点这里 <a href="' + DNA_ZIP_URL + '" target="_blank" rel="noopener noreferrer">下载最新 zip</a>：删掉旧文件夹 → 解压 → 刷新页面即可，档案库数据不受影响。<br><span style="opacity:.55;font-size:.78em">诊断：真实路径=' + esc(selfRel || '(取不到)') + '；试过 ' + tries.length + ' 种参数 ｜ ' + esc(errs.join(' ｜ ')) + '</span>';
            toast('无法自动更新，请用 zip 覆盖安装', 'error');
            return;
        }
        const data = okData;
        if (data.isUpToDate) {
            S.updateAvailable = false; saveSettings(true); renderUpdateState(DNA_VERSION, false, 'ok');
            toast('已经是最新版本');
        } else {
            S.updateAvailable = false; saveSettings(true);
            toast('已更新到 ' + (data.shortCommitHash || '新版本') + '，2 秒后自动刷新', 'success');
            setTimeout(() => { try { location.reload(); } catch (e) { /* 忽略 */ } }, 2000);
        }
    } catch (e) {
        toast('自动更新失败：' + ((e && e.message) || e), 'error');
    } finally {
        if (upd) { upd.disabled = false; upd.innerHTML = '<i class="fa-solid fa-cloud-arrow-down"></i>立即更新'; }
    }
}

function onSaveAll() {
    /* 先按界面上的真实状态同步一遍，再落盘（手快时开关同步的那一拍可能还没到） */
    try { syncTogglesFromDom(); } catch (e) { /* 忽略 */ }
    saveSettings(true);
    /* saveSettingsDebounced 是防抖的：点完保存立刻退出应用，可能还没写进 settings.json，这里强刷一次 */
    try {
        if (typeof saveSettingsDebounced.flush === 'function') saveSettingsDebounced.flush();
    } catch (e) { /* 忽略 */ }
    const d = new Date();
    const p2 = (n) => String(n).padStart(2, '0');
    const hhmm = p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds());
    const h = document.querySelector('#dna-tab [data-dna="saveHint"]');
    if (h) h.textContent = '已保存 · ' + hhmm;
    log('设置已手动保存（' + hhmm + '）');
    toast('设置已保存');
}

function bindPanel() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    if (tab.dataset.binding === '1') return;   /* 防重入 */
    /* 幂等，但要能自愈：面板被重新注入后，tab 上的标记还在、里面全是新元素、监听早没了。
       只看 tab.dataset.bound 就会直接 return，导致所有按钮都点不动。
       所以再看一眼列表容器有没有绑过。 */
    const listEl0 = tab.querySelector('[data-dna="list"]');
    if (tab.dataset.bound === '1' && (!listEl0 || listEl0.dataset.bound === '1')) return;
    tab.dataset.binding = '1';
    tab.dataset.bound = '1';
    if (listEl0) listEl0.dataset.bound = '1';
    bindFoldClicks(tab);
    bindAliasBan(tab);
    bindLlmChannelControls(tab);

    /* 子板块切换：档案库 / 手动生成 / 发送 & 工具 / 设置
       只切显示，不重建 DOM——所有 data-dna 控件都还在，事件绑定不受影响。 */
    const subTabs = Array.from(tab.querySelectorAll('.st-chatu8-sub-nav-link'));
    const subPanels = Array.from(tab.querySelectorAll('.dna-panel'));
    const showSub = (name) => {
        if (!name || !subPanels.some((p) => p.dataset.dnaPanel === name)) name = 'arch';
        subTabs.forEach((b) => b.classList.toggle('active', b.dataset.dnaTab === name));
        subPanels.forEach((p) => p.classList.toggle('active', p.dataset.dnaPanel === name));
        tab.dataset.sub = name;
        /* 同人资料库：内置本体是静态文件，切过去再载入并渲染 */
        if (name === 'ranobe') {
            const scope = libScopeOf(name);
            const st = libState(scope);
            libSetVal(name, 'Search', st.q || '');
            libSetVal(name, 'Req', st.req || '');
            setTimeout(() => { renderLib(name).catch(() => { /* 读取失败已在 renderLib 里记日志 */ }); }, 0);
            /* 同人资料库页里还挂着一块「世界书生成」，一起渲染 */
            if (name === 'ranobe') {
                libSetVal('ranobewb', 'Search', st.q || '');
                libSetVal('ranobewb', 'Req', st.req || '');
                setTimeout(() => { renderLib('ranobewb').catch(() => { /* 同上 */ }); }, 0);
            }
        }
        /* 手动生成：角色管理 / 服装预设可能在智绘姬那边刚改过，切过去重新读一遍 */
        if (name === 'gen') {
            try {
                genCharsCache = chatu8CharPresets();
                genOutfitsCache = chatu8OutfitPresets();
                renderGenChars();
                renderGenOutfits();
                renderGenInfo();
            } catch (e) { /* 智绘姬配置还没就绪就先空着 */ }
        }
        /* 角色照片：切过去就重新拉一遍档案库（别的地方刚记完也能看到） */
        if (name === 'photo') {
            try { renderPhotoChars(true); } catch (e) { /* 档案库还没准备好就先空着 */ }
        }
        /* 批量重做：切过去重新拉一遍档案库，顺手把 LLM 下拉与预设卡片刷出来 */
        if (name === 'batch') {
            try { renderBatchPanel(); } catch (e) { /* 列表还没就绪 */ }
        }
        /* 发送数据：切过去再读一遍世界书（用户可能刚在酒馆里加了新书 / 新条目） */
        if (name === 'send') {
            try { loadSendSource(); } catch (e) { /* 读失败已经在 loadSendSource 里提示 */ }
        }
        /* 切过去的时候再确认一遍折叠结构。幂等的：已经改造过的直接跳过，
           所以就算哪个 section 被外部重建了，切一次页签也能自愈。 */
        applyFolds();
    };
    subTabs.forEach((b) => {
        b.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            showSub(b.dataset.dnaTab);
        });
    });
    showSub(tab.dataset.sub || 'arch');
    applyFolds();
    /* 角色照片：onclick 赋值天然幂等（bindPanel 每次切页签都会重跑） */
    {
        const q = (n) => tab.querySelector('[data-dna="' + n + '"]');
        const selEl = q('photoChar');
        if (selEl) selEl.onchange = () => { renderPhotoPick(); photoFillPrompt(); };
        /* 勾选框是动态生成的，事件挂在容器上（容器节点本身不会被换掉） */
        const pickBox = q('photoPick');
        if (pickBox) pickBox.onchange = (e) => {
            const t = e.target;
            if (!t || t.type !== 'checkbox') return;
            const name = t.getAttribute('data-pk-in');
            if (!name) return;
            photoPickSet(name, !!t.checked);
            const row = t.closest ? t.closest('.dna-sendfield') : null;
            if (row) row.classList.toggle('is-on', !!t.checked);
            photoFillPrompt();
        };
        const refill = q('photoRefill');
        if (refill) refill.onclick = () => {
            /* 恢复默认勾选（外貌串 + 服装串），再重拼 */
            S.photoPick = PHOTO_PICK_DEFAULT.slice();
            try { saveSettingsDebounced(); } catch (e) { /* 忽略 */ }
            renderPhotoPick();
            photoFillPrompt();
        };
        const clr = q('photoClear');
        if (clr) clr.onclick = () => { const ta = q('photoPrompt'); if (ta) ta.value = ''; };
        const gen = q('photoGen');
        if (gen) gen.onclick = () => onPhotoGen();
        const sav = q('photoSave');
        if (sav) sav.onclick = () => onPhotoSave();
    }
    bindPresetBoxes(tab);

    const fill = () => {
        applyFolds();
        tab.querySelector('[data-dna="enabled"]').checked = !!S.enabled;
        tab.querySelector('[data-dna="autoScan"]').checked = !!S.autoScan;
        const fmEl = tab.querySelector('[data-dna="followMode"]');
        if (fmEl) fmEl.value = followMode();
        tab.querySelector('[data-dna="updateExisting"]').checked = !!S.updateExisting;
        tab.querySelector('[data-dna="replyMaxTokens"]').value = String(S.replyMaxTokens);
        tab.querySelector('[data-dna="notify"]').checked = !!S.notify;
        tab.querySelector('[data-dna="libStream"]').checked = S.libStream !== false;
        tab.querySelector('[data-dna="useRegex"]').checked = !!S.useRegex;
        const rtEl = tab.querySelector('[data-dna="retryCount"]');
        if (rtEl) rtEl.value = S.retryCount;
        tab.querySelector('[data-dna="breakTool"]').checked = !!S.breakTool;
        tab.querySelector('[data-dna="breakTail"]').checked = !!S.breakTail;
        tab.querySelector('[data-dna="scanDepth"]').value = S.scanDepth;
        tab.querySelector('[data-dna="autoEvery"]').value = S.autoEvery;
        const mcEl = tab.querySelector('[data-dna="autoMinChars"]');
        if (mcEl) mcEl.value = String(S.autoMinChars);
        const searchEl = tab.querySelector('[data-dna="search"]');
        if (searchEl) searchEl.value = searchTerm;
        tab.querySelector('[data-dna="uiMode"]').value = S.uiMode || 'auto';
        const gtc = tab.querySelector('[data-dna="genTxtChunk"]');
        if (gtc) gtc.value = String(S.genTxtChunk);
        genTxtRefreshSeg();
        tab.querySelector('[data-dna="sendEnabled"]').checked = !!S.sendEnabled;
        /* 发送数据页签：回填数据源，并把「世界书数据」预览先算一次 */
        const ssSel = tab.querySelector('[data-dna="sendSource"]');
        if (ssSel) ssSel.value = S.sendSource === 'chatu8' ? 'chatu8' : 'st';
        renderSendWbOn();
        renderSendBan();
        renderSendEntryBan();
        renderSendInfo();
        renderSendBookHint();
        const pe = tab.querySelector('[data-dna="presetEnabled"]');
        if (pe) pe.checked = !!S.presetEnabled;
        const pm = tab.querySelector('[data-dna="presetMergeSystem"]');
        if (pm) pm.checked = S.presetMergeSystem !== false;
        const gpe = tab.querySelector('[data-dna="genPresetEnabled"]');
        if (gpe) gpe.checked = !!S.genPresetEnabled;
        const gpm = tab.querySelector('[data-dna="genPresetMergeSystem"]');
        if (gpm) gpm.checked = S.genPresetMergeSystem !== false;
        const gs = tab.querySelector('[data-dna="genSource"]');
        if (gs) gs.value = S.genSource === 'chatu8' ? 'chatu8' : 'st';
        const gfc = tab.querySelector('[data-dna="genBookFollowCard"]');
        if (gfc) gfc.checked = S.genBookFollowCard !== false;
        const gi = tab.querySelector('[data-dna="genInstruction"]');
        if (gi) gi.value = S.genInstruction || '';
        genTxtRefresh();
        if (!genEntriesCache.length) loadGenSource();
        else { renderGenEntries(); renderGenChars(); renderGenInfo(); }
        updateDerivedUI();
        renderPresetCard('lib');
        renderPresetCard('gen');
        renderPresetCard('ranobe');
        renderAliasBan();
    };

    const onChange = (key, kind) => {
        const el = tab.querySelector('[data-dna="' + key + '"]');
        if (!el) return;
        const read = () => {
            if (kind === 'bool') return !!el.checked;
            if (kind === 'int') {
                const lo = Number(el.min);
                const hi = Number(el.max);
                return clampInt(el.value, Number.isFinite(lo) ? lo : 1, Number.isFinite(hi) ? hi : 300, DEFAULTS[key]);
            }
            if (kind === 'num') return numOr(el.value, DEFAULTS[key]);
            return el.value;
        };
        el.addEventListener('change', () => {
            S[key] = read();
            saveSettings(true);
            updateDerivedUI();
            renderPresetCard('lib');
            renderPresetCard('gen');
            renderPresetCard('ranobe');
        });
        if (el.type === 'text' || el.type === 'password' || el.type === 'number') {
            el.addEventListener('input', () => { S[key] = read(); saveSettings(true); updateDerivedUI(); });
        }
    };

    /* 分库方式：三选一下拉，不走 onChange 的布尔通道 */
    const fmSel = tab.querySelector('[data-dna="followMode"]');
    if (fmSel) {
        fmSel.addEventListener('change', () => {
            const v = String(fmSel.value || '');
            if (FOLLOW_MODES.indexOf(v) < 0) return;
            S.followMode = v;
            saveSettings(true);
            selected = null;
            updateDerivedUI();
            renderList();
            log('档案分库方式：' + FOLLOW_MODE_LABEL[v]);
            toast('档案库已切换为：' + FOLLOW_MODE_LABEL[v]);
        });
    }

    ['enabled', 'autoScan', 'updateExisting', 'notify', 'libStream', 'useRegex', 'breakTool', 'breakTail'].forEach((k) => onChange(k, 'bool'));
    onChange('scanDepth', 'int');
    onChange('replyMaxTokens', 'int');
    onChange('retryCount', 'int');
    onChange('autoEvery', 'int');
    onChange('autoMinChars', 'int');
    onChange('uiMode', 'str');

    tab.querySelector('[data-dna="scanNow"]').addEventListener('click', () => runScan({ depth: S.scanDepth }));
    /* 公告按钮：随时点开看同一份公告（不受「已读」限制） */
    {
        const nb = tab.querySelector('[data-dna="noticeBtn"]');
        if (nb) nb.addEventListener('click', () => showDnaNotice(true));
        syncNoticeDot();
    }
    ABORT_KEYS.forEach((k) => {
        const b = tab.querySelector('[data-dna="' + k + '"]');
        if (b) b.addEventListener('click', () => doAbort());
    });
    /* ---------- 同人资料库（含世界书生成） ---------- */
    ['ranobe', 'ranobewb'].forEach((tag) => {
        const one = (base, ev, fn) => {
            const el = tab.querySelector('[data-dna="' + tag + base + '"]');
            if (el) el.addEventListener(ev, fn);
        };
        one('Copy', 'click', () => copyAiReply('ranobe'));
        one('ClearReply', 'click', () => clearAiReply('ranobe'));
        one('Import', 'click', () => {
            const f = tab.querySelector('[data-dna="' + tag + 'File"]');
            if (f) f.click();
        });
        one('File', 'change', (e) => {
            const f = e.target && e.target.files && e.target.files[0];
            onLibImportFile(tag, f).then(() => { try { e.target.value = ''; } catch (err) { /* 忽略 */ } });
        });
        one('Export', 'click', () => onLibExport(tag));
        one('Add', 'click', () => openLibEntry(tag, '', true, tag === 'ranobe' ? libState('ranobe').work : ''));
        if (tag === 'ranobe') {
            const routeClick = e => {
                const b = e.target.closest('[data-atlas-action]');
                if (b) atlasNavigate(tag, b.dataset.atlasAction, b.dataset.value);
            };
            one('Atlas', 'click', routeClick);
            one('List', 'click', routeClick);
            one('Atlas', 'change', e => {
                const el = e.target.closest('[data-atlas-select]');
                if (el) atlasNavigate(tag, el.dataset.atlasSelect, el.value);
            });
        }
        one('Reset', 'click', () => onLibReset(tag));
        /* 同人库的重载要连用户改动一起还原（那边的「恢复内置」已经删掉了）；
           世界书页仍是只重读世界书，不动用户改过的条目 */
        one('Reload', 'click', () => (libScopeOf(tag) === 'wb' ? onLibReload(tag) : onLibReloadRestore(tag)));
        /* 资料库新版提示条上的「立即更新」：走的就是「重载内置库」那条路 */
        one('VerTip', 'click', (e) => {
            const b = (e.target && e.target.closest) ? e.target.closest('[data-vertip-go]') : null;
            if (!b) return;
            e.preventDefault();
            if (libScopeOf(tag) === 'wb') return;
            RANOBE_VER_CHECK.at = 0;   /* 更完再问一次，版本对上了提示条自己收起来 */
            onLibReloadRestore(tag).catch(() => { /* 忽略 */ });
        });
        let searchTimer = 0;
        one('Search', 'input', (e) => {
            const st2 = libState(libScopeOf(tag));
            st2.q = String(e.target.value || '');
            if (tag === 'ranobe') atlasCategoryPage = 1;
            st2.page = 1;
            /* 防抖：连着打几个字只渲染最后一次（每敲一下都过一遍全库太奢侈） */
            if (searchTimer) clearTimeout(searchTimer);
            searchTimer = setTimeout(() => {
                searchTimer = 0;
                renderLib(tag).catch(() => { /* 忽略 */ });
            }, 120);
        });
        one('Search', 'change', () => saveSettings(true));
        one('LibWipe', 'click', () => onLibWipeAll(tag));
        one('BuiltinImport', 'click', () => {
            const f = tab.querySelector('[data-dna="' + tag + 'BuiltinFile"]');
            if (f) f.click();
        });
        one('BuiltinFile', 'change', (e) => {
            const f = e.target && e.target.files && e.target.files[0];
            onBuiltinImport(tag, f).catch((err) => toast('导入内置库失败：' + ((err && err.message) || err), 'error'));
            try { e.target.value = ''; } catch (err) { /* 忽略 */ }
        });
        one('BuiltinSrc', 'change', (e) => {
            const v = String((e.target && e.target.value) || 'remote');
            S.ranobeBuiltinSrc = (v === 'custom') ? 'custom' : 'remote';
            RANOBE_CACHE_TRIED = {};
            saveSettings(true);
            toast(S.ranobeBuiltinSrc === 'custom'
                ? '内置库来源：我导入的那份（点「重载内置库」生效）'
                : '内置库来源：远程资料库（点「重载内置库」生效）');
        });
        one('BuiltinExport', 'click', () => onBuiltinExport(tag));
        one('BuiltinDelete', 'click', () => onBuiltinDelete(tag));
        one('Req', 'change', (e) => {
            libState(libScopeOf(tag)).req = String(e.target.value || '');
            saveSettings(true);
        });
        one('SelAll', 'click', () => {
            const scope = libScopeOf(tag);
            const st = libState(scope);
            const q = String(st.q || '').trim().toLowerCase();
            const all = LIB_CACHE[scope] || [];
            if (scope === 'ranobe' && st.view !== 'characters') return;
            const rows = scope === 'ranobe' ? atlasResult(st, all).rows : (q ? all.filter(e => libHit(e, q, scope)) : all);
            const selected = new Set(st.sel || []);
            rows.forEach(e => selected.add(e.k));
            libSaveSel(tag, Array.from(selected));
        });
        one('SelNone', 'click', () => libSaveSel(tag, []));
        one('Run', 'click', () => onLibDna(tag));
        one('Abort', 'click', () => doAbort());
        one('TestPreview', 'click', () => onLibTest(tag, false));
        one('TestLLM', 'click', () => onLibTest(tag, true));
        one('TestClear', 'click', () => { libSetVal(tag, 'TestPrompt', ''); libSetVal(tag, 'TestResult', ''); });
        /* 列表：勾选 + 编辑按钮（事件委托，列表重渲染也不用重绑） */
        const box = tab.querySelector('[data-dna="' + tag + 'List"]');
        if (box) {
            box.addEventListener('change', (e) => {
                const cb = e.target;
                if (!cb || !cb.getAttribute || !cb.hasAttribute('data-libsel')) return;
                const k = cb.getAttribute('data-libsel');
                const scope = libScopeOf(tag);
                const st = libState(scope);
                const cur = new Set(st.sel || []);
                if (cb.checked) cur.add(k); else cur.delete(k);
                st.sel = Array.from(cur);
                saveSettings(true);
                const row = cb.closest ? cb.closest('.dna-lib-row') : null;
                if (row) row.classList.toggle('is-on', !!cb.checked);
                const nm2 = row ? row.querySelector('.dna-lib-name') : null;
                const pv2 = row ? row.querySelector('.dna-lib-meta') : null;
                if (nm2) nm2.style.opacity = cb.checked ? '1' : '.45';
                if (pv2) pv2.style.opacity = cb.checked ? '.85' : '.4';
                libSetText(tag, 'Meta', '共 ' + (LIB_CACHE[scope] || []).length + ' 条 · 已勾选 ' + libPicked(tag).length);
                onTopRows(box);
            });
            box.addEventListener('click', (e) => {
                const delBtn = (e.target && e.target.closest) ? e.target.closest('[data-libdel]') : null;
                if (delBtn) {
                    e.preventDefault();
                    libDeleteEntry(tag, delBtn.getAttribute('data-libdel'));
                    return;
                }
                /* 角色形态说明：v4.6.0 的 variantNotes */
                const vBtn = (e.target && e.target.closest) ? e.target.closest('[data-vnote]') : null;
                if (vBtn) {
                    e.preventDefault();
                    const ct = String(vBtn.getAttribute('data-vnote') || '');
                    const txt = String((RANOBE_VARIANT_NOTES && RANOBE_VARIANT_NOTES[ct]) || '').trim();
                    if (txt) {
                        dnaModalOpen('角色形态说明', '<div style="font-size:.88rem;line-height:1.75;white-space:pre-wrap">'
                            + esc(txt) + '</div>');
                    }
                    return;
                }
                const btn = (e.target && e.target.closest) ? e.target.closest('[data-libedit]') : null;
                if (!btn) return;
                e.preventDefault();
                openLibEntry(tag, btn.getAttribute('data-libedit'), false);
            });
        }
        /* 翻页条挪到了列表外面，单独接它的点击 */
        const pgBox = tab.querySelector('[data-dna="' + tag + 'Pager"]');
        if (pgBox) {
            pgBox.addEventListener('click', (e) => {
                const pg = (e.target && e.target.closest) ? e.target.closest('[data-libpage]') : null;
                if (!pg) return;
                e.preventDefault();
                const st2 = libState(libScopeOf(tag));
                const n = parseInt(pg.getAttribute('data-libpage'), 10);
                if (n >= 1 && n !== st2.page) {
                    st2.page = n;
                    renderLib(tag).catch(() => { /* 忽略 */ });
                }
            });
        }
    });
    /* 发送字段勾选：勾上 = 发，取消 = 不发 */
    tab.querySelector('[data-dna="sendFields"]').addEventListener('change', (e) => {
        const cb = (e.target && e.target.getAttribute) ? e.target.closest('[data-sendfield]') : null;
        if (!cb) return;
        const k = cb.getAttribute('data-sendfield');
        setSendField(k, !!cb.checked);
        const wrap = cb.closest('.dna-sendfield');
        if (wrap) wrap.classList.toggle('is-on', !!cb.checked);
        const fields = tplFields();
        const cnt = tab.querySelector('[data-dna="sendFieldsCount"]');
        if (cnt) cnt.textContent = fields.filter((x) => sendFieldOn(x)).length + ' / ' + fields.length;
        log('发送字段' + (cb.checked ? '打开' : '关闭') + '：' + k);
    });
    tab.querySelector('[data-dna="clearLog"]').addEventListener('click', () => { LOG.length = 0; renderLog(); });

    /* 发送数据 */
    tab.querySelector('[data-dna="sendEnabled"]').addEventListener('change', (e) => {
        S.sendEnabled = !!e.target.checked;
        saveSettings(true);
    });

    bindPresetSection(tab, 'lib');
    bindPresetSection(tab, 'gen');
    bindPresetSection(tab, 'ranobe');
    bindPresetSection(tab, 'batch');
    bindBatchPanel(tab);

    /* ---------- 手动生成：世界书 + 角色 ---------- */
    tab.querySelector('[data-dna="genSource"]').addEventListener('change', (e) => {
        S.genSource = e.target.value === 'chatu8' ? 'chatu8' : 'st';
        S.genEntries = [];       // 两种来源的条目 key 不通用，换来源就清空勾选
        saveSettings(true);
        /* 从智绘姬世界书切回酒馆时，顺手对一次角色卡绑定的书 */
        followCardWorldBook().then(() => loadGenSource()).catch(() => loadGenSource());
    });
    tab.querySelector('[data-dna="genBook"]').addEventListener('change', (e) => {
        S.genBook = e.target.value || '';
        S.genEntries = [];
        /* 用户主动换书 → 关掉跟随，免得下次进角色卡又被改回去 */
        if (S.genBookFollowCard && S.genBook && S.genBook !== cardWorldBook()) {
            S.genBookFollowCard = false;
            const fb = tab.querySelector('[data-dna="genBookFollowCard"]');
            if (fb) fb.checked = false;
            log('手动选世界书「' + S.genBook + '」，已关闭跟随角色卡');
            toast('已手动选书，跟随角色卡世界书已关闭');
        }
        saveSettings(true);
        loadGenSource();
    });
    tab.querySelector('[data-dna="genBookFollowCard"]').addEventListener('change', async (e) => {
        S.genBookFollowCard = !!e.target.checked;
        saveSettings(true);
        const changed = await followCardWorldBook();
        if (changed) {
            log('世界书已跟随角色卡切到「' + S.genBook + '」');
            toast('已切到角色卡的主世界书「' + S.genBook + '」');
            loadGenSource();
        } else {
            renderGenBookHint();
            toast(S.genBookFollowCard ? '已开启：进入角色卡自动切到它的主世界书' : '已关闭：世界书完全手动选');
        }
    });
    tab.querySelector('[data-dna="genReload"]').addEventListener('click', () => loadGenSource());
    tab.querySelector('[data-dna="genEntrySearch"]').addEventListener('input', () => {
        genEntryPage = 1;   /* 搜完从第 1 页看起 */
        renderGenEntries();
    });
    /* 翻页条在列表框外面，单独接它的点击（同档案库的做法） */
    const genEntryPager = tab.querySelector('[data-dna="genEntryPager"]');
    if (genEntryPager) genEntryPager.addEventListener('click', (e) => {
        const pg = (e.target && e.target.closest) ? e.target.closest('[data-genpage]') : null;
        if (!pg) return;
        e.preventDefault();
        const num = parseInt(pg.getAttribute('data-genpage'), 10);
        if (num >= 1 && num !== genEntryPage) {
            genEntryPage = num;
            renderGenEntries();
            /* 翻页后把列表框滚回顶部，不然还停在上一次的滚动位置 */
            const lb = tab.querySelector('[data-dna="genEntryList"]');
            if (lb) lb.scrollTop = 0;
        }
    });
    tab.querySelector('[data-dna="genEntryList"]').addEventListener('click', (e) => {
        const eye = e.target.closest('[data-genlook]');
        if (!eye) return;
        e.preventDefault();
        e.stopPropagation();
        openGenEntryViewer(eye.dataset.genlook);
    });
    tab.querySelector('[data-dna="genEntryAll"]').addEventListener('click', () => setAllGenEntries(true));
    tab.querySelector('[data-dna="genEntryNone"]').addEventListener('click', () => setAllGenEntries(false));
    tab.querySelector('[data-dna="genEntryList"]').addEventListener('change', (e) => {
        const cb = e.target;
        if (!cb || cb.type !== 'checkbox') return;
        const row = cb.closest('[data-genentry]');
        if (!row) return;
        row.classList.toggle('is-on', !!cb.checked);
        const nmEl = row.querySelector('.dna-entry-name');
        const pvEl = row.querySelector('.st-chatu8-entry-preview');
        if (nmEl) nmEl.style.opacity = cb.checked ? '1' : '.45';
        if (pvEl) pvEl.style.opacity = cb.checked ? '.85' : '.4';
        toggleGenEntry(row.dataset.genentry, !!cb.checked);
        onTopRows(row.parentNode);
    });

    /* ---------- 发送数据：世界书条目 → 【世界书数据】 ---------- */
    tab.querySelector('[data-dna="sendWbOn"]').addEventListener('click', () => {
        S.sendWbOn = (S.sendWbOn === false);   /* 取反：关着就打开，开着就关掉 */
        saveSettings();
        renderSendWbOn();
        renderSendInfo();
        try { dnaBanner(S.sendWbOn ? '已开启：勾选的世界书条目会一起发送' : '已关闭：本次不会发送世界书数据', 'ok', 2600); } catch (e) { /* 忽略 */ }
    });
    tab.querySelector('[data-dna="sendSource"]').addEventListener('change', (e) => {
        S.sendSource = e.target.value === 'chatu8' ? 'chatu8' : 'st';
        saveSendSel({ entries: [] });   /* 两种来源的条目 key 不通用，换来源就清空本库勾选 */
        loadSendSource();
    });
    /* 世界书多选：勾上一本就并着读，取消勾选时把它下面的条目勾选一起丢掉（别的书的勾留着） */
    tab.querySelector('[data-dna="sendBookList"]').addEventListener('change', (e) => {
        const cb = e.target;
        if (!cb || cb.type !== 'checkbox') return;
        const row = cb.closest('[data-sendbookrow]');
        if (!row) return;
        const book = row.dataset.sendbookrow;
        const st = sendSelOf();
        const set = new Set(st.books);
        if (cb.checked) set.add(book); else set.delete(book);
        const books = [...set];
        /* 取消勾一本书时，把它名下的条目勾选一起丢掉，别的书原样留着。
           以前这里读的是 st.entries——sendSelOf() 根本没这个字段，
           一勾就抛 TypeError，后面的保存和刷新全没跑，所以只有「全选」看着有效。 */
        const keep = (k) => books.some((b) => String(k).indexOf(b + '::') === 0);
        const always = st.always.filter(keep);
        const filter = st.filter.filter(keep);
        saveSendSel({ books, always, filter, focus: st.focus });
        renderSendBookList(null, { books, follow: false });
        loadSendSource();
    });
    /* 点书名（不是点勾选框）：只看这本书的条目，再点一次回到全部 */
    tab.querySelector('[data-dna="sendBookList"]').addEventListener('click', (e) => {
        const row = (e.target && e.target.closest) ? e.target.closest('[data-sendbookrow]') : null;
        if (!row) return;
        if (e.target && e.target.type === 'checkbox') return;   /* 勾选交给 change，别顺手切筛选 */
        e.preventDefault();
        const book = row.dataset.sendbookrow;
        const st = sendSelOf();
        saveSendSel({ focus: st.focus === book ? '' : book });
        renderSendBookList(null, { books: st.books, follow: false });
        renderSendBookHint();
        renderSendEntries();
    });
    tab.querySelector('[data-dna="sendBookSearch"]').addEventListener('input', () => renderSendBookList(null, null));
    tab.querySelector('[data-dna="sendBookAll"]').addEventListener('click', () => {
        const st = sendSelOf();
        saveSendSel({ books: sendBookNamesCache.slice(), focus: st.focus });
        log('发送数据：已选上全部 ' + sendBookNamesCache.length + ' 本世界书');
        loadSendSource();
    });
    tab.querySelector('[data-dna="sendBookNone"]').addEventListener('click', () => {
        saveSendSel({ books: [], focus: '', entries: [] });
        loadSendSource();
    });
    tab.querySelector('[data-dna="sendBookFollow"]').addEventListener('click', () => {
        saveSendSel({ books: [], focus: '', entries: [] });
        log('发送数据：世界书已回到跟随角色卡');
        toast('已回到跟随角色卡的主世界书');
        loadSendSource();
    });
    tab.querySelector('[data-dna="sendReload"]').addEventListener('click', () => loadSendSource());
    tab.querySelector('[data-dna="sendEntrySearch"]').addEventListener('input', () => renderSendEntries());
    tab.querySelector('[data-dna="sendBanSave"]').addEventListener('click', () => {
        const ta = tab.querySelector('[data-dna="sendBanWords"]');
        S.sendBanWords = String((ta && ta.value) || '');
        sendBanCache = { raw: null, set: null };   /* 强制下次判定重算 */
        saveSettings(true);
        renderSendBan();
        dnaBanner('禁词已保存：' + sendBanAll().size + ' 条', 'ok', 2000);
        log('「发送数据」禁词表已更新为 ' + sendBanAll().size + ' 条（内置默认为 ' + SEND_HIT_BAN.size + ' 条）');
    });
    tab.querySelector('[data-dna="sendEntryBanSave"]').addEventListener('click', () => {
        const ta = tab.querySelector('[data-dna="sendEntryBan"]');
        S.sendEntryBan = String((ta && ta.value) || '');
        sendEntryBanCache = { raw: null, words: [] };
        saveSettings(true);
        renderSendEntryBan();
        renderSendInfo();
        dnaBanner('条目禁用表已保存', 'ok', 2000);
        log('「发送数据」条目禁用表已更新：' + sendEntryBanWords().length + ' 个词'
            + '（当前挡掉 ' + sendEntriesCache.filter((e) => sendEntryBanned(e)).length + ' 条）');
    });
    tab.querySelector('[data-dna="sendEntryBanReset"]').addEventListener('click', () => {
        S.sendEntryBan = '';
        sendEntryBanCache = { raw: null, words: [] };
        saveSettings(true);
        renderSendEntryBan();
        renderSendInfo();
        dnaBanner('条目禁用表已清空', 'ok', 2000);
    });
    tab.querySelector('[data-dna="sendBanReset"]').addEventListener('click', () => {
        S.sendBanWords = '';
        sendBanCache = { raw: null, set: null };
        saveSettings(true);
        renderSendBan();
        dnaBanner('已恢复成内置的 ' + SEND_HIT_BAN.size + ' 条禁词', 'ok', 2400);
    });
    tab.querySelector('[data-dna="sendEntryAllAlways"]').addEventListener('click', () => setAllSendEntries('always'));
    tab.querySelector('[data-dna="sendEntryAllFilter"]').addEventListener('click', () => setAllSendEntries('filter'));
    tab.querySelector('[data-dna="sendEntryNone"]').addEventListener('click', () => setAllSendEntries(''));
    tab.querySelector('[data-dna="sendClear"]').addEventListener('click', () => {
        saveSendSel({ entries: [] });
        renderSendEntries();
        toast('已清空当前库的世界书勾选');
    });
    tab.querySelector('[data-dna="sendEntryList"]').addEventListener('change', (e) => {
        const cb = e.target;
        if (!cb || cb.type !== 'checkbox') return;
        const row = cb.closest('[data-sendentry]');
        if (!row) return;
        row.classList.toggle('is-on', !!cb.checked);
        toggleSendEntry(row.dataset.sendentry, !!cb.checked);
        onTopRows(row.parentNode);
    });
    /* 组头：点一下展开/收起这本世界书的条目 */
    tab.querySelector('[data-dna="sendEntryList"]').addEventListener('click', (e) => {
        /* 组头的「实时」：开 / 关这本书的自动跟随 */
        const lb = e.target && e.target.closest ? e.target.closest('[data-sendgrouplive]') : null;
        if (lb) {
            e.preventDefault();
            e.stopPropagation();
            const bkName = lb.getAttribute('data-sendgrouplive') || '';
            const stNow = sendSelOf();
            const curLive = (stNow.live || {})[bkName] || '';
            const bArr = sendEntriesCache.filter((x) => sendBookOfKey(x.key) === bkName);
            const bA = new Set(stNow.always);
            const bF = new Set(stNow.filter);
            /* 关着的时候：整本已经全是触发就按触发开，否则按常驻开；开着就直接关掉 */
            const allTrigger = bArr.length > 0 && bArr.every((x) => bF.has(x.key) && !bA.has(x.key));
            setSendBookLive(bkName, curLive ? '' : (allTrigger ? 'filter' : 'always'));
            return;
        }
        /* 组头的「常驻 / 触发」：整本书一键设置，别冒泡去触发展开收起 */
        const mb = e.target && e.target.closest ? e.target.closest('[data-sendgroupmode]') : null;
        if (mb) {
            e.preventDefault();
            e.stopPropagation();
            setSendBookMode(mb.getAttribute('data-sendgroupbook') || '', mb.getAttribute('data-sendgroupmode') || '');
            return;
        }
        const hd = e.target && e.target.closest ? e.target.closest('[data-sendgrouptoggle]') : null;
        if (!hd) return;
        e.preventDefault();
        e.stopPropagation();
        const book = hd.getAttribute('data-sendgrouptoggle') || '';
        if (sendOpenBooks.has(book)) sendOpenBooks.delete(book); else sendOpenBooks.add(book);
        renderSendEntries();
    });
    /* 模式胶囊：点「常驻」或「触发」切换，再点一次同一个就取消勾选 */
    tab.querySelector('[data-dna="sendEntryList"]').addEventListener('click', (e) => {
        const b = e.target && e.target.closest ? e.target.closest('[data-sendmode]') : null;
        if (!b) return;
        const row = b.closest('[data-sendentry]');
        if (!row) return;
        e.preventDefault();
        e.stopPropagation();
        const key = row.dataset.sendentry;
        const want = b.dataset.sendmode === 'filter' ? 'filter' : 'always';
        setSendEntryMode(key, sendModeOf(key) === want ? '' : want);
        renderSendEntries();
    });
    tab.querySelector('[data-dna="genCharSearch"]').addEventListener('input', () => renderGenChars());
    tab.querySelector('[data-dna="genCharAll"]').addEventListener('click', () => setAllGenChars(true));
    tab.querySelector('[data-dna="genCharNone"]').addEventListener('click', () => setAllGenChars(false));
    tab.querySelector('[data-dna="genCharList"]').addEventListener('change', (e) => {
        const cb = e.target;
        if (!cb || cb.type !== 'checkbox') return;
        const row = cb.closest('[data-genchar]');
        if (!row) return;
        row.classList.toggle('is-on', !!cb.checked);
        const nmEl = row.querySelector('.dna-entry-name');
        const pvEl = row.querySelector('.st-chatu8-entry-preview');
        if (nmEl) nmEl.style.opacity = cb.checked ? '1' : '.45';
        if (pvEl) pvEl.style.opacity = cb.checked ? '.85' : '.4';
        toggleGenChar(row.dataset.genchar, !!cb.checked);
        onTopRows(row.parentNode);
    });
    tab.querySelector('[data-dna="genExtraAdd"]').addEventListener('click', () => {
        const inp = tab.querySelector('[data-dna="genExtraName"]');
        const nm = String((inp && inp.value) || '').trim();
        if (!nm) return;
        const list = new Set(S.genExtraChars || []);
        list.add(nm);
        S.genExtraChars = [...list];
        if (inp) inp.value = '';
        saveSettings(true);
        renderGenExtra();
        renderGenInfo();
    });
    tab.querySelector('[data-dna="genExtraName"]').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); tab.querySelector('[data-dna="genExtraAdd"]').click(); }
    });
    tab.querySelector('[data-dna="genExtraList"]').addEventListener('click', (e) => {
        const x = e.target.closest('[data-genextra]');
        if (!x) return;
        S.genExtraChars = (S.genExtraChars || []).filter((n) => n !== x.dataset.genextra);
        saveSettings(true);
        renderGenExtra();
        renderGenInfo();
    });
    tab.querySelector('[data-dna="genInstruction"]').addEventListener('change', (e) => {
        S.genInstruction = e.target.value || '';
        saveSettings(true);
    });
    tab.querySelector('[data-dna="genOutfitSearch"]').addEventListener('input', () => renderGenOutfits());
    tab.querySelector('[data-dna="genOutfitAll"]').addEventListener('click', () => setAllGenOutfits(true));
    tab.querySelector('[data-dna="genOutfitNone"]').addEventListener('click', () => setAllGenOutfits(false));
    tab.querySelector('[data-dna="genOutfitList"]').addEventListener('change', (e) => {
        const cb = e.target;
        if (!cb || cb.type !== 'checkbox') return;
        const row = cb.closest('[data-genoutfit]');
        if (!row) return;
        row.classList.toggle('is-on', !!cb.checked);
        const nmEl = row.querySelector('.dna-entry-name');
        const pvEl = row.querySelector('.st-chatu8-entry-preview');
        if (nmEl) nmEl.style.opacity = cb.checked ? '1' : '.45';
        if (pvEl) pvEl.style.opacity = cb.checked ? '.85' : '.4';
        toggleGenOutfit(row.dataset.genoutfit, !!cb.checked);
        onTopRows(row.parentNode);
    });
    tab.querySelector('[data-dna="genRunWorld"]').addEventListener('click', () => onGenDna('world'));
    tab.querySelector('[data-dna="genRunChars"]').addEventListener('click', () => onGenDna('chars'));

    tab.querySelector('[data-dna="genRunMix"]').addEventListener('click', () => onGenDna('mix'));

    /* ③ 按导入文本生成 */
    tab.querySelector('[data-dna="genTxtPick"]').addEventListener('click', () => onGenTxtPick());
    tab.querySelector('[data-dna="genTxtClearFile"]').addEventListener('click', () => onGenTxtClearFile());
    tab.querySelector('[data-dna="genTxtFile"]').addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        onGenTxtFileChosen(f);
        e.target.value = '';       /* 同一个文件再选一次也要能触发 */
    });
    tab.querySelector('[data-dna="genTxtContent"]').addEventListener('input', (e) => {
        genTxtBody = e.target.value || '';
        genTxtRefresh();
    });
    tab.querySelector('[data-dna="genTxtChunk"]').addEventListener('change', (e) => {
        S.genTxtChunk = clampInt(e.target.value, 0, 200000, 3000);
        e.target.value = String(S.genTxtChunk);
        S.genTxtPart = 0;
        saveSettings(true);
        genTxtRefreshSeg();
    });
    tab.querySelector('[data-dna="genTxtPart"]').addEventListener('change', (e) => {
        S.genTxtPart = clampInt(e.target.value, 0, 9999, 0);
        saveSettings(true);
        genTxtRefreshSeg();
    });
    tab.querySelector('[data-dna="genTxtResplit"]').addEventListener('click', () => {
        genTxtRefreshSeg();
        toast('已按当前上限重新分段');
    });
    tab.querySelector('[data-dna="genTxtContent"]').addEventListener('change', () => genTxtRefreshSeg());
    tab.querySelector('[data-dna="genRunText"]').addEventListener('click', () => onGenDna('text'));
    tab.querySelector('[data-dna="genClear"]').addEventListener('click', () => {
        S.genEntries = [];
        S.genChars = [];
        S.genExtraChars = [];
        saveSettings(true);
        onGenTxtClearFile();
        renderGenEntries();
        renderGenChars();
        log('已清空手动生成的选择');
    });

    /* 正则 & 测试工具（档案库这套：正文过正则 → 组装 → 试跑） */
    tab.querySelector('[data-dna="testRegex"]').addEventListener('click', onTestRegex);
    tab.querySelector('[data-dna="testAssemble"]').addEventListener('click', onTestAssemble);
    tab.querySelector('[data-dna="testLLM"]').addEventListener('click', onTestLLM);
    tab.querySelector('[data-dna="aiReplyLibCopy"]').addEventListener('click', () => copyAiReply('lib'));
    tab.querySelector('[data-dna="aiReplyLibClear"]').addEventListener('click', () => clearAiReply('lib'));
    tab.querySelector('[data-dna="aiReplyGenCopy"]').addEventListener('click', () => copyAiReply('gen'));
    tab.querySelector('[data-dna="aiReplyGenClear"]').addEventListener('click', () => clearAiReply('gen'));
    const saveAllBtn = tab.querySelector('[data-dna="saveAll"]');
    if (saveAllBtn) saveAllBtn.addEventListener('click', () => onSaveAll());
    const checkUpdBtn = tab.querySelector('[data-dna="checkUpdate"]');
    if (checkUpdBtn) checkUpdBtn.addEventListener('click', () => checkDnaUpdate(true));
    const doUpdBtn = tab.querySelector('[data-dna="doUpdate"]');
    if (doUpdBtn) doUpdBtn.addEventListener('click', () => applyDnaUpdate());
    renderUpdateState(S.remoteVersion || '', !!S.updateAvailable, 'init');
    try {
        ['lib', 'gen', 'ranobe', 'batch'].forEach((sc) => {
            const pb = tab.querySelector('[data-dna="' + dkey(sc, 'stProxy') + '"]');
            if (!pb) return;
            pb.addEventListener('click', () => {
                const willOn = !stProxyOn(sc);
                setStProxy(sc, willOn);
                toast(willOn ? '已启用酒馆后端代理：请求改由酒馆转发' : '已关闭酒馆后端代理：恢复前端直连', willOn ? 'success' : 'info');
            });
        });
        renderStProxyBtns();
    } catch (e) { /* 忽略 */ }
    try {
        renderDnaChangelog();
        const logToggle = tab.querySelector('[data-dna="logToggle"]');
        const logList = tab.querySelector('[data-dna="logList"]');
        if (logToggle && logList) {
            logList.style.display = logToggle.classList.contains('open') ? '' : 'none';
            logToggle.addEventListener('click', () => {
                const open = logToggle.classList.toggle('open');
                logList.style.display = open ? '' : 'none';
            });
        }
    } catch (e) { /* 忽略 */ }
    tab.querySelector('[data-dna="clearTest"]').addEventListener('click', () => {
        ['testInput', 'testCleaned', 'testPrompt', 'testResult'].forEach((k) => setTestField(k, ''));
        testHint('');
    });

    /* 测试工具（手动生成这套：用当前勾选的条目/角色组装 → 预览或试跑，不写档案） */
    const genPrev = tab.querySelector('[data-dna="genTestPreview"]');
    if (genPrev) genPrev.addEventListener('click', onGenTestPreview);
    const genRun = tab.querySelector('[data-dna="genTestLLM"]');
    if (genRun) genRun.addEventListener('click', onGenTestLLM);
    const genClear = tab.querySelector('[data-dna="genClearTest"]');
    if (genClear) genClear.addEventListener('click', () => {
        ['genTestPrompt', 'genTestResult'].forEach((k) => {
            const ta = tab.querySelector('[data-dna="' + k + '"]');
            if (ta) ta.value = '';
        });
        const h = tab.querySelector('[data-dna="genTestHint"]');
        if (h) h.textContent = '';
    });

    bindProfileSection(tab, 'lib');
    bindProfileSection(tab, 'gen');
    bindProfileSection(tab, 'ranobe');
    bindProfileSection(tab, 'batch');

    /* 智绘姬那边换配置时，这边两套都跟着刷新 */
    try {
        const chSel = document.querySelector('#ch-llm_profile_select');
        if (chSel && chSel.dataset.dnaWatch !== '1') {
            chSel.dataset.dnaWatch = '1';
            chSel.addEventListener('change', () => setTimeout(() => {
                ['lib', 'gen', 'ranobe'].forEach((sc) => { fillProfileSelect(sc); renderConfigDetail(sc); updateModelHint(sc); });
            }, 80));
        }
    } catch (e) { /* 忽略 */ }

    const lockAllBtn = tab.querySelector('[data-dna="lockAll"]');
    if (lockAllBtn) lockAllBtn.addEventListener('click', () => setAllLocks(true));
    const unlockAllBtn = tab.querySelector('[data-dna="unlockAll"]');
    if (unlockAllBtn) unlockAllBtn.addEventListener('click', () => setAllLocks(false));

    tab.querySelector('[data-dna="export"]').addEventListener('click', exportRecords);
    tab.querySelector('[data-dna="import"]').addEventListener('click', () => tab.querySelector('[data-dna="file"]').click());
    tab.querySelector('[data-dna="file"]').addEventListener('change', importRecords);

    /* 档案模板 */
    const tplSel = tab.querySelector('[data-dna="tplSelect"]');
    if (tplSel) tplSel.addEventListener('change', () => onTplSelect(tplSel));
    const tplLockBtn = tab.querySelector('[data-dna="tplLock"]');
    if (tplLockBtn) tplLockBtn.addEventListener('click', () => toggleTplLock());
    tab.querySelector('[data-dna="tplNew"]').addEventListener('click', onTplNew);
    tab.querySelector('[data-dna="tplEdit"]').addEventListener('click', onTplEdit);
    tab.querySelector('[data-dna="tplExport"]').addEventListener('click', onTplExport);
    tab.querySelector('[data-dna="tplImport"]').addEventListener('click', () => tab.querySelector('[data-dna="tplFile"]').click());
    tab.querySelector('[data-dna="tplFile"]').addEventListener('change', onTplImport);
    tab.querySelector('[data-dna="tplDelete"]').addEventListener('click', onTplDelete);
    tab.querySelector('[data-dna="tplReset"]').addEventListener('click', onTplReset);
    tab.querySelector('[data-dna="clearAll"]').addEventListener('click', () => {
        const b = bucket(cardKey(), false);
        const n = b ? Object.keys(b.entries).length : 0;
        if (!n) { toast('本库还是空的'); return; }
        if (!confirm('确定清空「' + cardLabel() + '」的 ' + n + ' 份档案？此操作不可撤销。')) return;
        S.records[cardKey()] = { card: cardLabel(), entries: {}, updated: Date.now() };
        saveSettings(true);
        selected = null;
        renderList();
        log('已清空本库档案（' + n + ' 份）');
    });

    const searchBox = tab.querySelector('[data-dna="search"]');
    if (searchBox) {
        searchBox.addEventListener('input', () => {
            searchTerm = String(searchBox.value || '');
            renderList();
        });
    }

    tab.querySelector('[data-dna="list"]').addEventListener('click', (e) => {
        /* 栏位开关按钮不在 .dna-item 里面，必须先单独处理 */
        if (e.target.closest('[data-act="globalToggle"]')) {
            e.stopPropagation();
            setGlobalBox(!globalBoxOn());
            return;
        }
        const row = e.target.closest('.dna-item');
        if (!row) return;
        const name = row.dataset.name;
        if (e.target.closest('[data-act="lock"]')) {
            e.stopPropagation();
            toggleLock(name);
            return;
        }
        /* 手动选择当前形态：把 [当前] 挪到这条上，同组其它形态转 [非当前]。
           发送数据本来只挑「正文点名的形态，没有就挑 [当前]」，所以切完立刻生效。 */
        if (e.target.closest('[data-act="formcur"]')) {
            e.stopPropagation();
            const fi = formInfo(name);
            if (isLocked(name)) { toast('「' + name + '」已锁定，先解锁再切换形态', 'error'); return; }
            const changed = setCurrentForm(fi.base, name);
            if (!changed.length) { toast('没有可切换的形态'); return; }
            saveSettings(true);
            const nowCur = changed.filter((c) => c.to.indexOf('[当前]') >= 0)[0];
            if (nowCur && selected === name) selected = nowCur.to;
            renderList();
            const fname = fi.form || '本体';
            toast('「' + fi.base + '」的当前形态已切到「' + fname + '」');
            log('手动切换形态：' + fi.base + ' → ' + fname + '（[当前] 已移过去）');
            return;
        }
        if (e.target.closest('[data-act="force"]')) {
            e.stopPropagation();
            toggleForceSend(name);
            return;
        }
        if (e.target.closest('[data-act="edit"]')) {
            e.stopPropagation();
            openRecordEditor(name);
            return;
        }
        if (e.target.closest('[data-act="del"]')) {
            if (!confirm('删除「' + name + '」的档案？')) return;
            deleteRecord(name);
            if (selected === name) selected = null;
            renderList();
            log('已删除「' + name + '」');
            return;
        }
        if (e.target.closest('[data-act="global"]')) {
            e.stopPropagation();
            toggleGlobalRecord(name);
            return;
        }
        if (e.target.closest('[data-act="copyLocal"]')) {
            e.stopPropagation();
            copyGlobalToLocal(name);
            return;
        }
        if (e.target.closest('[data-act="export"]')) {
            e.stopPropagation();
            const rec = currentEntries()[name];
            if (rec) exportOneRecord(name, rec);
            return;
        }
        /* 底部详情编辑页已删除：点角色块不再展开第二套编辑界面，改档案走条目上的小铅笔 */
    });

    tab.querySelector('[data-dna="detail"]').addEventListener('click', (e) => {
        /* 历史存档：点「查看」就地展开那一版全文（再点收起） */
        const hvBtn = e.target.closest('[data-histview]');
        if (hvBtn && selected) {
            const i = parseInt(hvBtn.getAttribute('data-histview'), 10);
            const key = selected + '#' + (isNaN(i) ? 0 : i);
            viewingHist = (viewingHist === key) ? '' : key;
            renderList();
            return;
        }
        /* 历史存档：点「回档」把这条档案写回那一版 */
        const hrBtn = e.target.closest('[data-histrestore]');
        if (hrBtn && selected) {
            if (hrBtn.disabled) { toast('这条档案已锁定，先解锁再回档', 'error'); return; }
            const i = parseInt(hrBtn.getAttribute('data-histrestore'), 10);
            onHistRestore(selected, isNaN(i) ? 0 : i);
            return;
        }
        /* 详情里的锁按钮 */
        const lockBtn = e.target.closest('[data-lockdetail]');
        if (lockBtn && selected) {
            toggleLock(selected);
            return;
        }
        /* 改名：整条档案换个键，字段内容 / 锁 / 形态标记都跟着走 */
        const rnBtn = e.target.closest('[data-rename]');
        if (rnBtn && selected) {
            openRenameModal(selected);
            return;
        }
        /* 手动把某个形态设为当前 */
        const curBtn = e.target.closest('[data-formcur]');
        if (curBtn && selected) {
            const base = curBtn.dataset.formcur;
            const nm = curBtn.dataset.formname;
            if (isLocked(nm)) { toast('「' + nm + '」已锁定，先解锁再切换', 'error'); return; }
            const changed = setCurrentForm(base, nm);
            if (!changed.length) { toast('没有可切换的形态'); return; }
            saveSettings(true);
            const nowCur = changed.filter((c) => c.to.indexOf('[当前]') >= 0)[0];
            selected = nowCur ? nowCur.to : selected;
            renderList();
            const fname = formInfo(nm).form || '本体';
            toast('「' + base + '」的当前形态已切到「' + fname + '」');
            log('手动切换形态：' + base + ' → ' + fname + '（[当前] 已移过去）');
            return;
        }
        /* 单个字段的小锁 */
        const flBtn = e.target.closest('[data-lockfield]');
        if (flBtn && selected) {
            toggleFieldLock(selected, flBtn.dataset.lockfield);
            return;
        }
        const histViewBtn = e.target.closest('[data-recedit-histview]');
        if (histViewBtn && selected) {
            openRecordHistoryView(selected, parseInt(histViewBtn.getAttribute('data-recedit-histview'), 10) || 0);
            return;
        }
        const histRestoreBtn = e.target.closest('[data-recedit-histrestore]');
        if (histRestoreBtn && selected) {
            dnaModalClose();
            onHistRestore(selected, parseInt(histRestoreBtn.getAttribute('data-recedit-histrestore'), 10) || 0);
            return;
        }
        const act = e.target.closest('[data-copy]');
        if (!act || !selected) return;
        const rec = currentEntries()[selected];
        if (!rec) return;
        const what = act.dataset.copy;
        if (what === 'all') copyText(buildContent(rec), '已复制完整档案');
        else copyText(String(rec[what] || ''), '已复制「' + what + '」');
    });

    fill();
    renderLog();
}

function copyText(text, okMsg) {
    const done = () => toast(okMsg);
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
            return;
        }
    } catch (e) { /* ignore */ }
    fallbackCopy(text, done);
}

function fallbackCopy(text, done) {
    try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
    } catch (e) {
        toast('复制失败，请手动选中', 'error');
    }
}

function updateModelHint(scope) {
    const hint = document.querySelector('#dna-tab [data-dna="' + dkey(scope, 'modelHint') + '"]');
    if (!hint) return;
    let ch = null;
    try { ch = extension_settings[CHATU8]; } catch (e) { ch = null; }
    const list = allProfiles();
    const names = Object.keys(list);
    if (!ch) {
        hint.textContent = '没找到智绘姬的配置，请确认智绘姬扩展已启用。';
        return;
    }
    if (!names.length) {
        hint.textContent = '智绘姬里还没有任何 LLM 配置。点「去 LLM 页签编辑」新建一份，填好地址、Key、模型即可。';
        return;
    }
    const p = chatu8Profile(scope);
    if (!p) {
        hint.textContent = '当前选中的配置不存在了，请在上面的下拉框里重新选一份。';
        return;
    }
    if (String(p.channel_type || 'openai') === 'vertex') {
        const cr = p.vertex_credentials;
        if (!cr || !cr.client_email) { hint.textContent = '这份配置是 Vertex 渠道，还没导入 GCP 服务账号凭据：在下面「GCP 凭据」点「导入凭据 JSON」。'; return; }
        if (!String(p.vertex_model || '').trim()) { hint.textContent = '这份配置是 Vertex 渠道，还没填 Vertex 模型：在下面「Vertex 模型」里填一个。'; return; }
        hint.textContent = '记录时走 Vertex 渠道（' + String(p.vertex_model) + ' · ' + String(p.vertex_location || 'us-central1') + '，共 ' + names.length + ' 份配置可选）。';
        return;
    }
    if (!String(p.api_url || '').trim()) { hint.textContent = '这份配置还没填 API Base URL，去 LLM 页签补上。'; return; }
    if (!String(p.model || '').trim()) { hint.textContent = '这份配置还没选模型，去 LLM 页签选一个。'; return; }
    hint.textContent = '记录时会用这份配置（共 ' + names.length + ' 份配置可选）。要改里面的内容，去 LLM 页签编辑。';
}

function updateDerivedUI() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const autoState = tab.querySelector('[data-dna="autoState"]');
    if (autoState) {
        const needC = clampInt(S.autoMinChars, 0, 100000, 0);
        autoState.textContent = S.autoScan
            ? ('自动记录已开启 · 每 ' + S.autoEvery + ' 层' + (needC > 0 ? (' · 正文≥' + needC + ' 字') : ''))
            : '自动记录已关闭';
    }
    /* 楼层倒计时：把「每 N 层」调小时立刻跟着降，面板重建后数字也照原样回来 */
    if (CD.left > cdStartNum()) CD.left = cdStartNum();
    cdRender();
    const dot = tab.querySelector('.dna-dot');
    if (dot) {
        dot.classList.toggle('dna-dot-on', !!S.enabled && !scanning);
        dot.classList.toggle('dna-dot-busy', !!scanning);
    }
    const label = tab.querySelector('[data-dna="cardLabel"]');
    if (label) label.textContent = cardLabel();
    const hint = tab.querySelector('[data-dna="storeHint"]');
    if (hint) {
        const fm = followMode();
        hint.textContent = fm === 'global'
            ? '全局共用一份：所有角色卡、所有存档看到的是同一份档案库'
            : (fm === 'card'
                ? '跟随角色卡：同一张角色卡的所有存档共用一份档案库'
                : '跟随角色卡存档：每张角色卡的每个存档各一份，切换存档自动切换档案库');
    }
    refreshLLMCard();
    renderRegexInfo();
    applyUiMode();
    /* 复位防重入标记：面板以后再被重建，还能再自愈一次 */
    try { delete tab.dataset.binding; } catch (e) { /* 忽略 */ }
}

function refreshLLMCard() {
    ['lib', 'gen', 'ranobe'].forEach((sc) => {
        fillProfileSelect(sc);
        renderConfigDetail(sc);
        updateModelHint(sc);
    });
}

/* 搜索：角色名 / 本名 / 形态名 / 别称 任意一个包含搜索词就算命中 */
function hitSearch(x, q, entries) {
    if (!q) return true;
    const rec = (entries && entries[x.name]) || {};
    const bag = [x.name, x.info.base, x.info.form, String(rec[ALIAS_FIELD] || ''), String(rec['姓名'] || '')];
    return bag.some((v) => String(v == null ? '' : v).toLowerCase().indexOf(q) >= 0);
}

/* 单条档案的列表行 HTML（从 renderList 里抽出来，全局角色栏位和普通列表共用同一套渲染）。 */
function dnaItemHtml(x, entries, gMap, selected, opt) {
        const n = x.name;
        const rec = entries[n] || {};
        const active = (selected === n) ? ' dna-item-active' : '';
        const lk = !!rec._locked;
        const forced = !!rec._forceSend;
        const fi = x.info;
        const aliases = aliasSplit(rec[ALIAS_FIELD]);
        const aliasHtml = aliases.length
            ? '<span class="dna-item-alias" title="别称：' + esc(aliases.join(ALIAS_SEP)) + '">' + esc(aliases.join(ALIAS_SEP)) + '</span>'
            : '';
        /* 形态档案：显示「本名 · 形态名」+ 状态徽标，一眼看出是同一个人的不同形态 */
        const nameHtml = fi.isForm
            ? ('<span class="dna-form-base">' + esc(fi.base) + '</span>' +
                (fi.form ? '<span class="dna-form-sep">·</span><span class="dna-form-name">' + esc(fi.form) + '</span>' : '') +
                (fi.tag ? '<span class="dna-form-tag' +
                    (fi.isCurrent ? ' is-cur' : (fi.isSealed ? ' is-seal' : '')) + '">' + esc(fi.tag) + '</span>' : ''))
            : esc(n);
        /* 第二行小字：更新时间 + 这条现在的状态（强制发送 / 已锁定） */
        const subBits = [esc(fmtTime(rec._updated))];
        if (forced) subBits.push('强制发送');
        if (rec._global) subBits.push('全局');
        if (lk) subBits.push('已锁定');
        return '<div class="dna-item' + active + (lk ? ' dna-item-locked' : '') + (fi.isForm ? ' dna-item-form' : '') + '" data-name="' + esc(n) + '">' +
            '<span class="dna-item-main">' +
            '<span class="dna-item-name-row">' +
            '<span class="dna-item-name">' + (lk ? '<i class="fa-solid fa-lock dna-lock-ico"></i>' : '') + nameHtml + aliasHtml + '</span>' +
            (fi.isForm && !fi.isCurrent && !fi.isSealed
                ? '<button class="dna-mini dna-mini-formcur" data-act="formcur" title="手动设为当前形态：切换后发送数据优先带这个形态，同组其它形态自动标成 [非当前]"><i class="fa-solid fa-thumbtack"></i></button>'
                : '') +
            (opt ? '<button class="dna-mini dna-copy-to-local" data-act="copyLocal" title="把这条全局角色复制一份到当前角色卡的档案库（全局那份原样不动）"><i class="fa-solid fa-clone"></i><span>复制到本卡</span></button>' : '') +
            '</span>' +
            '<span class="dna-item-sub">' + subBits.join(' · ') + '</span>' +
            '</span>' +
            '<span class="dna-item-acts">' +
            '<button class="dna-mini dna-mini-lock' + (lk ? ' is-locked' : '') + '" data-act="lock" title="' +
            (lk ? '已锁定：AI 不会改这条（点一下解锁）' : '未锁定：点一下锁住，AI 就不会再改这条') + '">' +
            '<i class="fa-solid ' + (lk ? 'fa-lock' : 'fa-lock-open') + '"></i></button>' +
            /* 点亮与否只看「这条记录自己有没有 _global 标记」，不看"名字在不在全局库里"：
               从全局复制过来的副本是同名但不同身份，它本身就是本卡档案，应该显示成「未全局」。
               全局区里传进来的就是全局那份，_global 为真，自然是亮的。 */
            '<button class="dna-mini dna-mini-global' + (rec._global ? ' is-on' : '') + '" data-act="global" title="' +
            (rec._global ? '已是全局角色：任何角色卡与存档都能看到这条（点一下取消）' : (gMap[n] ? '本卡档案：全局库里已经有同名角色，不能再设为全局' : '设为全局角色：以后任何角色卡、任何存档都能看到这条档案')) + '">' +
            '<i class="fa-solid fa-globe"></i></button>' +
            '<button class="dna-mini dna-mini-force' + (forced ? ' is-on' : '') + '" data-act="force" title="' +
            (forced ? '强制发送已开：以后每次发送都会带上这条（不管正文提没提到）' : '强制发送：打开后每次发送都会带上这条档案，不管正文提没提到') + '">' +
            '<i class="fa-solid fa-paper-plane"></i></button>' +
            '<button class="dna-mini" data-act="edit" title="编辑这条档案：名字 + 所有字段内容"><i class="fa-solid fa-pen"></i></button>' +
            '<button class="dna-mini dna-mini-export" data-act="export" title="导出这一条档案（.json 文件）"><i class="fa-solid fa-file-export"></i></button>' +
            '<button class="dna-mini dna-mini-del" data-act="del" title="删除">×</button>' +
            '</span>' +
            '</div>';
}

/* ---------- 全局角色栏位（每张角色卡可以单独关掉） ---------- */
function globalBoxOn() {
    const off = S.globalOffCards;
    if (!off || typeof off !== 'object') return true;
    return !off[cardBaseKey()];
}

function setGlobalBox(on) {
    if (!S.globalOffCards || typeof S.globalOffCards !== 'object') S.globalOffCards = {};
    const k = cardBaseKey();
    if (on) delete S.globalOffCards[k];
    else S.globalOffCards[k] = true;
    saveSettings(true);
    log(on ? '本角色卡已启用「全局角色」栏位' : '本角色卡已关闭「全局角色」栏位（这些档案不显示、也不参与发送）');
    renderList();
}

/* 把一条全局角色复制一份到当前角色卡的档案库；全局那份原样不动 */
function copyGlobalToLocal(name) {
    /* 「全局共用一份」模式下当前库就是共用库本身，复制等于往同一个库里写同名条目，
       看着就像什么都没发生，所以先说清楚。 */
    if (cardKey() === SHARED) {
        toast('当前是「全局共用一份」模式：所有档案本来就在同一个库里，不需要复制', 'info');
        return false;
    }
    const g = S.records[SHARED];
    const rec = g && g.entries && g.entries[name];
    if (!rec) { toast('全局库里找不到「' + name + '」', 'error'); return false; }
    const cur = bucket(cardKey(), true);
    if (!cur) { toast('找不到当前档案库：先选中一张角色卡再试', 'error'); return false; }
    /* 名字必须保持原样：DNA 档案是靠名字匹配角色 / 形态的，加「（副本）」会被当成另一个角色。
       本卡已经有同名档案时问一句要不要覆盖，既不偷偷覆盖，也不改名。 */
    if (cur.entries[name]) {
        if (!confirm('本卡已经有「' + name + '」这条档案了。\n用全局那份覆盖它吗？（本卡原来的内容会被替换）')) {
            toast('已取消，没有复制');
            return false;
        }
    }
    let copy;
    try { copy = JSON.parse(JSON.stringify(rec)); } catch (e) { toast('复制失败：档案内容不是标准 JSON', 'error'); return false; }
    delete copy._global;
    copy._updated = Date.now();
    cur.entries[name] = copy;
    cur.updated = Date.now();
    saveSettings(true);
    log('已把全局角色「' + name + '」复制到当前档案库（同名，已覆盖或新建）');
    toast('已复制到本卡档案库：' + name);
    renderList();
    return true;
}

/* 全局角色栏位：开关 + 列表。关掉时仍然显示这块（不然就再也开不回来了）。 */
function dnaGlobalBoxHtml(on, glOrdered, entries, gMap, selected) {
    const head = '<div class="dna-global-head">' +
        '<span class="dna-global-title"><i class="fa-solid fa-globe"></i> 全局角色 <span class="dna-count">' + glOrdered.length + '</span></span>' +
        '<button class="st-chatu8-btn dna-btn-sm dna-global-toggle' + (on ? ' is-on' : '') + '" data-act="globalToggle" title="' +
        (on ? '本角色卡已启用：点一下关闭（关闭后这些档案在本卡不显示、也不参与发送）' : '本角色卡已关闭：点一下重新启用') + '">' +
        (on ? '本卡已启用' : '本卡已关闭') + '</button>' +
        '</div>';
    let body;
    if (!on) {
        body = '<div class="dna-global-empty">本角色卡已关闭「全局角色」栏位：这些档案不显示、也不会参与发送。点右上角按钮可以重新启用。</div>';
    } else if (!glOrdered.length) {
        const hasAny = Object.keys(gMap || {}).length > 0;
        body = '<div class="dna-global-empty">' + (hasAny
            ? '没有匹配当前搜索的全局角色。'
            : '这里还没有全局角色。在下面任意一条档案上点小地球图标，它就会挪到这里来，之后所有角色卡都能看到。') + '</div>';
    } else {
        body = '<div class="dna-global-list">' + glOrdered.map((y) => dnaItemHtml(y, gMap, gMap, selected, true)).join('') + '</div>';
    }
    return '<div class="dna-global-box' + (on ? '' : ' is-off') + '">' + head + body + '</div>';
}

/* ═══════════ 批量重做页签（勾一批档案 → 按当前模板分批重写） ═══════════
   用途一：某些角色现在的 DNA 不满意，勾上重做一遍。
   用途二：字段模板改版后（比如核心DNA 拆成头部/上半身/下半身），旧档案没有新字段，
           勾上批量重做，AI 会按新模板把旧内容搬进新字段、缺的补全。
   预设、LLM 配置、每轮数量都在这个页签里单独选，不再借用手动生成那套。 */
const BATCH_MAX_DEFAULT = 5;      // 每轮送几个角色的默认值（用户可在页签里改 S.batchMax）
let BATCH_PICK = new Set();       // 勾中的档案名
let BATCH_ALL_NAMES = [];         // 当前列表里可勾的全部名字（全选用）
let batchRunning = false;

function batchPickAllUnused(names, on) {
    if (!on) { BATCH_PICK.clear(); return 0; }
    /* 全选就是全勾上，不设上限：勾 10 个就分 2 轮（5 + 5）跑，勾 23 个就分 5 轮 */
    BATCH_PICK = new Set(names);
    return BATCH_PICK.size;
}

/* 重做时喂给 AI 的那段话：说清楚这是「按新模板重写旧档案」，不是新建 */
function buildBatchText(names, olds) {
    const lines = [];
    lines.push('下面这 ' + names.length + ' 个角色档案库里已经有了，但字段跟当前模板对不上（旧字段要换成新字段）。');
    lines.push('请按当前模板把这 ' + names.length + ' 个角色**完整重新生成一遍**：');
    lines.push('· 旧档案里已经写过的资料一个字都不许丢，按语义搬进对应的新字段；');
    lines.push('· 旧档案没有的新字段，按字段规范补全并锁定，不许留空、不许写「未知」；');
    lines.push('· 只输出这 ' + names.length + ' 个角色，姓名逐字照抄，不许新增别的角色、不许改名字；');
    lines.push('· 每个角色都必须是完整档案，不许只写有变化的部分。');
    lines.push('');
    lines.push('【旧档案（要按新模板重写）】');
    for (const o of olds) lines.push('—— ' + o.name + ' ——\n' + o.content);
    return lines.join('\n');
}


/* 拆字段前的老名字 → 拆完后的新名字。批量重做完成后照这张表收尾。 */
const LEGACY_FIELD_MAP = {
    '核心DNA': ['头部DNA', '上半身DNA', '下半身DNA'],
    '服装DNA': ['上半身服装', '下半身服装'],
    '外貌串': ['上半身外貌串', '下半身外貌串'],
    '服装串': ['上半身服装串', '下半身服装串']
};

/* 重做成功后把旧字段从这条档案里清掉，免得详情页同时出现新旧两套。
   ⚠️ 只在对应的新字段全都填上了才删：漏填说明 AI 没搬过去，这时候删旧的就是丢内容。
   返回被清掉的旧字段名。rec 是档案对象本身（currentEntries 的浅合并保留原引用），删它的字段键能落到真身。 */
function pruneLegacyFields(name) {
    let rec = currentEntries()[name];
    if (!rec) rec = globalEntries()[name];
    if (!rec || typeof rec !== 'object') return [];
    const gone = [];
    for (const oldK of Object.keys(LEGACY_FIELD_MAP)) {
        if (!(oldK in rec)) continue;
        /* 旧字段本来就是空的，直接清掉，不用看新字段填没填 */
        if (!String(rec[oldK] == null ? '' : rec[oldK]).trim()) { delete rec[oldK]; gone.push(oldK); continue; }
        const news = LEGACY_FIELD_MAP[oldK];
        const allFilled = news.every((k) => String(rec[k] == null ? '' : rec[k]).trim());
        if (!allFilled) continue;
        delete rec[oldK];
        gone.push(oldK);
    }
    return gone;
}

/* ---------- 批量重做页签的渲染 / 绑定 ---------- */
let BATCH_Q = '';            // 这个页签自己的筛选词
let BATCH_NAMES = [];        // 当前列出来可选的角色名（全选用它）
/* 档案库每次渲染都会把它的分组顺序与筛选结果塞进这两个数组，批量重做页签照着显示 */
let LIB_VIEW_ORDER = [];
let LIB_VIEW_FILTERED = [];

/* 这条档案有没有已经按新模板写过：头部DNA 是新模板才有的字段，拿它当探针最直观 */
function batchRecState(rec) {
    if (!rec) return { txt: '读不到', cls: '' };
    const nf = DNA_FIELDS.filter((k) => k !== '姓名' && k.charAt(0) !== '_');
    const has = nf.filter((k) => String(rec[k] == null ? '' : rec[k]).trim()).length;
    if (!has) return { txt: '还没有内容', cls: 'is-none' };
    if (has < nf.length) return { txt: '缺 ' + (nf.length - has) + ' 个字段', cls: 'is-part' };
    return { txt: '字段齐', cls: 'is-full' };
}

/* 把角色按「本名」归到一组，同角色的多个形态挨着显示，跟档案库一个排法 */
function batchGroupsOf(list) {
    const out = [];
    const idx = new Map();
    for (const x of list) {
        const base = formInfo(String(x.name || '')).base || String(x.name || '');
        if (!idx.has(base)) { idx.set(base, out.length); out.push({ base, items: [] }); }
        out[idx.get(base)].items.push(x);
    }
    return out;
}

function renderBatchPanel() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const box = tab.querySelector('[data-dna="batchList"]');
    if (!box) return;
    const entries = currentEntries();
    /* 数据源优先用档案库那份（含分组顺序 / 全局置顶 / 形态排序）；
       档案库还没渲染过才自己兜一遍，保证不会显示成空表 */
    const pool = (LIB_VIEW_ORDER.length ? LIB_VIEW_ORDER : Object.keys(entries).map((nm) => ({ name: nm })))
        .filter((x) => x && x.name && entries[x.name]);
    const q = String(BATCH_Q || '').trim().toLowerCase();
    const shown = q ? pool.filter((x) => hitSearch(x, q, entries)) : pool;
    BATCH_NAMES = shown.map((x) => x.name);
    const mx = S.batchMax || 5;
    const picked = BATCH_PICK.size;
    const rounds = Math.ceil(picked / mx);
    const cnt = tab.querySelector('[data-dna="batchCount"]');
    if (cnt) cnt.innerHTML = '<b>' + picked + '</b> / ' + pool.length + ' 个角色'
        + (picked > mx ? '<span class="dna-batch-cy">分 ' + rounds + ' 轮 · 每轮 ' + mx + ' 个</span>' : (picked ? '<span class="dna-batch-cy">一轮跑完</span>' : ''));
    const mxEl = tab.querySelector('[data-dna="batchMaxNum"]');
    if (mxEl) mxEl.textContent = String(mx);
    const runBtn = tab.querySelector('[data-dna="batchRun"]');
    if (runBtn) {
        runBtn.disabled = !picked || batchRunning;
        const lb = runBtn.querySelector('[data-dna="batchRunLabel"]');
        if (lb) lb.textContent = batchRunning ? '正在重做…' : (picked ? ('开始重做 ' + picked + ' 个' + (picked > mx ? '（' + rounds + ' 轮）' : '')) : '开始批量重做');
    }
    const empty = !shown.length;
    tab.querySelector('[data-dna="batchEmpty"]') && (tab.querySelector('[data-dna="batchEmpty"]').style.display = empty ? '' : 'none');
    if (empty) {
        box.innerHTML = '';
        const et = tab.querySelector('[data-dna="batchEmptyTxt"]');
        if (et) et.textContent = q ? ('没有匹配「' + String(BATCH_Q || '').trim() + '」的角色。') : '本卡档案库还是空的：先在档案库或手动生成里建几条档案。';
    } else {
        box.innerHTML = batchGroupsOf(shown).map((g) => {
            const many = g.items.length > 1;
            return '<div class="dna-batch-grp">' +
                (many ? '<div class="dna-batch-grp-hd">' + esc(g.base) + '<span>' + g.items.length + ' 个形态</span></div>' : '') +
                g.items.map((x) => {
                    const nm = x.name;
                    const on = BATCH_PICK.has(nm);
                    const st = batchRecState(entries[nm]);
                    return '<label class="dna-batch-row' + (on ? ' is-on' : '') + '">' +
                        '<input type="checkbox" data-batch-pick="' + esc(nm) + '"' + (on ? ' checked' : '') + '>' +
                        '<span class="dna-batch-nm">' + esc(nm) + '</span>' +
                        '<span class="dna-batch-st ' + st.cls + '"><i class="fa-solid ' + (st.cls === 'is-full' ? 'fa-circle-check' : (st.cls === 'is-part' ? 'fa-circle-exclamation' : 'fa-circle-minus')) + '"></i>' + esc(st.txt) + '</span>' +
                        '</label>';
                }).join('') + '</div>';
        }).join('');
    }
    try { fillProfileSelect('batch'); } catch (e) { /* LLM 列表没就绪就先空着 */ }
    try { renderPresetCard('batch'); } catch (e) { /* 同上 */ }
}
function bindBatchPanel(tab) {
    const once = (el, ev, fn) => {
        if (!el || el.dataset['b' + ev]) return;
        el.dataset['b' + ev] = '1';
        el.addEventListener(ev, fn);
    };
    const box = tab.querySelector('[data-dna="batchList"]');
    once(box, 'change', (e) => {
        const cb = e.target.closest('[data-batch-pick]');
        if (!cb) return;
        const nm = cb.getAttribute('data-batch-pick');
        if (cb.checked) BATCH_PICK.add(nm); else BATCH_PICK.delete(nm);
        renderBatchPanel();
    });
    once(tab.querySelector('[data-dna="batchAll"]'), 'click', () => {
        /* 勾的是当前筛选结果：在档案库搜过某人，这里就只全选那一批 */
        BATCH_PICK = new Set(BATCH_NAMES);
        renderBatchPanel();
    });
    once(tab.querySelector('[data-dna="batchNone"]'), 'click', () => {
        BATCH_PICK.clear();
        renderBatchPanel();
    });
    const search = tab.querySelector('[data-dna="batchSearch"]');
    if (search && !search.dataset.binput) {
        search.dataset.binput = "1";
        search.addEventListener('input', () => {
            BATCH_Q = String(search.value || '');
            renderBatchPanel();
            const again = tab.querySelector('[data-dna="batchSearch"]');
            if (again && again !== search) { again.value = BATCH_Q; }
        });
    }
    const setMax = (v) => {
        S.batchMax = Math.min(20, Math.max(1, v || 5));
        saveSettings(true);
        renderBatchPanel();
    };
    /* 步进与快捷档：改完当场生效，并记进设置 */
    (tab.querySelectorAll('[data-batch-step]') || []).forEach((b) => once(b, 'click', () => setMax((S.batchMax || 5) + parseInt(b.getAttribute('data-batch-step'), 10))));
    (tab.querySelectorAll('[data-batch-quick]') || []).forEach((b) => once(b, 'click', () => {
        const v = b.getAttribute('data-batch-quick');
        setMax(v === 'all' ? Math.min(20, Math.max(1, BATCH_PICK.size || 1)) : parseInt(v, 10));
    }));
    /* 反选：只在这个页签当前的筛选结果里翻 */
    once(tab.querySelector('[data-dna="batchClear"]'), 'click', () => {
        BATCH_Q = '';
        const el = tab.querySelector('[data-dna="batchSearch"]');
        if (el) el.value = '';
        renderBatchPanel();
    });
    once(tab.querySelector('[data-dna="batchInvert"]'), 'click', () => {
        const next = new Set(BATCH_PICK);
        for (const nm of BATCH_NAMES) { if (next.has(nm)) next.delete(nm); else next.add(nm); }
        BATCH_PICK = next;
        renderBatchPanel();
    });
    once(tab.querySelector('[data-dna="batchTestPreview"]'), 'click', () => onBatchTestPreview());
    once(tab.querySelector('[data-dna="batchTestRun"]'), 'click', () => onBatchTestRun());
    once(tab.querySelector('[data-dna="batchTestClear"]'), 'click', () => {
        ['batchTestPrompt', 'batchTestResult'].forEach((k) => {
            const ta = tab.querySelector('[data-dna="' + k + '"]');
            if (ta) ta.value = '';
        });
        const h = tab.querySelector('[data-dna="batchTestHint"]');
        if (h) h.textContent = '';
    });
    once(tab.querySelector('[data-dna="aiReplyBatchCopy"]'), 'click', () => {
        const ta = tab.querySelector('[data-dna="aiReplyBatch"]');
        const txt = ta ? String(ta.value || '') : '';
        if (!txt) { toast('现在没有内容可复制', 'error'); return; }
        try {
            navigator.clipboard.writeText(txt).then(() => toast('已复制 AI 回复'), () => { ta.select(); document.execCommand('copy'); toast('已复制 AI 回复'); });
        } catch (e) { try { ta.select(); document.execCommand('copy'); toast('已复制 AI 回复'); } catch (e2) { toast('复制失败，请手动选中', 'error'); } }
    });
    once(tab.querySelector('[data-dna="aiReplyBatchClear"]'), 'click', () => {
        const ta = tab.querySelector('[data-dna="aiReplyBatch"]');
        if (ta) ta.value = '';
        try { setAiReplyState('batch', '待命', ''); } catch (e) { /* 忽略 */ }
    });
    once(tab.querySelector('[data-dna="batchRun"]'), 'click', () => runBatchRefresh());
    once(tab.querySelector('[data-dna="batchAbort"]'), 'click', () => doAbort());
}

function batchProgHtml(html, pct) {
    const el = document.querySelector('#dna-tab [data-dna="batchProg"]');
    if (!el) return;
    const p = Math.max(0, Math.min(100, Math.round(pct || 0)));
    el.innerHTML = '<div class="dna-batch-track"><div class="dna-batch-fill" style="width:' + p + '%"></div></div>' + html;
    el.classList.toggle('is-on', !!html);
}

/* ---------- 测试工具：拿勾选的角色组装一次，不发或发一次都不写档案 ---------- */
function batchTestPrompt() {
    const names = BATCH_PICK.size ? [...BATCH_PICK] : BATCH_NAMES.slice(0, Math.min(3, BATCH_NAMES.length));
    if (!names.length) { toast('先勾角色（或让列表里有角色）再测试', 'error'); return null; }
    const entries = currentEntries();
    const per = Math.min(20, Math.max(1, parseInt(S.batchMax, 10) || BATCH_MAX_DEFAULT));
    const use = names.slice(0, per);
    const olds = use.map((nm) => ({ name: nm, content: buildContent(entries[nm] || {}, false) }));
    const text = buildBatchText(use, olds);
    const pack = { origins: [], olds: [] };
    const prompt = buildRecordPrompt(text, pack, 'batch');
    return { prompt, use, per: use.length };
}

function onBatchTestPreview() {
    const r = batchTestPrompt();
    if (!r) return;
    const ta = document.querySelector('#dna-tab [data-dna="batchTestPrompt"]');
    if (ta) {
        const msgs = normalizeMessages(r.prompt);
        let dump = msgs.map((m, i) => '── [' + (i + 1) + '] ' + (m.role || 'user') + ' ──\n' + String(m.content == null ? '' : m.content)).join('\n\n');
        try { if (r.prompt && r.prompt.tools && r.prompt.tools.length) dump += '\n\n── tools ──\n' + JSON.stringify(r.prompt.tools, null, 2); } catch (e) { /* 没有 tools 就算了 */ }
        ta.value = dump;
    }
    const h = document.querySelector('#dna-tab [data-dna="batchTestHint"]');
    if (h) h.textContent = '本轮会送 ' + r.per + ' 个角色：' + r.use.join('、') + ' · 提示词 ' + promptChars(r.prompt) + ' 字 / ' + normalizeMessages(r.prompt).length + ' 条';
    log('批量重做试组装：' + r.use.join('、') + ' · ' + promptChars(r.prompt) + ' 字');
    try { openPromptPreview('只组装 · 批量重做', r.prompt, '看这一轮真正发出去的内容'); } catch (e) { /* 弹窗不可用就只填框 */ }
}

async function onBatchTestRun() {
    const r = batchTestPrompt();
    if (!r) return;
    if (batchRunning) { toast('批量重做正在跑，先等它结束', 'error'); return; }
    const h = document.querySelector('#dna-tab [data-dna="batchTestHint"]');
    if (h) h.textContent = '正在发测试请求…（结果不会写进档案库）';
    try { liveBegin('batch', '批量重做测试 · ' + r.per + ' 个角色'); } catch (e) { /* 忽略 */ }
    try {
        const raw = await callSafe(r.prompt, r.prompt, 'batch', undefined, S.replyMaxTokens, (full) => {
            try { liveDelta('batch', full); } catch (e) { /* 忽略 */ }
            const ta = document.querySelector('#dna-tab [data-dna="batchTestResult"]');
            if (ta) ta.value = full;
        });
        const ta = document.querySelector('#dna-tab [data-dna="batchTestResult"]');
        if (ta) ta.value = raw;
        if (h) h.textContent = '测试完成：' + String(raw || '').length + ' 字。这份没写档案，正式跑才会写。';
        try { liveEnd('batch', raw); } catch (e) { /* 忽略 */ }
        log('批量重做测试请求完成：' + String(raw || '').length + ' 字（未写档案）');
    } catch (e) {
        const msg = (e && e.message) || String(e);
        if (h) h.textContent = '测试失败：' + msg;
        try { liveEnd('batch', '', msg); } catch (e2) { /* 忽略 */ }
        log('批量重做测试失败：' + msg, 'error');
    }
}

/* 真正跑：勾中的名字按「每轮几个」切片，每轮一次请求，结果写回档案 */
async function runBatchRefresh() {
    if (batchRunning) { toast('上一批还在跑，等它跑完'); return; }
    const names = [...BATCH_PICK];
    if (!names.length) { toast('先勾要重做的角色', 'error'); return; }
    if (!S.enabled) { toast('插件已停用，先打开「运行」里的启用插件', 'error'); return; }
    const entries = currentEntries();
    const per = Math.min(20, Math.max(1, parseInt(S.batchMax, 10) || BATCH_MAX_DEFAULT));
    const rounds = [];
    for (let i = 0; i < names.length; i += per) rounds.push(names.slice(i, i + per));
    const usePreset = presetEnabledOf('batch') && presetEntries(undefined, 'batch').length > 0;
    let apiName = '';
    try { apiName = resolveApi('batch').model; } catch (e) { toast('LLM 配置有问题：' + (e && e.message ? e.message : e), 'error'); return; }
    if (!confirm('要重做 ' + names.length + ' 个角色，分 ' + rounds.length + ' 轮（每轮 ' + per + ' 个，共 ' + rounds.length + ' 次请求）。\n\n'
        + '上下文预设：「' + (usePreset ? (activePresetName('batch') || '批量重做预设') : '插件内置提示词') + '」\n'
        + '模型：' + apiName + '\n'
        + '新字段填满后，对应的旧字段会自动清掉。继续吗？')) return;

    batchRunning = true;
    setBusy(true, '批量重做中…');
    dnaBanner('批量重做 DNA', 'run');
    batchProgHtml('<div class="dna-batch-prog-hd"><i class="fa-solid fa-spinner fa-spin"></i> 准备中… 共 ' + names.length + ' 个角色 / ' + rounds.length + ' 轮</div>', 0);
    /* 这个功能天生就是「更新已有档案」，所以临时打开 updateExisting：
       否则用户在别处关掉了「AI 自动更新档案库」，saveRecord 会把每一条都以 skipped 跳过，
       跑一轮下来一个都没改，看着像没生效。跑完原样恢复，不动用户的设置。 */
    const prevUpdateExisting = S.updateExisting;
    S.updateExisting = true;
    let ok = 0, fail = 0, roundNo = 0, doneN = 0;
    const total = names.length;
    try {
        for (const batch of rounds) {
            roundNo++;
            if (abortedNow()) { log('已中断，剩下 ' + (rounds.length - roundNo + 1) + ' 轮没发'); break; }
            log('—— 批量重做 第 ' + roundNo + '/' + rounds.length + ' 轮：' + batch.join('、') + ' ——');
            batchProgHtml('<div class="dna-batch-prog-hd"><i class="fa-solid fa-spinner fa-spin"></i> 第 ' + roundNo + '/' + rounds.length + ' 轮正在跑：' + esc(batch.join('、')) + '</div>', (doneN / total) * 100);
            const olds = batch.map((nm) => ({ name: nm, content: buildContent(entries[nm] || {}, false) }));
            const text = buildBatchText(batch, olds);
            const pack = { origins: [], olds: [] };
            const prompt = buildRecordPrompt(text, pack, 'batch');
            log('提示词：' + (usePreset ? '批量重做预设「' + activePresetName('batch') + '」' : '插件内置 batchPrompt')
                + ' · ' + promptChars(prompt) + ' 字 / ' + normalizeMessages(prompt).length + ' 条');
            try { liveBegin('batch', '批量重做 · 第 ' + roundNo + '/' + rounds.length + ' 轮'); } catch (e) { /* 实时框没就绪就算了 */ }
            let raw;
            try {
                raw = await callSafe(prompt, buildRecordPrompt(text, pack, 'batch'), 'batch', undefined,
                    S.replyMaxTokens, (full) => { try { liveDelta('batch', full); } catch (e2) { /* 忽略 */ } });
                try { liveEnd('batch', raw); } catch (e2) { /* 忽略 */ }
            } catch (e) {
                try { liveEnd('batch', '', (e && e.message) || e); } catch (e2) { /* 忽略 */ }
                log('第 ' + roundNo + ' 轮失败：' + (e && e.message ? e.message : e), 'error');
                fail += batch.length;
                continue;   /* 一轮挂了不影响后面几轮 */
            }
            if (lastProfileTruncated) {
                appendAiReplyMeta('gen', '被截断，本轮不收录');
                dnaBanner('第 ' + roundNo + ' 轮被截断，跳过', 'err', 4200);
                fail += batch.length;
                continue;
            }
            const list = parseProfileList(raw, prompt);
            if (!list) {
                appendAiReplyMeta('gen', '解析失败，看原文');
                log('第 ' + roundNo + ' 轮返回无法解析：' + String(raw || '').slice(0, 300), 'error');
                fail += batch.length;
                continue;
            }
            appendAiReplyMeta('gen', list.length + ' 份档案');
            const done = Object.create(null);
            for (const item of list) {
                const prof = normalizeProfile(item, item && item['姓名']);
                if (!prof || !String(prof['姓名'] || '').trim()) { fail++; continue; }
                const nm = String(prof['姓名']).trim();
                if (done[nm]) continue;
                done[nm] = 1;
                try {
                    const res = saveProfile(prof, '批量重做');
                    if (res.locked) { fail++; log('「' + nm + '」已锁定，跳过'); continue; }
                    ok++;
                    /* 写回的是 saveProfile 规范化过的名字（形态标记可能被改写），照它去清旧字段 */
                    let cleared = [];
                    for (const one of (res.results || [])) {
                        if (!one || (one.r !== 'updated' && one.r !== 'created')) continue;
                        cleared = cleared.concat(pruneLegacyFields(one.name));
                    }
                    if (cleared.length) {
                        saveSettings(true);
                        log('「' + nm + '」已按当前模板重写，旧字段已清掉：' + cleared.join('、'));
                    } else {
                        const left = Object.keys(LEGACY_FIELD_MAP).filter((k) => k in (currentEntries()[nm] || {}));
                        log('「' + nm + '」已按当前模板重写'
                            + (left.length ? ('（旧字段 ' + left.join('、') + ' 先留着：对应的新字段还没填满，删了会丢内容）') : ''));
                    }
                } catch (e) { fail++; log('「' + nm + '」写档案失败：' + (e && e.message ? e.message : e), 'error'); }
            }
            BATCH_PICK = new Set(BATCH_PICK);
            for (const nm of batch) BATCH_PICK.delete(nm);   /* 重做完的从勾选里摘掉 */
            /* 进度按「已处理 / 总数」报，跟用户看到的 5/10 → 10/10 对得上 */
            doneN += batch.length;
            dnaBanner('批量重做中 ' + doneN + '/' + total, 'run');
            batchProgHtml('<div class="dna-batch-prog-hd is-done"><i class="fa-solid fa-circle-check"></i> 进度 ' + doneN + '/' + total
                + '（已跑完 ' + roundNo + '/' + rounds.length + ' 轮）</div>', (doneN / total) * 100);
            toast('批量重做进度 ' + doneN + '/' + total);
            log('批量重做进度 ' + doneN + '/' + total + '（第 ' + roundNo + '/' + rounds.length + ' 轮完成）');
            try { renderList(); } catch (e) { /* 忽略 */ }
        }
    } finally {
        S.updateExisting = prevUpdateExisting;
        batchRunning = false;
        batchProgHtml('<div class="dna-batch-prog-hd ' + (fail ? 'is-bad' : 'is-done') + '"><i class="fa-solid ' + (fail ? 'fa-triangle-exclamation' : 'fa-circle-check') + '"></i> 完成：成功 ' + ok + ' 个' + (fail ? ('，失败/跳过 ' + fail + ' 个') : '') + '（共 ' + total + ' 个）</div>', fail ? 100 : 100);
        setBusy(false);
        dnaBanner('批量重做完成：成功 ' + ok + ' / 失败 ' + fail, fail ? 'err' : 'ok', 5000);
        toast('批量重做完成：成功 ' + ok + (fail ? '，失败 ' + fail : ''));
        log('批量重做结束：成功 ' + ok + ' 个，失败 ' + fail + ' 个');
        try { renderList(); } catch (e) { /* 忽略 */ }
    }
}

function renderList() {
    /* 详情区的历史存档区靠注入的兜底样式，dna.css 被缓存时也不至于挤歪 */
    try { ensurePresetEntryStyle(); } catch (e) { /* 忽略 */ }
    /* 列表每次渲染前顺手检查一次绑定：面板要是被重建过，这里能把监听补回来，
       否则编辑/锁/删除这些按钮会全部变成死的。 */
    try { bindPanel(); } catch (e) { /* 忽略 */ }
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const listBox = tab.querySelector('[data-dna="list"]');
    const detail = tab.querySelector('[data-dna="detail"]');
    const cnt = tab.querySelector('[data-dna="count"]');
    if (!listBox) return;

    updateDerivedUI();
    try { migrateFieldLocks(); } catch (e) { /* 迁移失败不影响查看 */ }
    /* 全局栏位的数据源就是 globalEntries()，所以自愈必须排在渲染之前 */
    try { adoptOrphanGlobals(); } catch (e) { /* 认回失败不影响查看 */ }
    try { sanitizeAliases(); } catch (e) { /* 清别称失败就下次再说 */ }
    const entries = currentEntries();
    const gMap = globalEntries();
    /* 列表顺序按「本名」分组：同一角色的各个形态排在一起，[当前] 形态排最前 */
    const groups = formGroups();
    const allOrdered = [];
    /* 设有全局角色的组自动置顶，其余照旧按本名排 */
    const groupHasGlobal = (base) => (groups.get(base) || []).some((x) => gMap[x.name]);
    for (const base of [...groups.keys()].sort((a, b) => {
        const ga = groupHasGlobal(a) ? 0 : 1;
        const gb = groupHasGlobal(b) ? 0 : 1;
        if (ga !== gb) return ga - gb;
        return String(a).localeCompare(String(b), 'zh');
    })) {
        for (const x of groups.get(base)) allOrdered.push(x);
    }
    const q = String(searchTerm || '').trim().toLowerCase();
    const ordered = q ? allOrdered.filter((x) => hitSearch(x, q, entries)) : allOrdered;
    /* 把这份「按本名分组、全局置顶、按形态排序」的结果交给批量重做页签：
       两边共用同一份顺序和同一套搜索语义，档案库里有的一定在重做页里，顺序也一样。 */
    LIB_VIEW_ORDER = allOrdered;
    LIB_VIEW_FILTERED = ordered;
    try {
        const t = document.querySelector('#dna-tab');
        if (t && t.dataset.sub === 'batch') renderBatchPanel();
    } catch (e) { /* 正在渲染档案库，刷不动就算了，切页签时会再刷 */ }
    const names = ordered.map((x) => x.name);
    if (selected && !names.includes(selected)) { selected = null; viewingHist = ''; }
    if (cnt) cnt.textContent = q ? (names.length + ' / ' + allOrdered.length) : String(allOrdered.length);
    const lkCnt = tab.querySelector('[data-dna="lockCount"]');
    if (lkCnt) {
        /* 一条都没锁的时候不显示这个标签——默认状态就是全解锁，界面上不占地方 */
        const nLk = names.filter((n) => entries[n] && entries[n]._locked).length;
        lkCnt.textContent = nLk ? ('已锁 ' + nLk + ' / ' + names.length) : '';
        lkCnt.style.display = nLk ? '' : 'none';
        lkCnt.classList.toggle('dna-badge-warn', nLk > 0);
    }


    /* 全局角色单独拉到上面一个栏位里，普通列表只放本卡自己的档案（不再混在一起）。
       这个栏位是常驻的：即使本卡一条档案都没有、或者一个全局角色都没有，它也在，
       否则空卡里连"这里能放全局角色"都看不到，也点不到开关。 */
    const gOn = globalBoxOn();
    const locBucket = bucket(cardKey(), false);
    const locEntries = (locBucket && locBucket.entries) || {};
    const inLocal = (n) => !!locEntries[n];
    /* 两边都列：全局区永远是「全部全局角色」（复制到本卡后也不消失，它还是全局的）；
       本卡列表列本卡自己的实体（含从全局复制过来的同名副本）和本卡独有的档案。 */
    const glOrdered = Object.keys(gMap)
        .filter((n) => !q || hitSearch({ name: n, info: formInfo(n) }, q, gMap))
        .map((n) => ({ name: n, info: formInfo(n) }));
    const locOrdered = ordered.filter((y) => inLocal(y.name) || !gMap[y.name]);
    let listHtml = dnaGlobalBoxHtml(gOn, glOrdered, entries, gMap, selected);
    if (locOrdered.length) {
        listHtml += locOrdered.map((y) => dnaItemHtml(y, entries, gMap, selected, false)).join('');
    } else {
        listHtml += '<div class="dna-empty">'
            + (q ? ('本卡没有匹配「' + esc(String(searchTerm || '').trim()) + '」的档案。')
                 : '本卡还没有自己的档案。点「立即记录」或等自动记录攒几条；也可以点上面全局角色右边的克隆图标，把它复制进来。')
            + '</div>';
    }
    listBox.innerHTML = listHtml;
    if (detail) { detail.style.display = 'none'; detail.innerHTML = ''; }
    const sp0 = tab.querySelector('.dna-split');
    if (sp0) sp0.classList.add('dna-split-solo');

    if (!detail) return;
    /* 底部详情页整个删掉：改档案只走列表条目上的小铅笔弹窗（名字 / 字段 / 字段锁 / 历史存档都在那） */
    detail.style.display = 'none';
    detail.innerHTML = '';
    const spAll = tab.querySelector('.dna-split');
    if (spAll) spAll.classList.add('dna-split-solo');
}

/* ---------- 发送字段勾选 ---------- */
/* 这几个字段默认不发：四串是给生图逐字复制用的，外貌特征与当前衣着/装扮是自然语言描述，
   发出去只会跟分部位 DNA / 分部位服装重复一遍、白占上下文。档案里照样保留，
   自动记录照旧读写全部字段；用户在模板页签里手动打开过就照他的来。 */
const SEND_DEFAULT_OFF_FIELDS = ['外貌特征', '当前衣着/装扮', '上半身外貌串', '下半身外貌串', '上半身服装串', '下半身服装串'];

/* 没记录过就走默认值。姓名永远发：档案块没有名字，AI 认不出这条是谁。 */
function sendFieldOn(k) {
    const bag = S.sendFields || {};
    if (k in bag) return bag[k] !== false;
    if (k === '姓名') return true;
    return SEND_DEFAULT_OFF_FIELDS.indexOf(k) < 0;
}

function setSendField(k, on) {
    if (!k) return;
    if (!S.sendFields || typeof S.sendFields !== 'object' || Array.isArray(S.sendFields)) S.sendFields = {};
    /* 显式记下 true/false，而不是「记 false / 删记录」：默认不发的那几个字段，
       用户手动打开后必须真的存住，不然下次又被打回默认关闭。 */
    S.sendFields[k] = !!on;
    saveSettings(true);
}

/* 模板页签里那排勾选：勾上的才会跟着「发送数据」一起发 */
function renderSendFieldsUI() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const box = tab.querySelector('[data-dna="sendFields"]');
    if (!box) return;
    const fields = tplFields();
    const onCnt = fields.filter((k) => sendFieldOn(k)).length;
    const cnt = tab.querySelector('[data-dna="sendFieldsCount"]');
    if (cnt) cnt.textContent = onCnt + ' / ' + fields.length;
    /* 开关用本体那套滑块（st-chatu8-entry-toggle + st-chatu8-slider），
       跟「上下文预设」条目里的开关是同一个组件；外层不能用 label，
       否则点一下 label 会再补一次点击，两次切换互相抵消。 */
    box.innerHTML = fields.map((k) => {
        const on = sendFieldOn(k);
        return '<div class="dna-sendfield' + (on ? ' is-on' : '') + '">' +
            '<span class="dna-sendfield-name" title="' + esc(k) + '">' + esc(k) + '</span>' +
            '<div class="st-chatu8-entry-toggle" title="' + (on ? '正在发送，点一下不发' : '不发，点一下发') + '">' +
            '<input type="checkbox" data-sendfield="' + esc(k) + '"' + (on ? ' checked' : '') + '>' +
            '<span class="st-chatu8-slider"></span>' +
            '</div>' +
            '</div>';
    }).join('');
}

/* 编辑器里每个字段的那把小锁：点了就地切换，不用退出去再进详情面板 */
function recLockBtnHtml(k, locked) {
    return '<button type="button" class="dna-mini dna-mini-lock dna-rec-lock' + (locked ? ' is-locked' : '') +
        '" data-reclock="' + esc(k) + '" title="' +
        (locked
            ? '这个字段已锁：AI 不会改写它，也不能手动编辑（点一下解锁）'
            : '未锁：点一下锁住这个字段，AI 和手动编辑都不会再改它') + '">' +
        '<i class="fa-solid ' + (locked ? 'fa-lock' : 'fa-lock-open') + '"></i></button>';
}

/* 点列表里的铅笔：名字 + 所有字段 + 历史存档一起管理。 */
function recordHistoryEditorHtml(name, rec) {
    const hist = Array.isArray(rec._hist) ? rec._hist.filter((x) => x && typeof x === 'object') : [];
    let html = '<div class="dna-modal-sec"><i class="fa-solid fa-clock-rotate-left"></i>历史存档' +
        '<span class="dna-hist-n">' + hist.length + ' / ' + HIST_MAX + '</span></div>';
    if (!hist.length) return html + '<div class="dna-hist-empty">还没有历史存档。角色下次被更新时，更新前的版本会自动保存在这里。</div>';
    html += '<div class="dna-hist-editor-list">';
    for (let i = 0; i < hist.length; i++) {
        const h = hist[i];
        html += '<div class="dna-hist-item"><div class="dna-hist-main">' +
            '<span class="dna-hist-t">' + (i + 1) + ' · ' + esc(fmtTime(h._updated) || '（没有时间）') +
            (h._floor ? (' · 第' + esc(h._floor) + '层') : '') + '</span>' +
            '<span class="dna-hist-acts"><button type="button" class="dna-mini" data-recedit-histview="' + i + '">查看</button>' +
            '<button type="button" class="dna-mini dna-mini-hist" data-recedit-histrestore="' + i + '"' +
            (rec._locked ? ' disabled title="已锁定，先解锁再回档"' : ' title="回档到这一版"') + '>回档</button></span>' +
            '</div></div>';
    }
    return html + '</div>';
}

/* 把编辑框里已经改了、还没保存的内容存一份（跳去看历史再回来时填回去） */
function captureRecordDraft(name) {
    if (!dnaModalMask) return null;
    const d = { name, title: '', fields: Object.create(null) };
    const nameEl = dnaModalMask.querySelector('[data-rec-name]');
    if (nameEl) d.title = nameEl.value;
    dnaModalMask.querySelectorAll('[data-rec]').forEach((ta) => {
        if (ta.hasAttribute('readonly')) return;
        d.fields[ta.getAttribute('data-rec')] = ta.value;
    });
    return d;
}

function openRecordHistoryView(name, idx) {
    const rec = currentEntries()[name];
    const hist = rec && Array.isArray(rec._hist) ? rec._hist : [];
    const h = hist[idx];
    if (!h) return;
    const body = '<div class="dna-modal-meta">「' + esc(name) + '」历史存档 · ' + esc(fmtTime(h._updated) || '（没有时间）') + '</div>' +
        tplDetailFields(h).map((k) => '<div class="dna-modal-field"><label>' + esc(k) + '</label><div class="dna-field-v">' +
            (h[k] ? esc(String(h[k])) : '<span class="dna-empty-inline">（空）</span>') + '</div></div>').join('') +
        '<div class="st-chatu8-edit-buttons dna-modal-foot">' +
        '<button type="button" class="st-chatu8-edit-button cancel" data-modal-cancel>返回编辑</button>' +
        '<button type="button" class="st-chatu8-edit-button send" data-recedit-histrestore="' + idx + '">回档到这一版</button></div>';
    const mask = dnaModalOpen('查看历史存档', body);
    if (!mask) return;
    /* 这一层只是「看一眼」：× / 点空白 / 返回编辑 全都是回到编辑弹窗，没保存的改动也带回去 */
    dnaModalBack = () => openRecordEditor(name);
    /* 「返回编辑」按钮：这个弹窗没走 dnaModalWire，要自己接线，否则点了没反应 */
    const hCancel = mask.querySelector('[data-modal-cancel]');
    if (hCancel) hCancel.addEventListener('click', () => dnaModalClose());
    const restore = mask.querySelector('[data-recedit-histrestore]');
    if (restore) restore.addEventListener('click', () => {
        if (onHistRestore(name, idx)) {
            dnaModalBack = null;
            REC_EDIT_DRAFT = null;
            openRecordEditor(name);   /* 回到编辑页，显示刚回档的那一版 */
        }
    });
}

function openRecordEditor(name) {
    const rec0 = currentEntries()[name];
    if (!rec0) { toast('这条档案已经不存在了', 'error'); return; }
    if (rec0._locked) { toast('「' + name + '」已锁定，先点小锁解锁再改', 'error'); return; }
    const fields = tplDetailFields(rec0);
    const rowsHtml = fields.map((k) => {
        const flock = fieldLocked(name, k);
        return '<div class="dna-modal-field dna-rec-field' + (flock ? ' is-locked' : '') + '">' +
            '<label>' + esc(k) + recLockBtnHtml(k, flock) +
                '<span class="dna-rec-locktag"' + (flock ? '' : ' style="display:none"') + '>' +
                '<i class="fa-solid fa-lock"></i>已锁，改不了</span>' +
            '</label>' +
            '<textarea class="st-chatu8-edit-input dna-mono" data-rec="' + esc(k) + '" rows="3"' +
                (flock ? ' readonly' : '') + '>' + esc(rec0[k] || '') + '</textarea>' +
            '</div>';
    }).join('');
    dnaModalOpen('编辑档案「' + name + '」',
        '<div class="dna-modal-sec"><i class="fa-solid fa-id-card"></i>名字</div>' +
        '<div class="dna-modal-row"><label>这条档案叫什么</label>' +
            '<input type="text" class="st-chatu8-text-input" data-rec-name value="' + esc(name) + '"></div>' +
        (fields.length ? '<div class="dna-modal-sec"><i class="fa-solid fa-list-check"></i>字段内容</div>' + rowsHtml : '') +
        recordHistoryEditorHtml(name, rec0) +
        '<div class="st-chatu8-edit-buttons dna-modal-foot">' +
            '<button type="button" class="st-chatu8-edit-button cancel" data-modal-cancel>取消</button>' +
            '<button type="button" class="st-chatu8-edit-button send" data-modal-save>保存</button>' +
        '</div>');
    /* 从历史存档查看页返回：把刚才还没保存的改动填回编辑框 */
    if (REC_EDIT_DRAFT && REC_EDIT_DRAFT.name === name && dnaModalMask) {
        const d = REC_EDIT_DRAFT;
        REC_EDIT_DRAFT = null;
        const nameEl2 = dnaModalMask.querySelector('[data-rec-name]');
        if (nameEl2 && d.title) nameEl2.value = d.title;
        dnaModalMask.querySelectorAll('[data-rec]').forEach((ta) => {
            if (ta.hasAttribute('readonly')) return;
            const k = ta.getAttribute('data-rec');
            if (d.fields && d.fields[k] !== undefined) ta.value = d.fields[k];
        });
    }
    const modalHistView = dnaModalMask && dnaModalMask.querySelectorAll('[data-recedit-histview]');
    if (modalHistView) modalHistView.forEach((btn) => btn.addEventListener('click', () => {
        REC_EDIT_DRAFT = captureRecordDraft(name);
        openRecordHistoryView(name, parseInt(btn.getAttribute('data-recedit-histview'), 10) || 0);
    }));
    const modalHistRestore = dnaModalMask && dnaModalMask.querySelectorAll('[data-recedit-histrestore]');
    if (modalHistRestore) modalHistRestore.forEach((btn) => btn.addEventListener('click', () => {
        const hi = parseInt(btn.getAttribute('data-recedit-histrestore'), 10) || 0;
        if (onHistRestore(name, hi)) {
            dnaModalBack = null;
            REC_EDIT_DRAFT = null;
            openRecordEditor(name);   /* 回档后留在编辑页，看到的就是回档后的内容 */
        }
    }));
    dnaModalWire((mask) => {
        /* 改名要落在真库上：全局角色的档案存在共用库里 */
        const lib = libOfName(name);
        const list = (lib && lib.entries) || currentEntries();
        const rec = list[name];
        if (!rec) { toast('这条档案已经不存在了', 'error'); dnaModalClose(); return; }
        const nameEl = mask.querySelector('[data-rec-name]');
        let nm = String((nameEl && nameEl.value) || '').trim();
        if (!nm) nm = name;
        const before = snapshotRecord(rec);
        if (nm !== name) {
            if (list[nm]) { toast('已经有同名档案了：' + nm, 'error'); return; }
            delete list[name];
            list[nm] = rec;
            rec['姓名'] = nm;
            try { moveFieldLocks(name, nm); } catch (e) { /* 锁搬不动不影响内容保存 */ }
            if (selected === name) selected = nm;
        }
        const dropped = [];
        let changed = 0;
        mask.querySelectorAll('[data-rec]').forEach((ta) => {
            if (ta.hasAttribute('readonly')) return;
            const k = ta.getAttribute('data-rec');
            let v = ta.value;
            if (k === ALIAS_FIELD) {
                /* 手动改别称也走同一套过滤：关系 / 职业泛称不入库 */
                const clean = aliasClean(v);
                if (clean !== v) {
                    aliasSplit(v).forEach((a) => {
                        if (aliasIsGeneric(a) && dropped.indexOf(a) < 0) dropped.push(a);
                    });
                    v = clean;
                }
            }
            if (String(rec[k] == null ? '' : rec[k]) !== v) { rec[k] = v; changed++; }
        });
        if (changed || nm !== name) rec._hist = [before].concat(Array.isArray(rec._hist) ? rec._hist : []).slice(0, HIST_MAX);
        rec._updated = Date.now();
        const b = bucket(cardKey(), false);
        if (b) b.updated = Date.now();
        saveSettings(true);
        ALIAS_SHARED = null;
        if (changed || nm !== name) atlasChanged('edit', nm);
        dnaModalClose();
        renderList();
        log('已编辑档案「' + nm + '」：' + changed + ' 个字段有改动'
            + (nm !== name ? ('（改名自「' + name + '」）') : ''));
        toast(changed || nm !== name
            ? ('已保存' + (nm !== name ? '，改名为「' + nm + '」' : ('，改了 ' + changed + ' 个字段')))
            : '内容没有变化');
        if (dropped.length) {
            toast('「' + dropped.slice(0, 3).join('、') + '」这类关系称呼不能当别称，没存', 'error');
        }
    });
    /* 小锁就地切换：只改这一块的观感，不重画弹窗（否则已经敲进去的字会丢） */
    const mask0 = dnaModalMask;
    if (mask0) mask0.addEventListener('click', (e) => {
        const b = (e.target && e.target.closest) ? e.target.closest('[data-reclock]') : null;
        if (!b) return;
        e.preventDefault();
        e.stopPropagation();
        const k = b.getAttribute('data-reclock');
        const now = !fieldLocked(name, k);
        toggleFieldLock(name, k);        /* 存盘 + 提示 + 重画列表 */
        b.classList.toggle('is-locked', now);
        b.innerHTML = '<i class="fa-solid ' + (now ? 'fa-lock' : 'fa-lock-open') + '"></i>';
        b.title = now
            ? '这个字段已锁：AI 不会改写它，也不能手动编辑（点一下解锁）'
            : '未锁：点一下锁住这个字段，AI 和手动编辑都不会再改它';
        const wrap = b.closest('.dna-rec-field');
        if (wrap) {
            wrap.classList.toggle('is-locked', now);
            const tag = wrap.querySelector('.dna-rec-locktag');
            if (tag) tag.style.display = now ? '' : 'none';
            const ta = wrap.querySelector('textarea[data-rec]');
            if (ta) {
                if (now) ta.setAttribute('readonly', 'readonly');
                else ta.removeAttribute('readonly');
            }
        }
    });
}

/* 改档案名：整条档案换一个键，字段内容 / 锁 / 形态标记都跟着走 */
function openRenameModal(oldName) {
    const rec0 = currentEntries()[oldName];
    if (!rec0) return;
    if (rec0._locked) { toast('「' + oldName + '」已锁定，先点小锁解锁再改名', 'error'); return; }
    dnaModalOpen('修改档案名',
        '<div class="dna-modal-row"><label>新名字</label>' +
        '<input type="text" class="st-chatu8-text-input" data-rn="name" value="' + esc(oldName) + '"></div>' +
        '<div class="st-chatu8-edit-buttons dna-modal-foot">' +
        '<button type="button" class="st-chatu8-edit-button cancel" data-modal-cancel>取消</button>' +
        '<button type="button" class="st-chatu8-edit-button send" data-modal-save>保存</button></div>');
    dnaModalWire((mask) => {
        const input = mask.querySelector('[data-rn="name"]');
        const nm = String((input && input.value) || '').trim();
        if (!nm) { toast('名字不能为空', 'error'); return; }
        if (nm === oldName) { dnaModalClose(); return; }
        const libRn = libOfName(oldName);
        const list = (libRn && libRn.entries) || currentEntries();
        if (list[nm]) { toast('已经有同名档案了：' + nm, 'error'); return; }
        const rec = list[oldName];
        if (!rec) { dnaModalClose(); return; }
        delete list[oldName];
        rec['姓名'] = nm;
        rec._updated = Date.now();
        list[nm] = rec;
        try { moveFieldLocks(oldName, nm); } catch (e) { /* 锁搬不动不影响改名 */ }
        const b = bucket(cardKey(), false);
        if (b) b.updated = Date.now();
        if (selected === oldName) selected = nm;
        saveSettings(true);
        dnaModalClose();
        renderList();
        log('档案改名：' + oldName + ' → ' + nm);
        toast('已改名为「' + nm + '」');
    });
}

/* ------------------------------ 档案模板 UI ------------------------------ */
function tplNames() {
    return Object.keys(S.dnaTemplates || {});
}

function renderTemplateUI() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const lk = tplLocked();
    const sel = tab.querySelector('[data-dna="tplSelect"]');
    if (sel) {
        sel.innerHTML = '<option value="">默认模板（内置）</option>' +
            tplNames().map((n) => '<option value="' + esc(n) + '">' + esc(n) + '</option>').join('');
        sel.value = tplIsDefault() ? '' : tplNameOfCard();
        sel.disabled = lk;                       /* 锁住就不许从这儿改 */
    }
    const lockBtn = tab.querySelector('[data-dna="tplLock"]');
    if (lockBtn) {
        lockBtn.classList.toggle('is-locked', lk);
        lockBtn.innerHTML = '<i class="fa-solid ' + (lk ? 'fa-lock' : 'fa-lock-open') + '"></i><span>' + (lk ? '已锁定' : '锁定') + '</span>';
        lockBtn.title = lk
            ? ('已锁定：这张角色卡固定用「' + (tplIsDefault() ? '默认模板（内置）' : tplNameOfCard()) + '」，点一下解锁')
            : '锁定：这张角色卡就固定用这份模板，随时可以再点开解锁';
    }
    const badge = tab.querySelector('[data-dna="tplBadge"]');
    if (badge) badge.textContent = tplIsDefault() ? '默认模板（内置）' : tplNameOfCard();
    const hint = tab.querySelector('[data-dna="tplHint"]');
    if (hint) hint.textContent = tplFields().length + ' 个字段（字段规范 / 输出格式由上下文预设提供）';
    const pv = tab.querySelector('[data-dna="tplPreview"]');
    if (pv) pv.value = JSON.stringify(templateExport(''), null, 2);
    renderSendFieldsUI();
}

function onTplSelect(sel) {
    const v = String((sel && sel.value) || '');
    if (tplLocked()) {
        toast('这张角色卡的模板已锁定，先点「已锁定」解锁再换');
        renderTemplateUI();
        return;
    }
    setTplNameOfCard(v);
    saveSettings(true);
    renderTemplateUI();
    /* 模板一换，字段顺序就变了，列表和详情跟着重画一遍 */
    try { renderList(); } catch (e) { /* 面板还没建好就算了 */ }
    log('档案模板切到：' + (tplIsDefault() ? '默认模板' : tplNameOfCard()) + '（只对当前这张卡生效）');
}

function onTplExport() {
    const payload = templateExport('');
    if (!payload) { toast('没有可导出的模板'); return; }
    try { payload.name = payload.name || '默认模板'; } catch (e) { /* 忽略 */ }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safe = String(payload.name).replace(/[\\/:*?"<>|]/g, '_');
    a.href = url;
    a.download = 'DNA档案模板_' + safe + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    log('已导出模板：' + payload.name);
    toast('已导出模板：' + payload.name);
}

/* 一个文件里可以放一份，也可以放多份（数组 / {templates:{名:…}}） */
function onTplImport(ev) {
    const input = ev.target;
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const data = JSON.parse(String(reader.result || ''));
            const list = [];
            if (Array.isArray(data)) list.push.apply(list, data);
            else if (data && Array.isArray(data.templates)) list.push.apply(list, data.templates);
            else if (data && data.templates && typeof data.templates === 'object') {
                for (const k of Object.keys(data.templates)) {
                    list.push(Object.assign({ name: k }, data.templates[k] || {}));
                }
            } else if (data && typeof data === 'object') list.push(data);
            if (!list.length) throw new Error('文件里没找到模板');
            const names = [];
            for (let i = 0; i < list.length; i++) {
                const t = normalizeTemplate(list[i], '导入模板' + (i + 1));
                S.dnaTemplates[t.name] = t;
                names.push(t.name);
            }
            const switched = setTplNameOfCard(names[names.length - 1] || '');
            saveSettings(true);
            renderTemplateUI();
            log('导入模板 ' + names.length + ' 份：' + names.join('、'));
            toast(switched
                ? ('导入模板 ' + names.length + ' 份，已切到「' + names[names.length - 1] + '」')
                : ('导入模板 ' + names.length + ' 份（这张卡已锁定，模板没切过去）'));
        } catch (e) {
            log('模板导入失败：' + (e && e.message ? e.message : e), 'error');
            toast('模板导入失败：' + (e && e.message ? e.message : e), 'error');
        } finally {
            input.value = '';
        }
    };
    reader.readAsText(file, 'utf-8');
}

function onTplDelete() {
    if (tplIsDefault()) { toast('默认模板是内置的，删不掉'); return; }
    const nm = tplNameOfCard();
    const lockedCards = Object.keys(S.dnaTplLock || {}).filter((k) => (S.dnaTemplatesByCard || {})[k] === nm).length;
    if (!confirm('删除模板「' + nm + '」？（已经在档案里的内容不受影响）'
        + (lockedCards ? ('\n有 ' + lockedCards + ' 张角色卡锁定着这份模板，删掉后它们会回到默认模板。') : ''))) return;
    delete S.dnaTemplates[nm];
    setTplNameOfCard('');
    saveSettings(true);
    renderTemplateUI();
    log('已删除模板：' + nm + '（回到默认模板）');
    toast('已删除模板：' + nm);
}

function onTplReset() {
    if (tplLocked()) { toast('这张角色卡的模板已锁定，先点「已锁定」解锁'); return; }
    setTplNameOfCard('');
    saveSettings(true);
    renderTemplateUI();
    toast('已切回默认模板');
}

/* 模板只提供字段表，提示词在预设里 —— 这句在面板和编辑弹窗里各露一次 */
const TPL_SYNC_NOTE = '模板决定这份档案有哪些字段。新增的字段会自动补进提示词的字段清单；如果预设里写了固定的字段表，以模板这份为准。';

/* 打开模板编辑器：name 留空 = 新建（用当前模板的字段做底，方便二创） */
/* name 为空 = 新建；给了名字 = 修改那份模板。
   prefill 只在「新建」时有意义：true = 拿当前模板的字段起步（从默认模板复制出来用），
   false = 空白起步。以前新建也照抄当前模板，所以点「编辑」和「新建」看起来一模一样。 */
function openTplEditor(name, prefill) {
    const key = String(name || '');
    const bag = S.dnaTemplates || {};
    const cur = (key && bag[key]) ? bag[key] : null;
    const isNew = !cur;
    const tname = cur ? String(cur.name || key) : ('模板 ' + (tplNames().length + 1));
    const startFields = cur ? (cur.fields || []) : (prefill ? tplFields() : ['姓名']);
    const fields = startFields.join('\n');
    const body =
        '<div class="dna-modal-row"><label>模板名</label>' +
        '<input type="text" class="st-chatu8-text-input" data-tf="name" value="' + esc(tname) + '"></div>' +
        (isNew
            ? '<div class="dna-hint">空白起步：一行一个字段名，写什么就按这个顺序输出什么。想拿当前模板改，用「编辑模板」或者先复制一份。</div>'
            : '<div class="dna-hint">保存后会直接覆盖模板「' + esc(tname) + '」，正在用这份模板的角色卡下一轮就按新字段走。</div>') +
        '<div class="dna-modal-field"><label>字段（一行一个，按这个顺序输出；姓名必须第一个）</label>' +
        '<textarea class="st-chatu8-edit-input dna-mono" data-tf="fields" rows="14">' + esc(fields) + '</textarea></div>' +
        '' +
        '' +
        '<div class="st-chatu8-edit-buttons dna-modal-foot">' +
        '<button type="button" class="st-chatu8-edit-button cancel" data-modal-cancel>取消</button>' +
        '<button type="button" class="st-chatu8-edit-button send" data-modal-save>' +
        (isNew ? '创建模板' : '保存修改') + '</button></div>';
    dnaModalOpen(isNew ? '新建模板' : ('修改当前模板 · ' + tname), body);
    dnaModalWire((mask) => {
        try {
            const nmIn = mask.querySelector('[data-tf="name"]');
            const fdIn = mask.querySelector('[data-tf="fields"]');
            const nm = String((nmIn && nmIn.value) || '').trim();
            const fd = String((fdIn && fdIn.value) || '');
            const t = normalizeTemplate({ name: nm || tname, fields: fd }, '未命名模板');
            S.dnaTemplates = S.dnaTemplates || {};
            if (S.dnaTemplates[t.name] && (!cur || t.name !== key)) {
                toast('已经有同名模板「' + t.name + '」，换个名字');
                return;
            }
            if (cur && key && key !== t.name) delete S.dnaTemplates[key];
            S.dnaTemplates[t.name] = t;
            const switched = setTplNameOfCard(t.name);
            saveSettings(true);
            renderTemplateUI();
            dnaModalClose();
            log('保存档案模板：' + t.name + '（' + t.fields.length + ' 个字段）');
            toast(switched
                ? ('已保存模板「' + t.name + '」，记得同步改上下文预设')
                : ('已保存模板「' + t.name + '」（这张卡已锁定，模板没切过去）'));
        } catch (e) {
            toast('保存失败：' + (e && e.message ? e.message : e), 'error');
        }
    });
}

/* 新建：空白起步 */
function onTplNew() {
    openTplEditor('');
}

/* 编辑：改当前这张卡正在用的那份模板 */
function onTplEdit() {
    if (tplIsDefault()) {
        if (!confirm('现在的模板是内置的「默认模板」，改不了。要基于它复制一份新模板来改吗？')) return;
        openTplEditor('', true);      /* 带着默认模板那套字段起步 */
        return;
    }
    openTplEditor(tplNameOfCard());
}

/* ------------------------------ 导入 / 导出 ------------------------------ */
function exportRecords() {
    const key = cardKey();
    const b = bucket(key, false);
    const entries = (b && b.entries) || {};
    const n = Object.keys(entries).length;
    if (!n) { toast('本库还没有档案可导出'); return; }
    const payload = {
        type: 'st-chatu8-dna',
        version: 3,
        card: cardLabel(),
        cardKey: key,
        exportedAt: new Date().toISOString(),
        entries
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safe = String(cardLabel()).replace(/[\\/:*?"<>|]/g, '_');
    a.href = url;
    a.download = '档案库_' + safe + '_' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    log('已导出 ' + n + ' 份档案');
}

/* 把一批外来档案并进某个档案库（导入用），返回新增/覆盖数 */
function mergeEntries(b, src) {
    let added = 0, replaced = 0, skipped = 0;
    const visible = currentEntries();
    const identity = n => { const x = formInfo(n); return JSON.stringify([x.base,x.form]); };
    const keys = new Map(Object.keys(visible).map(k => [identity(k),k]));
    const active = new Set(Object.keys(visible).filter(k => formInfo(k).isCurrent).map(k => formInfo(k).base));
    for (const name in src) {
        const rec = src[name];
        if (!rec || typeof rec !== 'object' || Array.isArray(rec)) continue;
        const nm = String(rec['姓名'] || name).trim();
        if (!nm) continue;
        const prev = b.entries[nm], info = formInfo(nm);
        // 不用旧备份的另一种标记绕开锁，也不在当前库创建全局档案的影子。
        const existing = keys.get(identity(nm));
        if (prev?._locked || (prev && info.isSealed) || (existing && (existing !== nm || !prev)) ||
            (!prev && info.isCurrent && active.has(info.base))) { skipped++; continue; }
        const incoming = {...rec};
        migrateEquipmentRecord(incoming);
        const merged = prev ? {...prev} : {...incoming};
        if (prev) {
            for (const [k,v] of Object.entries(incoming)) {
                if (k.startsWith('_') || k === '姓名' || k === '本名' || fieldLocked(nm,k)) continue;
                if (typeof v === 'string' && v.trim()) merged[k] = v;
            }
            if (JSON.stringify(merged) === JSON.stringify(prev)) { skipped++; continue; }
            merged._hist = [snapshotRecord(prev),...(Array.isArray(prev._hist) ? prev._hist : [])].slice(0,HIST_MAX);
            merged._updated = Date.now();
            replaced++;
        } else added++;
        merged['姓名'] = nm;
        b.entries[nm] = merged;
        keys.set(identity(nm),nm);
        if (info.isCurrent) active.add(info.base);
        atlasChanged('import',nm);
    }
    b.card = cardLabel();
    b.updated = Date.now();
    return { added, replaced, skipped };
}

function importRecords(ev) {
    const input = ev.target;
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
            const data = JSON.parse(String(reader.result || ''));
            let src = (data && data.entries) ? data.entries : null;
            if (!src && data && data.records) {
                const first = Object.keys(data.records)[0];
                src = first ? data.records[first].entries : null;
            }
            if (!src && data && typeof data === 'object' && !data.records) src = data;
            if (!src || typeof src !== 'object') throw new Error('文件里没找到档案数据');
            const k = cardKey();
            /* 导入是「往当前存档里装」：缺库就建空的，不要顺手把老库搬进来 */
            if (!S.records[k]) S.records[k] = { card: cardLabel(), entries: {}, updated: 0 };
            const b = bucket(k, true);
            const r = mergeEntries(b, src);
            saveSettings(true);
            renderList();
            log('导入完成：新增 ' + r.added + '，合并 ' + r.replaced + '，跳过 ' + r.skipped);
            toast('导入完成：新增 ' + r.added + '，合并 ' + r.replaced + '，跳过 ' + r.skipped);
        } catch (e) {
            log('导入失败：' + (e && e.message ? e.message : e), 'error');
            toast('导入失败：' + (e && e.message ? e.message : e), 'error');
        } finally {
            input.value = '';
        }
    };
    reader.readAsText(file, 'utf-8');
}

/* ------------------------------ 自动记录 ------------------------------ */
/* 最后一条 AI 消息（玩家的楼层不算） */
function lastAiMessage(chat) {
    const arr = Array.isArray(chat) ? chat : [];
    for (let i = arr.length - 1; i >= 0; i--) {
        const m = arr[i];
        if (!m || m.is_system || m.is_user) continue;
        if (!String(m.mes || m.message || '').trim()) continue;
        return m;
    }
    return null;
}

/* --------------------------- 楼层倒计时（自动记录的唯一触发源） --------------------------- */
/* 只数 AI 楼层，玩家自己的输入不算。
   数字从「自动记录间隔 N + 1」开始（设 3 就显示 4），每完成一层 AI 回复 -1；
   减到 1 的那一层就当场在后台点一次「立即记录」（不再等下一层）。
   数字是 N+1 → 1 共 N 步，所以设 N 就正好是每 N 层记录一次。
   触发后数字停在 1，等这一轮记录真正跑完（scanning 变回 false）才回落到 N+1。
   触发只看倒计时自己的数字，不再用「上次记录时的楼层数」做差：
   生成中在途的那条消息一进 chat 就会被算成新的一层，倒数会提前掉，那就永远数不到点。 */

function cdEvery() {
    return clampInt(S.autoEvery, 1, 50, 3);
}

/* 倒计时的起始数字：设 N 层就显示 N+1，扣到 1 正好走了 N 步 = 每 N 层记录一次 */
function cdStartNum() {
    return cdEvery() + 1;
}

/* 到 1 了却没点成「立即记录」：把原因写进日志，方便对着日志排查。
   同一条原因只写一次（2 秒轮询会反复走同一条分支，不节流会刷屏）。 */
function cdDiag(reason) {
    if (CD.lastDiag === reason) return;
    CD.lastDiag = reason;
    log('楼层倒计时已到 1 但没触发记录：' + reason);
}

/* 已完成的 AI 楼层数 + 最后一条的签名（正文长度 + 尾部 12 字）。
   玩家楼层和系统消息一律不算。 */
function cdScanFloors(chat) {
    const arr = Array.isArray(chat) ? chat : [];
    let n = 0;
    let sig = '';
    for (let i = 0; i < arr.length; i++) {
        const m = arr[i];
        if (!m || m.is_system || m.is_user) continue;
        const t = String(m.mes || m.message || '');
        if (!t.trim()) continue;
        n++;
        sig = t.length + ':' + t.slice(-12);
    }
    return { n, sig };
}

/* 还在生成吗？is_send_press 是酒馆自己的发送标志；正文 30 秒不再变化就认为它卡住了，放行 */
function cdGenerating() {
    if (scanning) return true;
    if (CD.stableAt && Date.now() - CD.stableAt > 30000) return false;
    try { if (window.is_send_press) return true; } catch (e) { /* 取不到就算了 */ }
    try {
        const sp = getContext().streamingProcessor;
        if (sp && typeof sp.isStreaming === 'function' && sp.isStreaming()) return true;
    } catch (e) { /* 取不到就算了 */ }
    return false;
}

function cdRender() {
    const tab = document.querySelector('#dna-tab');
    if (!tab) return;
    const num = tab.querySelector('[data-dna="cdNum"]');
    const hint = tab.querySelector('[data-dna="cdHint"]');
    const every = cdEvery();
    const start = cdStartNum();
    const left = CD.left || start;
    if (num) {
        num.textContent = String(left);
        const soon = left <= 1;
        num.style.color = soon ? '#fff' : '';
        num.style.background = soon ? '#ff5252' : 'rgba(128,128,128,0.18)';
    }
    if (!hint) return;
    if (!S.enabled) hint.textContent = '插件已停用，倒计时不动';
    else if (!S.autoScan) hint.textContent = '「自动记录」开关是关的，倒计时不动';
    else if (scanning || CD.firing) hint.textContent = '正在记录…';
    else if (CD.pending) hint.textContent = '已到点，等这一轮记录完就自动点「立即记录」';
    else if (CD.holdAtOne) hint.textContent = '已触发记录，这一轮跑完就回到 ' + start + ' 层';
    else if (left <= 1) hint.textContent = '已到 1 层：到点就立刻自动点一次「立即记录」';
    else hint.textContent = '每 ' + every + ' 层 AI 回复自动记录一次（只数 AI 楼层）';
}

function cdReset(reason) {
    CD.left = cdStartNum();
    /* 立刻按当前会话对齐楼层数：重置后紧接着来的那一层也得能被数到 */
    try {
        const f = cdScanFloors(getContext().chat || []);
        CD.floors = f.n;
        CD.tailSig = f.sig;
    } catch (e) {
        CD.floors = -1;
        CD.tailSig = '';
    }
    CD.tailSig = '';
    CD.stableAt = 0;
    CD.pending = false;
    CD.holdAtOne = false;
    CD.lastDiag = '';
    /* 重置时聊天还是空的（刚启动 / 还没加载出楼层）：等真正读到楼层再对齐一次，
       否则那批历史楼层会被当成「这一会儿新涨的」，一进卡就白跑一次记录 */
    CD.awaitChat = (CD.floors === 0);
    if (reason === 'chat') log('楼层倒计时重置为 ' + CD.left + ' 层');
    cdRender();
}

/* 到点：后台点一次「立即记录」，走的流程和人手点完全一样。
   数字停在 1 不回弹，等这一轮记录真正跑完（scanning 变回 false）才回落到初始值。 */
function cdFire() {
    if (scanning || CD.firing) {
        CD.pending = true;
        cdDiag(scanning ? '上一轮记录还在跑，等它跑完自动补点' : '刚点过按钮还没放开（1.2 秒冷却），稍后自动补点');
        cdRender();
        return;
    }
    CD.pending = false;
    CD.firing = true;
    CD.holdAtOne = true;
    CD.left = 1;
    CD.lastDiag = '';
    try {
        const btn = document.querySelector('#dna-tab [data-dna="scanNow"]');
        if (btn) btn.click();
        else runScan({ depth: S.scanDepth });   /* 页签被冲掉时的兜底，行为一样 */
        log('楼层倒计时到 1：已自动点「立即记录」，这一轮跑完后倒计时回到 ' + cdStartNum() + ' 层');
    } catch (e) {
        log('楼层倒计时触发失败：' + (e && e.message ? e.message : e), 'error');
    } finally {
        setTimeout(() => { CD.firing = false; cdRender(); }, 1200);
        cdRender();
    }
}

/* 字数门槛：最新一层正文不够长就这一层不算数，等下一层再看 */
function cdMinCharsOk(chat) {
    const need = clampInt(S.autoMinChars, 0, 100000, 0);
    if (need <= 0) return { ok: true, len: 0, need: 0 };
    const last = lastAiMessage(chat);
    const len = cleanText(last && (last.mes || last.message)).length;
    return { ok: len >= need, len, need };
}

function cdTick() {
    try {
        if (!S.enabled) { cdDiag('插件已停用'); cdRender(); return; }
        /* 开关关掉就整条倒计时冻住；重新打开时按当前会话重新对齐，不会把停用期间的楼层一次性补扣 */
        if (!S.autoScan) { cdDiag('「自动记录」开关是关的'); CD.floors = -1; CD.tailSig = ''; cdRender(); return; }
        const ctx = getContext();
        const chat = ctx.chat || [];
        const { n, sig } = cdScanFloors(chat);

        /* 启动 / 换卡时聊天还没加载完（那时对齐到 0 层），现在读到真正的楼层了：
           只重新对齐，绝不把这批历史楼层当成新涨的扣掉——这正是「切回 A 卡还没到层数就
           自动记录一次」的来源 */
        if (CD.awaitChat) {
            CD.awaitChat = false;
            /* 一次带回 2 层以上：这是进来之前就存在的历史楼层，只对齐，一层都不扣 */
            if (n >= 2) {
                CD.floors = n;
                CD.tailSig = sig;
                CD.stableAt = Date.now();
                CD.left = cdStartNum();
                cdDiag('进入会话后聊天才加载出来，已按 ' + n + ' 层重新对齐（不补记历史楼层）');
                cdRender();
                return;
            }
            /* 只有 0～1 层：就是刚聊起来的第一层，按正常流程往下数 */
            if (n === 0) { cdRender(); return; }
        }

        /* 2 秒轮询里一次涨 2 层以上是不可能的（那就不是逐层新增，是换会话 / 楼层突变）：
           只对齐，不扣层也不触发 */
        const jump = n - CD.floors;
        if (CD.floors >= 0 && jump >= 2) {
            CD.floors = n;
            CD.tailSig = sig;
            CD.stableAt = Date.now();
            CD.left = cdStartNum();
            cdDiag('楼层数一次跳了 ' + jump + ' 层，按换会话处理：只对齐，不触发记录');
            cdRender();
            return;
        }

        /* 刚进来 / 换会话 / 删了楼层：重新对齐，倒计时不给负数 */
        if (CD.floors < 0 || n < CD.floors) {
            CD.floors = n;
            CD.tailSig = sig;
            CD.stableAt = Date.now();
            if (!CD.left) CD.left = cdStartNum();
            cdRender();
            return;
        }

        /* 正文还在变：这一层还在写（或者刚写完那一瞬间），先别动计数 */
        if (sig !== CD.tailSig) {
            CD.tailSig = sig;
            CD.stableAt = Date.now();
            cdRender();
            return;
        }

        if (cdGenerating()) {
            if (CD.left <= 1 && !CD.holdAtOne) cdDiag('AI 还在生成（或上一轮记录在跑），等它结束再点');
            cdRender();
            return;
        }

        /* 上一次触发的那轮记录已经跑完：数字这才从 1 回落到初始值 */
        if (CD.holdAtOne && !scanning) {
            CD.holdAtOne = false;
            CD.lastDiag = '';
            CD.left = cdStartNum();
            log('这一轮记录已完成，楼层倒计时回到 ' + CD.left + ' 层');
            cdRender();
        }

        /* 到点了但上一轮还在跑：等它跑完再点 */
        if (CD.pending) {
            if (!scanning && !CD.firing) cdFire();
            else { cdDiag('这一轮已经到点，正在等上一次记录跑完'); cdRender(); }
            return;
        }

        if (n === CD.floors) { cdRender(); return; }

        /* 真的多了楼层：一层一层往下扣，扣到 1 的那一层当场点「立即记录」 */
        const delta = n - CD.floors;
        CD.floors = n;
        for (let i = 0; i < delta; i++) {
            if (CD.left > 1) CD.left -= 1;
            if (CD.left > 1) continue;
            /* 到 1 了：这一层就是最后一层，不再等下一层，直接触发 */
            const g = cdMinCharsOk(chat);
            if (!g.ok) {
                cdDiag('最新一层正文只有 ' + g.len + ' 字，没到门槛 ' + g.need + ' 字，这一层先不记录');
                break;
            }
            cdFire();
            break;
        }
        cdRender();
    } catch (e) {
        console.warn('[DNA] countdown tick failed', e);
        cdDiag('倒计时检查异常：' + (e && e.message ? e.message : e));
    }
}

/* 插件启动 / 换会话时都要有这条轮询：后台自动跑，不依赖面板开没开 */
function cdStart(reason) {
    cdReset(reason);
    if (CD.timer) return;
    CD.timer = setInterval(cdTick, 2000);
}

function onChatChanged() {
    cdStart('chat');
    selected = null;
    renderList();
    /* 模板和自动生成的上下文预设都是按卡记的，换卡 / 换会话后下拉框和徽标要跟着变 */
    try { renderTemplateUI(); } catch (e) { /* 页签还没挂上就算了 */ }
    try { renderPresetCard('lib'); } catch (e) { /* 同上 */ }
    /* 「按世界书生成」的数据源是当前角色卡的世界书，换卡后必须重读 */
    WB_LIB_CACHE = [];
    WB_LIB_BOOK = '';
    /* 发送数据：勾选按角色卡 / 存档分开存，换库后缓存和列表都得跟着换 */
    sendEntriesCache = [];
    sendOpenBooks = new Set();   /* 分组折叠状态也跟着换一本干净的书单 */
    try { renderSendInfo(); renderSendBookHint(); } catch (e) { /* 页签还没挂上就算了 */ }
    /* 正停在「发送数据」页签时换卡，必须重读新卡的世界书并重绘条目列表。
       以前只清了 cache 不重读，列表就停在上张卡上，看着像"勾选全没了"——
       其实勾选是按卡存的，切回去还在。 */
    try {
        const sendPanel = document.querySelector('#dna-tab [data-dna-panel="send"]');
        if (sendPanel && sendPanel.offsetParent !== null) loadSendSource();
    } catch (e) { /* 页签没打开就不用管，切过去时会自己读 */ }
    (async () => {
        try {
            const cur = document.querySelector('#dna-tab');
            if (!cur) return;
            if (cur.dataset.sub === 'ranobe') await renderLib('ranobewb');
            if (cur.dataset.sub === 'send') await loadSendSource();
            /* 角色照片：换卡后当前档案库变了，下拉与提示词跟着换成新库 */
            if (cur.dataset.sub === 'photo') { renderPhotoChars(); photoFillPrompt(); }
        } catch (e) { /* 页签还没挂上就算了 */ }
    })();
    /* 换存档后让用户看得见现在用的是哪一份档案库 */
    log('档案库：' + cardLabel() + ' · ' + Object.keys(currentEntries()).length + ' 份档案');
    /* 进入角色卡 / 换聊天：按开关把世界书切到这张卡的主世界书 */
    followCardWorldBook().then((changed) => {
        if (!changed) return;
        log('世界书已跟随角色卡切到「' + S.genBook + '」');
        loadGenSource();
        renderGenInfo();
    }).catch(() => { /* 取不到角色卡就保持原样 */ });
}

/* ------------------------------ 启动 ------------------------------ */
function boot() {
    /* 开关同步：document 级监听，必须在面板挂上之前就装好 */
    installDnaToggleSync();
    /* 智绘姬是异步把设置面板插进 DOM 的，这里轮询等它建好再挂载 */
    let tries = 0;
    const timer = setInterval(() => {
        tries++;
        if (injectIntoChatu8()) {
            clearInterval(timer);
            startWatchdog();
            watchViewport();
            applyUiMode();
            renderReqBreak();   /* 面板挂上之后再渲染一次「请求组成」 */
            return;
        }
        /* 独立版：智绘姬设置面板可能很晚才被打开（甚至几分钟后）。这里不设上限，
           一直等着——它一出现就把「档案库」页签挂上去，不需要用户做任何操作。 */
        if (tries === 240) {
            console.warn('[DNA] 暂未检测到智绘姬设置面板；它一旦被打开，档案库页签会自动挂载。也可以用扩展菜单里的「角色 DNA 档案库」独立入口。');
        }
    }, 500);

    if (!extension_settings[MODULE]) saveSettings(true);

    /* 内置默认预设：第一次装（或之前从没装过这一份）就自动塞进上下文预设列表 */
    ensureDefaultPreset()
        .then(() => ensureDefaultGenPreset())
        .then(() => ensureDefaultRanobePreset())
        .then(() => ensureDefaultBatchPreset())
        .then(() => { try { migrateGenPresets(); } catch (e) { /* 迁移失败不影响使用 */ } })
        .then(() => { try { upgradeTemplateOnce(); } catch (e) { log('模板升级检查失败：' + (e && e.message ? e.message : e), 'error'); } })
        .then(() => {
            try { renderPresetCard('lib'); renderPresetCard('gen'); renderPresetCard('ranobe'); renderPresetCard('batch'); } catch (e) { /* 页签还没挂上就算了，fill() 会再渲染 */ }
        })
        .catch(() => { /* 内置预设装不上不影响手动导入 */ });

    /* 楼层倒计时：消息落地后补一次（让这一层尽快算进去），另有 2 秒轮询兜底 */
    eventSource.on(event_types.MESSAGE_RECEIVED, () => { setTimeout(cdTick, 400); });
    eventSource.on(event_types.CHAT_CHANGED, onChatChanged);
    /* 只换角色卡、会话没变时，酒馆不一定发 CHAT_CHANGED，列表就会停在上一张卡，
       看起来像"设为全局的角色在别的卡里不见了"。所以这个事件也跟一遍。 */
    try { eventSource.on(event_types.CHARACTER_CHANGED, onChatChanged); } catch (e) { /* 老版本没有这个事件就算了 */ }
    cdStart();
    /* 启动时先按当前角色卡对一次世界书 */
    followCardWorldBook().then((changed) => { if (changed) loadGenSource(); }).catch(() => { /* 忽略 */ });
    /* 发送数据：必须在智绘姬注册监听之前排到最前面，所以尽早就装 */
    installSendHooks();
    startClickTriggerWatcher();
    renderReqBreak();
    setTimeout(installSendHooks, 5000);
    setTimeout(installSendHooks, 20000);
    log('档案库已加载 v4.1.3 · 独立版（只读智绘姬配置，内置存储 + 上下文预设）');
}

/* 智绘姬重载页签内容时会把我们的页签冲掉，这里兜底重新挂载 */
let watchdog = null;
function startWatchdog() {
    if (watchdog) return;
    watchdog = setInterval(() => {
        const modal = document.querySelector('#ch-settings-modal');
        if (!modal) return;
        const nav = modal.querySelector('.st-chatu8-nav');
        if (!nav || nav.querySelector('[data-tab="dna"]')) return;
        if (injectIntoChatu8()) log('页签被重建，已重新挂载');
    }, 3000);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
} else {
    boot();
}


/* ------------------------------ 独立入口：没有智绘姬也能用 ------------------------------ */
/* 档案库原本只作为页签挂在智绘姬设置面板里。独立版让它在没装智绘姬的环境也能单独打开：
   把同样的 #dna-tab 放进自己的容器，外面套一层 #st-chatu8-settings —— dna.css 的选择器
   以那个 id 作锚点，套上它样式就和页签模式一模一样，不用为独立模式再维护一套 CSS。 */
let dnaStandalone = null;

function openDnaStandalone() {
    /* 这里绝对不能再"硬开"智绘姬的 #ch-settings-modal：
       只把它的 display 改成 flex 会绕过智绘姬自己的打开流程 —— 面板高度算不出来（只占半屏），
       关闭逻辑也不生效（点关闭 / 点返回都没反应）。档案库请从智绘姬设置面板里的「档案库」页签进；
       这个函数只负责在没有智绘姬的环境里提供我们自己的独立弹窗。 */
    if (dnaStandalone) {
        dnaStandalone.classList.add('is-open');
        try { dnaStandalone.style.display = 'flex'; } catch (e) { /* 忽略 */ }
        try { bindPanel(); renderList(); renderTemplateUI(); } catch (e) { /* 忽略 */ }
        maybeShowDnaNotice();
        return true;
    }
    const mask = document.createElement('div');
    mask.className = 'dna-standalone-mask';
    mask.innerHTML =
        '<div class="dna-standalone-box" role="dialog" aria-label="角色 DNA 档案库">' +
        '<div class="dna-standalone-head">' +
        '<span class="dna-standalone-title"><i class="fa-solid fa-dna"></i> 角色 DNA 档案库</span>' +
        '<button type="button" class="dna-standalone-close" title="关闭">\u00d7</button>' +
        '</div>' +
        '<div id="st-chatu8-settings" class="dna-standalone-body"><div id="dna-tab" class="dna-standalone-tab">' + PANEL_HTML + '</div></div>' +
        '</div>';
    /* 关键样式用内联兜底：万一 dna.css 被浏览器缓存成旧版本，也不会退化成"只占半屏" */
    try {
        mask.style.position = 'fixed';
        mask.style.inset = '0';
        mask.style.zIndex = '100000';
        mask.style.display = 'flex';
        mask.style.alignItems = 'center';
        mask.style.justifyContent = 'center';
        mask.style.padding = '12px';
        mask.style.background = 'rgba(0,0,0,.55)';
    } catch (e) { /* 忽略 */ }
    document.body.appendChild(mask);
    dnaStandalone = mask;
    mask.classList.add('is-open');
    const close = () => {
        try { mask.style.display = 'none'; } catch (e) { /* 忽略 */ }
        mask.classList.remove('is-open');
    };
    /* 顶部「×」和点遮罩空白处都能关；ESC 也能关（下面单独绑） */
    mask.setAttribute('data-dna-closable', '1');
    mask.querySelector('.dna-standalone-close').addEventListener('click', close);
    mask.addEventListener('click', (e) => { if (e.target === mask) close(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mask.classList.contains('is-open')) close();
    });
    try { bindPanel(); renderList(); renderTemplateUI(); } catch (e) {
        log('独立面板渲染失败：' + ((e && e.message) || e), 'error');
    }
    log('已打开独立档案库面板（未检测到智绘姬设置面板）');
    return true;
}

/* 酒馆 AI 消息操作栏上的「档案生成」按钮：独立版没有智绘姬那种点击菜单，
   这是单楼层建档的唯一入口。只追加自己那一个按钮，别人的一个不动。 */
let dnaFloorBtnBound = false;
function ensureDnaFloorButtons() {
    const draw = () => {
        try {
            document.querySelectorAll('.mes[is_user="false"][mesid]').forEach((mes) => {
                const btns = mes.querySelector('.mes_buttons');
                if (!btns || btns.querySelector('.dna-mes-btn')) return;
                const id = mes.getAttribute('mesid');
                if (id == null || id === '') return;
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'dna-mes-btn';
                b.title = '用这一层正文生成 / 更新角色档案（角色 DNA）';
                b.innerHTML = '<i class="fa-solid fa-dna"></i>';
                b.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (typeof window.__DNA_RECORD_FLOOR__ === 'function') window.__DNA_RECORD_FLOOR__(Number(id));
                });
                btns.appendChild(b);
            });
        } catch (e) { /* 忽略 */ }
    };
    draw();
    if (dnaFloorBtnBound) return;
    dnaFloorBtnBound = true;
    try { eventSource.on(event_types.MESSAGE_RENDERED, () => setTimeout(draw, 80)); } catch (e) { /* 忽略 */ }
    try { eventSource.on(event_types.CHARACTER_MESSAGE_RENDERED, () => setTimeout(draw, 80)); } catch (e) { /* 忽略 */ }
    setInterval(draw, 4000);
}

/* ------------------------------ 智绘姬「连点正文」气泡：插入「档案生成」 ------------------------------ */
/* 智绘姬的 click-trigger 气泡每次翻页都会把按钮全部删掉重建（renderPage 里 existingButtons.forEach(btn=>btn.remove())），
   所以我们不改它的源码，只监听气泡重建、把自己的按钮补回去：只在第一页、紧跟「图片生成」后面。 */
let dnaLastMesEl = null;
function dnaTrackLastMes() {
    if (dnaTrackLastMes.bound) return;
    dnaTrackLastMes.bound = true;
    /* 捕获阶段记录最后一次点到的楼层：点气泡按钮时用它定位 mesid */
    document.addEventListener('click', (e) => {
        const t = e.target;
        const mes = (t && t.closest) ? t.closest('.mes[mesid]') : null;
        if (mes) dnaLastMesEl = mes;
    }, true);
}
function dnaMesidOf(el) {
    if (!el) return null;
    const v = el.getAttribute('mesid');
    return (v == null || v === '') ? null : Number(v);
}
function dnaCloseClickTrigger() {
    try {
        const bb = document.querySelector('.st-chatu8-click-trigger-bubble');
        if (bb) bb.remove();
        const ov = document.querySelector('.st-chatu8-click-trigger-overlay');
        if (ov) ov.remove();
    } catch (e) { /* 忽略 */ }
}
function ensureClickTriggerDnaButton() {
    document.querySelectorAll('.st-chatu8-click-trigger-bubble').forEach((bubble) => {
        const btns = bubble.querySelectorAll('.st-chatu8-click-trigger-button');
        if (!btns.length) return;
        const first = btns[0];
        const mine = bubble.querySelector('.dna-click-trigger-btn');
        /* 第一页第一个按钮是「图片生成」才插；翻到第二页就撤掉，免得占位 */
        const onFirstPage = /图片生成/.test(first.textContent || '');
        if (!onFirstPage) { if (mine) mine.remove(); return; }
        if (mine) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'st-chatu8-click-trigger-button dna-click-trigger-btn';
        b.innerHTML = '<i class="fa-solid fa-dna"></i><span>档案生成</span>';
        b.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const mesid = dnaMesidOf(dnaLastMesEl);
            /* ⚠ 必须让智绘姬自己关这个气泡，不能直接删 DOM：
               它用模块级变量 currentOverlay / currentBubble 记录状态，closeActionBubble()
               才会把它们置回 null。我们若只 remove() 掉节点，那两个变量还指着已删除的元素，
               智绘姬就认为"气泡还开着"，下次双击（连点）就再也不会弹出来了。
               点它自己的「取消」按钮 = 完整走一遍 closeActionBubble()，状态才会复位。 */
            const cancelBtn = bubble.querySelector('.st-chatu8-click-trigger-button.cancel');
            if (cancelBtn) {
                try { cancelBtn.click(); } catch (err) { dnaCloseClickTrigger(); }
            } else {
                dnaCloseClickTrigger();
            }
            if (mesid != null && typeof window.__DNA_RECORD_FLOOR__ === 'function') {
                window.__DNA_RECORD_FLOOR__(mesid);
            } else {
                toast('没找到当前楼层，先点一下要建档的那层正文', 'error');
            }
        });
        first.insertAdjacentElement('afterend', b);
    });
}
function startClickTriggerWatcher() {
    dnaTrackLastMes();
    try {
        const obs = new MutationObserver(() => {
            /* 没气泡时几乎零开销 */
            if (document.querySelector('.st-chatu8-click-trigger-bubble')) ensureClickTriggerDnaButton();
        });
        obs.observe(document.body, { childList: true, subtree: true });
    } catch (e) { /* 忽略 */ }
    setInterval(ensureClickTriggerDnaButton, 1500);
}

/* ==================== 更新日志 ==================== */
/* 手写在这里，不依赖网络：装好就能看，检查更新失败也不影响这个列表。
   图标按关键字自动挑，规则参考智绘姬的 renderChangelog。 */
const DNA_CHANGELOG = [
    { version: '4.4.1', date: '2026-12-31', changes: [
        '修复形态切换、字段锁、永久封印、回档和图鉴联动问题；旧档导入改为保护锁定内容的合并更新。',
    ] },
    { version: '4.4.0', date: '2026-12-31', changes: [
        '新增「武器装备dna」，记录专属、常备和临时装备，无装备时留空不发送；盔甲等穿戴式防具统一归入服装。',
    ] },
    { version: '4.3.1', date: '2026-12-26', changes: [
        '修复启用全局角色后自动切换形态改名不生效的问题，同步姓名和字段锁，重名时保留原档。',
    ] },
    { version: '4.3.0', date: '2026-12-26', changes: [
        '补齐同人图鉴联动：多形态查询与切换、同楼多形态追加、字段锁柔性写入、状态查询和档案变更通知。',
    ] },
    { version: '4.2.10', date: '2026-12-24', changes: [
        '修复图鉴接口：新建/修改角色时支持写入「物种」「性别/年龄」「别称」；listRoles 与发送时钩子过滤掉查不到的角色，取消抛错或产生空条目；beforeSend 钩子各自容错',
        '修复旧楼重画/续写时的角色挑选：优先按本次请求的楼层取正文，其次取请求里的 <待编译源文本>，都没有才退回最新一层。'
    ] },
    { version: '4.2.9', date: '2026-12-24', changes: [
        '内置预设与内置字段规范补强制写入规则：正文明确写到的头部配饰、面部纹身/疤痕/痣、乳头挂饰、上下半身纹身/疤痕/胎记/机械接缝、衣物图案/花纹/标志，必须写入对应字段',
        '内置预设更新并自动重装。'
    ] },
    { version: '4.2.8', date: '2026-12-24', changes: [
        '移除 4.2.7 中加入的成年男性私密尺寸记录，以及上半身肩部、手部和下半身腰腹的额外细节；头部「发饰/配饰」、胸部乳头挂饰、腰腹阴毛与小穴/后庭插入物',
        '内置预设更新并自动重装。'
    ] },
    { version: '4.2.7', date: '2026-12-24', changes: [
        '内置预设补全细节：头部 DNA 第 8 项扩为「发饰/配饰」，眼镜、墨镜、眼罩、创可贴、口罩、耳饰等头部配饰都记在这里；上半身 DNA「胸部」加乳头挂饰',
        '内置预设更新并自动重装。'
    ] },
    { version: '4.2.6', date: '2026-12-18', changes: [
        '内置预设改版后强制切换到最新内置预设：自动记录、手动生成、同人资料库三套都换成最新内置那份并启用，取消保留旧的当前选择、默认预设或按卡选择。',
        '内置预设版本升到 v4.2.6：更新后三套内置预设自动重装并强制切换。'
    ] },
    { version: '4.2.5', date: '2026-12-18', changes: [
        '三份内置预设的输出模板新增第 4 条：只允许输出思考标签、档案容器、<dna>、<disclaimer> 四种标签，严禁任何额外标签或自造容器名；「输出格式确认」条目同步补一句。',
        '删掉三份预设配置中心里没用的「生图数量」变量及其在工具引导条目中的残留引用。',
        '内置预设更新并自动重装。'
    ] },
    { version: '4.2.4', date: '2026-12-17', changes: [
        '修「手动生成」：切到该页签时重新读取角色管理与服装预设，智绘姬那边刚改过的条目不用再刷新页面就能看到。',
        '修「角色照片」：切换角色卡后若正停在该页签，下拉列表与提示词立刻换成新卡对应的档案库，取消停留在上一张卡的内容。',
        '修「批量重做」的酒馆后端代理开关：补上独立开关，现在可单独开关并生效。'
    ] },
    { version: '4.2.3', date: '2026-12-14', changes: [
        '头部DNA 删掉「发长」这一栏：从 25 项变 24 项，头部 / 上半身 / 下半身三处 DNA 的总计数随之从 43 项改成 42 项',
        '头发的长度改由发型承担：「主发型」和「当前发型」必须写成一个长度 Tag 加一个造型 Tag，同一栏里不许出现两个互相矛盾的长度 Tag',
        '旧档案里已经写好的发长不做代码级迁移：§2.5 已补规则，重写头部DNA 时直接丢掉「发长字段」这一项、把长度并进主发型，跑一次自动更新或批量重做就自然收敛。',
        '内置预设版本升到 v4.2.3：更新后自动覆盖内置预设。'
    ] },
    { version: '4.2.2', date: '2026-12-14', changes: [
        '档案模板恢复 17 字段：上半身外貌串 / 下半身外貌串 / 上半身服装串 / 下半身服装串 重新放回模板与输出格式，4.2.0 的删字段改动整体回滚。',
        '「发送给 AI 的字段」默认关掉六栏：外貌特征、当前衣着/装扮、上半身外貌串 / 下半身外貌串 / 上半身服装串 / 下半身服装串',
        '四串的发型改为只写一次：外貌串与上半身服装串里的发型一律取头部DNA「当前发型」的值，当前发型写 {same as initial} 时才用「主发型」；不再把主发型',
        '内置预设恢复到 17 字段版，手动生成与同人库两份同时保留 4.2.1 的思考约束，字段计数统一写 17。',
        '升级处理：内置模板结构版本升到 v4.2.2，13 字段那份自定义模板自动删除并切回内置 17 字段版；不再清空档案里的四串，缺四串的旧档案会在日志里报数量'
    ] },
    { version: '4.2.1', date: '2026-12-13', changes: [
        '修「手动生成」「同人库」两份内置预设的输出截断：模型把整份档案在思考里先打一遍草稿，等真要写 <dna> 块时输出额度已经用完，于是只收到思考、没有档案',
        '补全规则不再自相矛盾：资料没写时推定一个具体值就是规则授权的补全，不算编造，一次选定即锁定；角色分量、前后矛盾取哪一处、人形 / 兽形判定这些「写进思考」的要求全部压成一行',
        'ToolCall 引导里原来写着「所有详细规划统一移交至 think_tag 完成」，等于指示模型把草稿塞进思考，已改成只走内部 AST 注释，think_tag 只留收录名单。',
        '内置预设版本升到 v4.2.1：更新后自动用新版替换掉旧的手动生成 / 同人库 / 档案库 / 批量重做内置预设。'
    ] },
    { version: '4.2.0', date: '2026-12-13', changes: [
        '档案模板从 17 字段改成 13 字段：删掉「上半身外貌串 / 下半身外貌串 / 上半身服装串 / 下半身服装串」。生图提示词不再随档案保存',
        '升级时自动清空旧档案里这四栏的内容，并把这些名字从「照片提示词」的勾选里去掉；内置模板与内置预设自动替换成新版，无需手动删。',
        '三份上下文预设与批量重做预设同步删掉四串规则：条目二整节、输出格式 JSON 示例里的四个键、任务确认里的拼装要求、角色分型里的串前缀规则全部移除，字段计数改成 13。',
        '「照片提示词」默认勾选改为头部DNA / 上半身DNA / 下半身DNA / 上半身服装 / 下半身服装；勾的栏全空时兜底也改成分部位 DNA 与服装。'
    ] },
    { version: '4.1.3', date: '2026-12-13', changes: [
        '撤掉 4.1.2 的「破开 LLM 页字符上限」：设置页开关、立即解除按钮、maxlength 摘除与监听全部删除。这个功能没验证住原版的截断方式，先不做了，不碰存档。',
        '发送 & 日志页签「最近一次请求」的 DNA 明细：每个角色都能点开看这次实际发给 AI 的 DNA 正文，无需再翻日志。'
    ] },
    { version: '4.1.2', date: '2026-12-13', changes: [
        '新增「破开 LLM 页字符上限」：原版智绘姬「组合提示词」与「AI 回复」两个框有字符上限，长提示词贴进去会被截断看不全。打开后档案库摘掉设置面板里输入框的 maxlength'
    ] },
    { version: '4.1.1', date: '2026-12-13', changes: [
        '批量重做页签的角色列表改成跟随档案库：同一份分组顺序、同一套搜索，档案库有的一定在这里有，档案库一有变动这页跟着刷新，并按本名归组显示。',
        '批量重做页签新增「测试工具」：① 只组装把这一轮真正发出去的 messages 与 tools 逐条摊开预览；② 组装 + 发测试请求会真发一次，结果只显示、不写档案',
        '批量重做页签新增自己的「AI 回复」框；此前跑批的实时输出是借用手动生成那一格的，现在归位到本页。',
        '页面重排：说明块 + 大号计数、带图标的搜索框与一键清空、全选这批 / 反选 / 清空勾选、每轮数量改成步进器并加 3 / 5 / 10 / 一轮跑完 快捷档',
        '自动建档的收录门槛改进上下文预设：条目一现在要求「姓名里必须有名字或有姓氏」才建档'
    ] },
    { version: '4.1.0', date: '2026-12-13', changes: [
        '批量重做从「借用手动生成那套」升级成独立功能，新开一个「批量重做」页签：勾选列表、每轮数量、上下文预设、LLM 配置、进度全在一页里，档案库那边的勾选框和工具栏撤掉了',
        '新增专用上下文预设「DNA批量重做版」。它自成第四套预设，跟档案库 / 手动生成 / 同人库三套完全分开，导入导出、逐条开关、设为默认、更新内置都支持',
        'LLM 配置可以单独选一份给批量重做用，不选就自动跟着手动生成那份走，再退到档案库的；跑之前的确认框里会显示实际用的模型，配错当场看得见。中断按钮并入全局中断机制。',
        '每轮送几个角色改成自己填并记住。勾选不再有上限，跑起来按这个数字分批，已选数量旁会显示要分几轮，进度逐轮刷新到最后。',
        '列表每行带状态标记：字段齐/ 缺 N 个字段/ 还没有内容，按「新字段填了几个」判定，方便一眼挑出不满意的角色。'
    ] },
    { version: '4.0.2', date: '2026-12-13', changes: [
        '旧的三套内置上下文预设不再装载，并且会从你现有的预设列表里自动删掉：档案库「DNA档案记录版」、手动生成「昆仑DNA建档版 · 世界书角色」、同人库「昆仑DNA同人档案记录版」',
        '字段结构跟当前模板对不上的自定义模板自动删除，统一用内置最新的十七字段模板；按新结构自建、字段数一样的模板保留。每张卡记住的模板选择若指向已删模板也会一并清掉。',
        '批量重做成功后自动清掉档案里的旧字段，详情页不再新旧两套并排。为防丢内容设了条件：只有对应的新字段全部填满才删，漏填的话旧字段留着，日志会写明是哪个字段没填满',
        '「更新内置」按钮和「检查我的预设」的对照基准改成三份分部位版；旧版文件已从扩展包里移除。'
    ] },
    { version: '4.0.1', date: '2026-12-13', changes: [
        '档案库批量重做里的「5 个」是一轮送几个，不是勾选上限。现在全选会把所有角色都勾上，工具栏会显示「已选 N 个 · 分 M 轮」。',
        '批量重做过程中按「已处理 / 总数」报进度：勾 10 个就是第一轮跑完显示 5/10、第二轮跑完 10/10。'
    ] },
    { version: '4.0.0', date: '2026-12-13', changes: [
        '档案模板改成 17 字段：核心DNA 拆成「头部DNA / 上半身DNA / 下半身DNA」，服装DNA 拆成「上半身服装 / 下半身服装」',
        '内置预设各新增一份「· 分部位版」，旧的十二段版原样保留，六份一起装、随时能切；没有已选预设时默认落在分部位版。',
        '档案库新增批量重做：角色列表可以勾选，点「批量重做」就按当前模板把选中的角色重新生成一遍 DNA，每 5 个一轮依次跑，用「手动生成」那套上下文预设。旧字段原样保留',
        '升级时自动把还在用旧字段模板的人切到最新内置模板，并弹一条 10 秒的提示，提醒去切「· 分部位版」上下文预设。新装的用户默认就是最新模板，不弹提示。'
    ] },
    { version: '3.8.1', date: '2026-12-12', changes: ['「发送数据」组头的常驻 / 触发 / 实时三个小按钮发白——它们共用的胶囊样式从来没定义过，按钮退回浏览器默认外观了。', '条目行里的常驻 / 触发两个胶囊一并修好；实时开关打开时仍是蓝色，尺寸都没变。'] },
    { version: '3.8.0', date: '2026-12-12', changes: ['手动生成「① 按世界书条目生成」的条目列表改为每页 20 条，世界书上千条时打开面板不再卡。', '翻页条放在列表框下方；换世界书或改搜索词自动回到第 1 页，翻页后列表滚回顶部。'] },
    { version: '3.7.9', date: '2026-12-12', changes: ['全局角色被 AI 更新一次后就从「全局角色」栏位里消失，再点小地球却提示「全局库里已经有同名角色」——重建档案时把全局标记丢了。', '回档、导入覆盖同一条全局角色也会把全局标记弄丢。', '打开档案库自动认回被旧版本弄丢全局标记的档案，无需重新设为全局。'] },
    { version: '3.7.8', date: '2026-12-12', changes: ['公告置顶段收尾补上对数据来源的致谢。'] },
    { version: '3.7.7', date: '2026-12-12', changes: ['公告置顶「检查我的预设」，逐套核对上下文预设是否等于插件自带那份，并可一键更新内置。', '公告里说清「装了新插件 ≠ 预设自动变新」，防止用旧预设却以为已经生效。'] },
    { version: '3.7.6', date: '2026-12-11', changes: ['同一次回复只要出现档案截断，整份回复不收录并提示截断。'] },
    { version: '3.7.5', date: '2026-12-11', changes: ['三份内置预设改为每份角色档案一对 <dna> 标签，解析时逐档校验。'] },
    { version: '3.7.4', date: '2026-12-11', changes: ['内置预设改用新版昆仑 IDE 结构；原样保留开头三项和末尾七项，档案请求继续使用角色 JSON 契约。'] },
    {
        version: '3.7.3',
        date: '2026-12-11',
        changes: [
            '3.7.1 起同人库面板多出一个闭合标签，导致页签容器被提前关闭、所有页签内容挤在一起'
        ]
    },
    {
        version: '3.7.2',
        date: '2026-12-11',
        changes: [
            '库操作面板打开时按屏幕实际宽高摆位，右边缘贴屏幕右侧，下方放不下就向上弹，高度封顶后可滚动，取消跑出屏幕'
        ]
    },
    {
        version: '3.7.1',
        date: '2026-12-11',
        changes: [
            '同人库「库操作」伸缩块弹到屏幕外面 —— 按钮挪到搜索栏右边，面板右对齐向左展开，高度封顶可滚动'
        ]
    },
    {
        version: '3.7.0', date: '2026-12-11',
        changes: ['同人库分类系统按内置资料库重写，独立作品、系列合集、服装和角色共用搜索与分类结果。', '支持：作品内角色分组、服装跨类标签和按系列键归集合并，列表与分类计数使用同一批记录。']
    },
    {
        version: '3.6.2',
        date: '2026-12-11',
        changes: [
            '小分类写着有数字、点进去却是空的 —— 大类和小类的计数以前数的是全库，现在跟着「独立作品 / 系列合集 / 某个系列」的范围走',
            '面包屑上的数量也跟着当前范围算'
        ]
    },
    {
        version: '3.6.1',
        date: '2026-12-11',
        changes: [
            '一进同人库就被自动筛到第一个分类，列表只剩二十来条 —— 现在默认是全部作品',
            '分类下拉里加「全部作品」，从某个分类能直接退回来'
        ]
    },
    {
        version: '3.6.0',
        date: '2026-12-11',
        changes: [
            '作品区加「独立作品 / 系列合集」切换 —— 系列合集按 parent 归组，列系列卡片，点进去看这个系列下的作品',
            '服装区加「全部 / 通用穿搭 / 作品专属」来源切换',
            '子类超过 8 个时折叠，带「展开全部 」',
            '作品 / 服装区的层次跟同人图鉴对齐 —— 视图 → 子视图 → 搜索+分类 → 大类 → 子类'
        ]
    },
    {
        version: '3.5.1',
        date: '2026-12-11',
        changes: [
            '大类改回媒体类型，细分风格下沉成子类胶囊 —— 跟同人图鉴脚本的分法对齐',
            '作品的子类只统计当前大类下的风格，切大类时子类自动重算'
        ]
    },
    {
        version: '3.5.0',
        date: '2026-12-11',
        changes: [
            '重构：作品 / 服装的分类换成按钮式，原来的下拉分类整套删掉',
            '子类计数按所在大类内统计，不会再出现比大类总数还多的数',
            '目录还没载入时不再把已选分类清空'
        ]
    },
    {
        version: '3.4.16',
        date: '2026-12-08',
        changes: [
            '世界书组头加「实时」开关，开着之后这本书里新增的条目会自动跟着勾上'
        ]
    },
    {
        version: '3.4.15',
        date: '2026-12-08',
        changes: [
            '条目区的世界书组头上加了「常驻 / 触发」按钮，点一下整本书的条目全设成该模式，再点一次取消',
            '条目行不再逐行重算勾选表，展开大世界书快不少'
        ]
    },
    {
        version: '3.4.14',
        date: '2026-12-08',
        changes: [
            '单独勾选世界书时不生效，下面条目区不出现那本书的条目'
        ]
    },
    {
        version: '3.4.13',
        date: '2026-12-08',
        changes: [
            '「发送数据」条目区按世界书分组折叠，点组头才展开那本书的条目',
            '选很多本书、几千条条目时不再一次性渲染，不会卡'
        ]
    },
    {
        version: '3.4.12',
        date: '2026-12-08',
        changes: [
            '「发送数据」世界书那行不再显示点了没反应的「常驻 / 触发」按钮'
        ]
    },
    {
        version: '3.4.11',
        date: '2026-12-08',
        changes: [
            '「发送数据」点「全选」之后世界书列表不打勾'
        ]
    },
    {
        version: '3.4.10',
        date: '2026-12-08',
        changes: [
            '「发送数据」世界书那行的四个按钮改成等宽方格、并列一排，去掉图标只留文字'
        ]
    },
    {
        version: '3.4.9',
        date: '2026-12-08',
        changes: [
            '「发送数据」世界书那行的四个图标按钮挪到搜索框下面，改成带文字说明的按钮，取消和搜索框挤一行'
        ]
    },
    {
        version: '3.4.8',
        date: '2026-12-08',
        changes: [
            '「发送数据」的勾选本来就按角色卡分开存，但换角色卡时条目列表不重新读，看着像勾选全丢了',
            '现在换卡会立刻重读并显示那张卡自己的勾选，切回去还在'
        ]
    },
    {
        version: '3.4.7',
        date: '2026-12-08',
        changes: [
            'AI 这轮判不出出处会写「无」，把档案里原有的同人标签冲掉；现在「无」这类占位写法不再覆盖已有标签'
        ]
    },
    {
        version: '3.4.6',
        date: '2026-12-08',
        changes: [
            '禁词表改成整份可编辑。内置的 322 条直接展开在输入框里，随手删改，改坏了点「恢复内置默认」还原'
        ]
    },
    {
        version: '3.4.5',
        date: '2026-12-06',
        changes: [
            '读取设置时写错一个变量名，导致档案库一加载就报「v is not defined」、扩展装不上'
        ]
    },
    {
        version: '3.4.4',
        date: '2026-12-06',
        changes: [
            '条目两种勾选。常驻发送每次必发；触发发送只在正文出现对应内容时才发，勾选换回来还是原样',
            '全选拆成「全选常驻 / 全选触发 / 全不选」，可以一批一批地设，无需逐条点',
            '禁词表。正文里出现常见词不算命中，内置 322 条；「发送数据」页签底部可以自己再加',
            '条目禁用表。条目名称里带这些词的，不管常驻还是触发都不发送'
        ]
    },
    {
        version: '3.4.3',
        date: '2026-12-06',
        changes: [
            '检查更新有时一直显示「已是最新」。三个版本源改成全部查一遍取最高版本，取消是谁先通就用谁——jsDelivr 对分支有缓存，可能还停在上一个版本，先问到它就会误判'
        ]
    },
    {
        version: '3.4.2',
        date: '2026-12-06',
        changes: [
            '手动生成与「发送数据」的条目搜索现在连正文一起搜。搜正文里的词也能找到条目，纯靠正文命中的那几条会附一句命中片段'
        ]
    },
    {
        version: '3.4.1',
        date: '2026-12-06',
        changes: [
            '「发送数据」页签加总开关。关掉后即使勾了世界书条目也不发送，勾选原样保留，重新打开即恢复'
        ]
    },
    {
        version: '3.4.0',
        date: '2026-12-06',
        changes: [
            '更新日志全面精简。每个版本只留「修了什么、加了什么」的要点，实现细节不再展开'
        ]
    },
    {
        version: '3.3.11',
        date: '2026-12-06',
        changes: [
            '回复里带 markdown 代码块时会误判——档案标签前面若还排着别的代码块，整段会被剥错，AI 明明写完了却报「截断」或「无法解析」'
        ]
    },
    {
        version: '3.3.10',
        date: '2026-12-06',
        changes: [
            'AI 写完了、结束标签也在，却被判「没检测到结束标签」导致整轮不收录',
            '结束标签兼容转义写法与全角符号；截断日志会写明收到多少字、结尾是什么，方便定位'
        ]
    },
    {
        version: '3.3.9',
        date: '2026-12-06',
        changes: [
            '作品内分组。原神的国度、海贼王的势力等 1874 个作品的内部分类，进作品后可按组查看角色',
            '服装分类分两级、角色形态说明、资料库新版检测',
            '同人图鉴 v4.6.0；修复选完分类后界面卡在角色列表'
        ]
    },
    {
        version: '3.3.8',
        date: '2026-12-06',
        changes: [
            '公告按钮改为标题上方独立一行，取消和主按钮挤在一起'
        ]
    },
    {
        version: '3.3.7',
        date: '2026-12-06',
        changes: [
            '开屏公告，同一版本只弹一次',
            '标题行常驻「公告」按钮，带未读小红点'
        ]
    },
    {
        version: '3.3.6',
        date: '2026-12-06',
        changes: [
            '「返回作品列表」按钮出不来，从分类下拉直接进作品的没有退路',
            '该按钮加粗加底色，取消是容易略过的小按钮'
        ]
    },
    {
        version: '3.3.5',
        date: '2026-12-06',
        changes: [
            '作品列表翻到第 2 页会变成角色条目',
            '作品 / 服装视图里选完分类不生效，下拉跳回「全部分类」',
            '选完分类弹一句回执，看得出到底筛了什么'
        ]
    },
    {
        version: '3.3.4',
        date: '2026-12-06',
        changes: [
            '作品 / 服装视图里选完分类，格子里一片空白',
            '点进还没有角色的作品后被困住，顶部没有返回按钮'
        ]
    },
    {
        version: '3.3.3',
        date: '2026-12-06',
        changes: [
            '「作品 / 服装」栏位和选中的分类一刷新就没了',
            '库头加路径导航，随时看得见自己在哪一层',
            '「返回作品列表」「全部分类」两个按钮'
        ]
    },
    {
        version: '3.3.2',
        date: '2026-12-06',
        changes: [
            '点「作品 / 服装」栏位后分类下拉失效',
            '「发送数据」的勾选行与工具条重做，更紧凑'
        ]
    },
    {
        version: '3.3.1',
        date: '2026-12-06',
        changes: [
            '同人库去掉「分类」小页签，只留作品 / 服装',
            '「发送数据」的列表改紧凑单行，去掉多余说明文字'
        ]
    },
    {
        version: '3.3.0',
        date: '2026-12-06',
        changes: [
            '同人资料库改为按清单从远程分片下载，带进度条',
            '「作品」「服装」两个栏位，都能搜索、翻页',
            '删除：内置压缩包与 JSZip，插件体积小三分之一；「发送数据」世界书支持多选'
        ]
    },
    {
        version: '3.2.4',
        date: '2026-12-05',
        changes: [
            '档案库内置预设换成「DNA档案记录版」，旧的内置预设自动清理，你自己导入的不动'
        ]
    },
    {
        version: '3.2.3',
        date: '2026-12-05',
        changes: [
            '预设用自定义标签包正文时，【世界书数据】被塞进了标签内部'
        ]
    },
    {
        version: '3.2.2',
        date: '2026-12-05',
        changes: [
            '【世界书数据】原先掉到组装结果最后，现在紧跟【剧情正文】',
            '「发送数据」的勾选按角色卡 / 存档分开存'
        ]
    },
    {
        version: '3.2.1',
        date: '2026-12-05',
        changes: [
            '测试路径没带上「发送数据」勾选的世界书条目'
        ]
    },
    {
        version: '3.2.0',
        date: '2026-12-05',
        changes: [
            '「发送数据」子页签。勾选世界书条目后，正文作为【世界书数据】跟着一起发给 AI'
        ]
    },
    {
        version: '3.1.3',
        date: '2026-12-05',
        changes: [
            '上一版的硬性要求压掉了预设收尾内容，现在只强制档案数据闭合',
            '解析不出来时也弹横幅，无需只翻日志'
        ]
    },
    {
        version: '3.1.2',
        date: '2026-12-05',
        changes: [
            '请求末尾强制要求以结束标签收尾，缺了本轮作废'
        ]
    },
    {
        version: '3.1.1',
        date: '2026-12-04',
        changes: [
            '截断时屏幕上方直接弹横幅，取消只写日志'
        ]
    },
    {
        version: '3.1.0',
        date: '2026-12-04',
        changes: [
            '截断判定改成硬标准——必须出现结束标签才录入',
            '上下文预设可设为默认；移除预设锁'
        ]
    },
    {
        version: '3.0.9',
        date: '2026-12-04',
        changes: [
            '截断时明确提示整份不收录，并列出涉及哪些角色'
        ]
    },
    {
        version: '3.0.8',
        date: '2026-12-04',
        changes: [
            'AI 正常返回却报「无法解析」，解析入口原来不接受 JSON 数组'
        ]
    },
    {
        version: '3.0.7',
        date: '2026-12-04',
        changes: [
            '全局角色独立栏位，可跨角色卡共用，也能复制到当前卡'
        ]
    },
    {
        version: '3.0.6',
        date: '2026-12-04',
        changes: [
            '切换角色卡后档案列表不刷新'
        ]
    },
    {
        version: '3.0.5',
        date: '2026-12-03',
        changes: [
            'Vertex 渠道无法建档'
        ]
    },
    {
        version: '3.0.4',
        date: '2026-12-03',
        changes: [
            '点过「档案生成」后回到正文，双击不再误弹气泡'
        ]
    },
    {
        version: '3.0.3',
        date: '2026-12-03',
        changes: [
            '各页签支持「酒馆后端代理」，解决跨域报 Failed to fetch'
        ]
    },
    {
        version: '3.0.2',
        date: '2026-12-03',
        changes: [
            '发布包按版本号归档，历史版本保留'
        ]
    },
    {
        version: '3.0.1',
        date: '2026-12-03',
        changes: [
            '从入口打开时面板只占半屏、而且关不掉',
            '智绘姬气泡里加「档案生成」入口'
        ]
    },
    {
        version: '3.0',
        date: '2026-12-02',
        changes: [
            '「版本与更新」——检查 GitHub 版本、发现新版亮红点、一键更新',
            '使用说明按钮上方显示作者「漠漠君」'
        ]
    },
    {
        version: '2.9.35',
        date: '2026-12-01',
        changes: [
            '档案库独立扩展形态；角色形态支持手动切换'
        ]
    }
];

function dnaLogIcon(change) {
    const t = String(change || '');
    if (/^(修复|fix)/i.test(t)) return 'fa-solid fa-wrench';
    if (/^(新增|添加|新加|支持|add)/i.test(t)) return 'fa-solid fa-plus';
    if (/^(优化|改进|improve)/i.test(t)) return 'fa-solid fa-bolt';
    if (/^(更新|update)/i.test(t)) return 'fa-solid fa-box';
    if (/^(移除|删除|取消|remove)/i.test(t)) return 'fa-solid fa-trash-can';
    if (/^(更名|重命名|rename)/i.test(t)) return 'fa-solid fa-pen';
    return 'fa-solid fa-angle-right';
}

function renderDnaChangelog() {
    const box = document.querySelector('[data-dna="logList"]');
    if (!box) return;
    box.innerHTML = DNA_CHANGELOG.map((entry, i) => {
        const isLatest = i === 0;
        const isCurrent = String(entry.version) === String(DNA_VERSION);
        const badge = isLatest
            ? '<span class="dna-log-badge">最新</span>'
            : (isCurrent ? '<span class="dna-log-badge dna-log-badge-cur">当前</span>' : '');
        const items = (entry.changes || []).map((c) => '<li><i class="' + dnaLogIcon(c) + '"></i><span>' + esc(c) + '</span></li>').join('');
        return '<div class="dna-log-entry' + (isLatest ? ' is-latest' : '') + '">' +
            '<div class="dna-log-ver"><span class="dna-log-vernum">v' + esc(entry.version) + '</span>' + badge +
            '<span class="dna-log-date">' + esc(entry.date || '') + '</span></div>' +
            (items ? '<ul class="dna-log-changes">' + items + '</ul>' : '') +
            '</div>';
    }).join('');
}

window.__ST_CHATU8_DNA_OPEN__ = openDnaStandalone;
window.__ST_CHATU8_DNA_VERSION__ = '4.1.3';
/* 版本检查：启动 8 秒后查一次，之后每 6 小时一次；有新版就亮红点 */
setTimeout(() => { try { checkDnaUpdate(false); } catch (e) { /* 忽略 */ } }, 8000);
setInterval(() => { try { checkDnaUpdate(false); } catch (e) { /* 忽略 */ } }, 6 * 60 * 60 * 1000);
/* 扩展菜单项由 index.js 创建，可能比我们晚，补渲染一次红点 */
setTimeout(() => { try { renderUpdateBadges(); } catch (e) { /* 忽略 */ } }, 3000);
ensureDnaFloorButtons();
