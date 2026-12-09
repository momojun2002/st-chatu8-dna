const fs = require('fs');
const CSS = `/* 条目区按世界书分组：组头是一整条可点区域，展开才渲染里面的条目 */
#st-chatu8-settings #dna-tab .dna-send-group{
    margin:0 0 6px;
    border:1px solid var(--st-chatu8-border-color, rgba(128,128,128,.28));
    border-radius:8px;
    overflow:hidden;
    background:var(--st-chatu8-bg-quaternary, transparent)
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
#st-chatu8-settings #dna-tab .dna-send-group-hd:hover{
    background:var(--st-chatu8-bg-tertiary, rgba(128,128,128,.12))
}
#st-chatu8-settings #dna-tab .dna-send-group-arrow{
    font-size:.62rem;
    opacity:.55;
    transition:transform .15s ease;
    flex:0 0 auto
}
#st-chatu8-settings #dna-tab .dna-send-group.is-open .dna-send-group-arrow{
    transform:rotate(90deg)
}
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
#st-chatu8-settings #dna-tab .dna-send-group-bd{
    padding:5px 7px 7px;
    border-top:1px solid var(--st-chatu8-border-color, rgba(128,128,128,.2))
}
`;
/* 插到 .dna-entries-empty 之前，紧挨着条目区样式 */
const ANCHOR = `#st-chatu8-settings #dna-tab .dna-entries-empty {`;
for (const f of ['dna.css', 'dna.js']) {
  let s = fs.readFileSync(f, 'utf8');
  if (!s.includes(ANCHOR)) throw new Error(f + ' 锚点没找到');
  if (s.includes('.dna-send-group{')) { console.log(f + ' 已有，跳过'); continue; }
  s = s.replace(ANCHOR, CSS + '\n' + ANCHOR);
  fs.writeFileSync(f, s);
  console.log('✓ ' + f);
}
