"use strict";
const pop=$('#popup');
function modal(title,body,wide=false){if(pop.open)pop.close();pop.classList.toggle('wide',wide);$('#dTitle').textContent=title;$('#inside').innerHTML=body;pop.showModal();pop.scrollTop=0;$('#close').focus()}

const selectedLabel=()=>t('View selection ('+pick.length+')','查看已选组合（'+pick.length+'）');
const fullLabel=()=>t('Full plan','完整方案');
const copyLabel=()=>t('Copy full plan','复制完整方案');
const ideaLabel=()=>t('Related ideas and sample ratings','相关脑洞与示例评分');
const themeLabel=()=>t('Course themes','可对照的课程主题');
const sampleNote=()=>t('The numbers and sample interest ratings come from Idea Bank V2. Each idea appears once, even if several projects share it.','编号与示例兴趣评分沿用 Idea Bank V2。多个项目涉及同一个脑洞时只列一次。');
function full(d) {
  const side = plus(d.extra.join(''));
  modal(plus(d.s)+' · '+fullLabel(),`<div class="modalText">
    <h2>${d.title}</h2><p>${d.q}</p>
    ${side?`<p class="notice">${t('Main study ','主研究 ')+plus(d.c)+t(' · Supporting work ',' · 辅助项目 ')+side+t('. Change the main study in the explorer.','。可在组合台更换主研究。')}</p>`:''}
    ${planBody(d)}${feasibility(d)}
    ${sub(t('Resources by project','各模块所需资源'),byProject(d,'dep'))}
    ${wordPlan(d)}${sub(themeLabel(),d.themes.join(' / '),'file')}
    <h3>${ideaLabel()}</h3><div class="tiny">${sampleNote()}</div>${tags(d.ideas)}
    <div class="actionbar">
      <button class="primary" data-action="copy">${icon('copy')}${copyLabel()}</button>
      <button class="outline" data-action="save" aria-pressed="${fav(d)}">${favBtn(d)}</button>
    </div></div>`);
}
function ideaBank() {
  modal(t('Idea bank · 33','脑洞清单 · 33'),`<p class="tiny">${sampleNote()}</p><div class="bankList"><ol>
    ${ideaNames.slice(1).map((name,i)=>`<li><span class="index">${String(i+1).padStart(2,'0')}</span>${name}<strong>${ratings[i+1]}/5</strong></li>`).join('')}
    </ol></div>`);
}
function detailed() {
  const cols=t(['Project','Question','Method','Pilot','Skills','Limits'],['研究项目','研究问题','怎么做','最小试做版本','经验与补充技能','结论边界']);
  const rows=keys.map(k=>{
    const p=projects[k], checked=pick.includes(k);
    return `<tr class="${checked?'active':''}">
      <td><label><input class="check" type="checkbox" data-in-table="${k}" ${checked?'checked':''}><b>${k} · ${p.title}</b></label>${levels(p.diff)}</td>
      <td>${p.ask}</td><td>${p.do}</td><td><b>${p.out}</b><br>${p.min}</td>
      <td>${p.strength}<br><b>${t('To learn','需补')}</b> · ${p.learn}</td><td>${p.limit}</td>
    </tr>`;
  }).join('');
  modal(t('Compare six projects','六个项目详细对照'),`<div class="infoRow">
    <p class="tiny">${t('Select projects here. Difficulty estimates assume a background in psychology, data analysis and philosophy.','可直接勾选项目。难度按心理学、数据分析和哲学背景及最小试做版本估计。')}</p>
    <button class="primary" data-action="showChosen" id="showChosen">${selectedLabel()}</button></div>
    <div class="scroll"><table><thead><tr>${cols.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`,true);
}
function saved() {
  const note=persist?t('Plans stay in this browser. Copy them before switching devices.','已保存在此浏览器，换设备前请复制方案。')
    :t('Storage is unavailable. Copy your plans before closing the page.','当前浏览器未提供本地存储，关闭前请先复制方案。');
  const items=saves.map((x,i)=>{
    const d=calc(x.pick,x.core);
    return `<div class="saveditem">
      <div class="saveHead"><h3>${d.title}</h3><span class="smallKey">${plus(x.pick)}</span></div>
      <p>${d.extra.length?t('Main study ','主研究 ')+plus(d.c)+' · ':''}${d.out}</p>
      <div class="savebuttons">
        <button class="text" data-load="${i}">${t('Open plan','回到组合台')}</button>
        <button class="text" data-copyidx="${i}">${t('Copy plan','复制方案')}</button>
        <button class="text" data-remove="${i}">${t('Remove','移除')}</button>
      </div></div>`;
  }).join('');
  modal(t('Saved plans · ','我的收藏 · ')+saves.length,`<div class="infoRow"><p class="tiny">${note}</p>
    ${items?`<button data-action="copySaved" class="outline">${icon('copy')}${t('Copy list','复制收藏清单')}</button>`:''}
    </div>`+(items||`<div class="empty">${icon('bookmark',34)}<h2>${t('No saved plans yet','还没有收藏的组合')}</h2>
    <p>${t('Choose “Save plan” under a research plan to find it here.','在方案下方点「收藏方案」，就能在这里找回它。')}</p>
    <button class="primary" data-action="close">${t('Keep exploring','继续探索')}</button></div>`));
}
function textPlan(d) {
  const line=(h,v)=>h+' · '+v;
  return ['Capstone · '+plus(d.s)+' | '+d.title,
    line(t('Main study','主研究'),plus(d.c)),[...d.s].map(k=>k+' '+projects[k].title).join(' / '),'',
    line(t('Research question','研究问题'),d.q),line(t('Deliverable','产出'),d.out),
    line(t('First pilot','第一轮'),d.pilot),line(t('Limits','边界'),d.limit),
    ...d.extra.map(k=>line(t('Supporting project ','补充 ')+k,supplemental[k])),'',
    line(t('Feasibility','可行性'),d.level+t('. ','。')+d.tag),
    ...d.a.flatMap(k=>[line(k+t(' · Background',' · 经验'),projects[k].strength),
      line(k+t(' · Skills to develop',' · 需补'),projects[k].learn),line(k+t(' · Resources',' · 资源'),projects[k].dep)]),
    '',budgetTitle(),...d.parts.map(([title,n,ex])=>line(title,wordCount(n)+' · '+ex)),
    line(themeLabel(),d.themes.join(' / ')),
    line(ideaLabel(),d.ideas.map(i=>'#'+i+' '+ideaNames[i]+' '+ratings[i]+'/5').join(t(', ','，')))
  ].join('\n');
}
function savedText() {
  return saves.map(x=>{
    const d=calc(x.pick,x.core);
    const main=d.extra.length?t(' (Main study ','（主研究 ')+plus(d.c)+t(')','）'):'';
    return plus(d.s)+main+' · '+d.title+'\n'+d.q+'\n'+d.out;
  }).join('\n\n');
}
async function copyText(s,btn) {
  try {
    await navigator.clipboard.writeText(s);
    if(!btn.isConnected || btn.disabled)return;
    const before=btn.innerHTML;
    btn.disabled=true;
    btn.innerHTML=icon('check')+(btn.classList.contains('minor')?'':t('Copied','已复制'));
    setTimeout(()=>{btn.innerHTML=before;btn.disabled=false},1600);
    if(!pop.open)toast(t('Plan copied to clipboard','方案已复制'));
  } catch {
    modal(t('Copy text','复制文字'),`<p>${t('Press ⌘C or Ctrl+C to copy the selected text.','请用 ⌘C 或 Ctrl+C 复制下方选中的文字。')}</p>
      <textarea readonly id="manual" aria-label="${t('Text to copy','待复制的文字')}"></textarea>`);
    $('#manual').value=s;
    $('#manual').focus();
    $('#manual').select();
  }
}
function scrollLive(){if(window.innerWidth<=850||$('#live').getBoundingClientRect().top<0)$('#live').scrollIntoView({block:'start'})}

function explain() {
  const rows=[
    [t('Start with a question','从一个问题出发'),t('The first visit shows A + C. Select a row to add or remove a project. Use the plus button for details. Each single project, pair and trio has its own research plan.','首次打开以 A + C 示范。点击项目行增减选择，点行末的加号查看细节。单项、两项和三项均配有单独编写的研究方案。')],
    [t('Combine four or more','如何组合四项以上'),t('Use the menu to choose three projects for your main study. The others extend the same case with a counterexample, a table or a follow-up design. All 63 combinations have a plan.','可用下拉菜单另选三项主研究。额外项目沿用相同案例，作为反例、附表或后续设计。共支持 63 种非空组合。')],
    [t('Read the difficulty ratings','如何判断难度'),t('Low assumes behavioural research, data analysis and philosophy skills. Medium adds modelling or transfer tests. High involves participant recruitment and ethics review. These estimates and plans are suggestions for discussion with a supervisor.','较易的项目主要靠行为研究、数据分析和哲学训练。适中的项目需补建模或迁移测试。较高的项目还依赖真人研究审批与招募。难度与研究设计均为选题建议，需与导师讨论。')],
    [t('Keep your plans','保留你的方案'),t('English is the default. Use the language switch at the top to change languages. The site remembers your language, selection and saved plans in this browser when storage is available. Copy a plan to take it to another device.','网站默认使用英文，可用 EN 和中文按钮切换。浏览器允许存储时会记住语言、当前选择和收藏。换设备前请先复制完整方案。')]
  ];
  modal(t('Using Capstone Lab','使用说明'),'<div class="modalText">'+rows.map(([h,p])=>`<h3>${h}</h3><p>${p}</p>`).join('')+'</div>');
}
function toggleSave() {
  const n=saves.findIndex(x=>x.pick===pick && x.core===core);
  if(n<0)saves.push({pick,core});else saves.splice(n,1);
  saveLocal();
  favoriteHeader();
  const d=calc();
  document.querySelectorAll('[data-action="save"]').forEach(b=>{
    b.innerHTML=favBtn(d);
    b.setAttribute('aria-pressed',fav(d));
  });
  if(!pop.open)toast(!persist?t('Storage unavailable. Copy a backup.','本地存储不可用，请复制方案备份。'):n<0?t('Plan saved','已添加到我的收藏'):t('Plan removed','已从收藏移除'));
}
function switchLanguage(next) {
  if(!['en','zh'].includes(next) || next===language)return;
  language=next;
  try { localStorage.setItem(languageKey,language); } catch {}
  $('#toast').classList.remove('show');
  setContent();
  renderProjects();
  render();
  updateJump();
}
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='chooseCore'){core=t.value;tab='plan';render();$('#chooseCore').focus();return}
 if(t.dataset.inTable){toggle(t.dataset.inTable);t.closest('tr').classList.toggle('active',t.checked);$('#showChosen').textContent=selectedLabel();return}
 if(t.classList.contains('check'))toggle(t.value)
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button'),r=e.target.closest('.row');
 if(!b&&r&&!e.target.closest('label')){toggle(r.dataset.key);return}
 if(!b)return;
 const v=b.dataset;
 if(v.lang){switchLanguage(v.lang);return}
 if(v.detail){let f=$('#fold'+v.detail);f.hidden=!f.hidden;if(f.hidden)expanded.delete(v.detail);else expanded.add(v.detail);b.innerHTML=icon(f.hidden?'add':'minus',17);b.setAttribute('aria-expanded',String(!f.hidden));return}
 if(v.tab){tab=v.tab;render();$('[data-tab="'+tab+'"]').focus({preventScroll:true});return}
 if(v.preset){tab='plan';choose(v.preset);scrollLive();return}
 if(v.load!==undefined){let x=saves[+v.load];pop.close();tab='plan';choose(x.pick,x.core);scrollLive();return}
 if(v.remove!==undefined){saves.splice(+v.remove,1);saveLocal();render();saved();return}
 if(v.copyidx!==undefined){const x=saves[+v.copyidx];copyText(textPlan(calc(x.pick,x.core)),b);return}
 switch(v.action){
 case 'save':toggleSave();break;
 case 'copy':copyText(textPlan(calc()),b);break;
 case 'copySaved':copyText(savedText(),b);break;
 case 'ideas':ideaBank();break;
 case 'saved':saved();break;
 case 'help':explain();break;
 case 'full':full(calc());break;
 case 'close':pop.close();break;
 case 'clear':choose('');break;
 case 'table':detailed();break;
 case 'showChosen':pop.close();tab='plan';render();scrollLive();break;
 case 'jump':scrollLive();break;
 }
});
function updateJump(){const box=$('#live').getBoundingClientRect();$('#jump').classList.toggle('visible',window.innerWidth<=850&&box.top>innerHeight-85&&!!pick)}
window.addEventListener('resize',updateJump);window.addEventListener('scroll',updateJump,{passive:true});
renderProjects();
render();
updateJump();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(updateJump).observe($('.workspace'));
