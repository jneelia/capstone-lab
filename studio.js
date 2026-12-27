"use strict";
const $ = selector => document.querySelector(selector);
const keys = Object.keys(catalog);
const languageKey = 'hku.capstone.lang.v1';
let language = 'en';
try {
  if (localStorage.getItem(languageKey) === 'zh') language = 'zh';
} catch {}
const t = (en, zh) => language === 'zh' ? zh : en;
let projects, ideaNames, difficulty, cases, supplemental;
function setContent() {
  const content = t(enData, zhData);
  ({ideaNames, difficulty, cases, supplemental} = content);
  projects = Object.fromEntries(keys.map(k => [k, {...catalog[k], ...content.projects[k]}]));
}
setContent();
const paths={
A:'<circle cx="9" cy="12" r="7"/><circle cx="15" cy="12" r="7"/>',
B:'<rect x="9" y="2" width="6" height="6" rx="2"/><rect x="2" y="16" width="6" height="6" rx="2"/><rect x="16" y="16" width="6" height="6" rx="2"/><path d="M12 8v4m-7 4v-4h14v4"/>',
C:'<circle cx="10" cy="8" r="4"/><path d="M2 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2M17 5a4 4 0 0 1 0 7m2 2a5 5 0 0 1 3 5v2"/>',
D:'<path d="M12 3v18M7 21h10M3 7l18-2M5 7l-3 7a4 4 0 0 0 6 0L5 7m14-1-3 7a4 4 0 0 0 6 0l-3-7"/>',
E:'<path d="m2 7 10-5 10 5-10 5zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
F:'<path d="M15 10V6a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v11l4-3h3"/><path d="M12 10h7a3 3 0 0 1 3 3v9l-4-3h-6a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3Z"/>',
bookmark:'<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-4-6 4Z"/>',
saved:'<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-4-6 4Z" fill="currentColor"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2.25C12.9 12 12 12.3 12 14m0 2.8v.2"/>',
table:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M3 15h18M10 3v18"/>',
add:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',
cube:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10v10m-9-15 9 5 9-5"/>',
pilot:'<path d="M9 3h6M10 3v6L3 19a1.5 1.5 0 0 0 1.5 2h15a1.5 1.5 0 0 0 1.5-2L14 9V3M7 14h10"/>',
scope:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/>',
file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 12h8M8 16h6"/>',
check:'<path d="m4 12 6 6L21 6"/>'
};
const icon=(k,size=18)=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[k]+'</svg>';
const plus=s=>[...s].join(' + ');
const levels=n=>'<span class="level"><span class="meter m'+n+'" aria-hidden="true">'+[1,2,3].map(x=>'<i class="'+(x<=n?'filled':'')+'"></i>').join('')+'</span>'+difficulty[n]+'</span>';
const storageKey="hku.capstone.combo.v1";
let memory={};try{memory=JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch{}
const valid=s=>typeof s==='string'&&/^(?=.+)A?B?C?D?E?F?$/.test(s);
const validCore=(c,s)=>valid(c)&&c.length===Math.min(3,s.length)&&[...c].every(x=>s.includes(x));
let pick=(memory.pick===''||valid(memory.pick))?memory.pick:'AC',core=validCore(memory.core,pick)?memory.core:pick.slice(0,3);
let saves=Array.isArray(memory.saves)?memory.saves.filter(x=>x&&valid(x.pick)&&validCore(x.core,x.pick)):[];
let tab='plan',toastTimer,persist=true;
function saveLocal(){try{localStorage.setItem(storageKey,JSON.stringify({pick,core,saves}))}catch{persist=false}}
function toast(s){let t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2700)}

function calc(s=pick, c=core) {
  const a = [...c];
  const extra = [...s].filter(i => !c.includes(i));
  const [title,q,out,pilot,limit] = cases[c];
  const human = c.includes('F') && c !== 'BEF';
  const simulation = c.includes('B');
  const level = human ? t('Plan for review and recruitment','需先确认伦理与招募')
    : s.length > 3 ? t('Focus on one main study','需压缩到一个主研究')
    : a.length === 3 ? t('Moderate with one task','适中，限定一个任务')
    : simulation || c.includes('E') ? t('Moderate with a small pilot','适中，先做小样')
    : t('Ready to pilot','现有基础可起步');
  const tag = human
    ? t('Check ethics requirements and allow time for recruitment before collecting data. Test the procedure with synthetic data first. Only a human study can support claims about real users.','真人实验版通常需在采集资料前获得伦理批准，并预留招募时间。先用合成数据试跑流程，无法据此推论真实用户。')
    : c === 'BEF'
    ? t('This study simulates two agents adapting to rules. Generalising to people would require a separate study with appropriate ethics review.','本方案只做合成双代理模拟，研究规则适应。若要推及真实用户，需要另行设计经伦理确认的研究。')
    : /[ADE]/.test(c)
    ? t('Start with fictional cases and manual model tests. Check API costs before scaling up. Record model versions, inputs, dates and repetitions.','使用虚构情境和模型输出。先手动测试，批量运行再考虑 API 和费用。保留模型版本、输入、时间和重复次数。')
    : t('Start with fictional users, explicit rules or synthetic data. Discuss ethics requirements with a supervisor before using personal data or involving people.','先用虚构用户、透明规则或合成数据验证。若加入个人资料或真实参与者，先与导师确认伦理要求。');
  const theory = human ? 5800 : simulation ? 7100 : c.includes('E') ? 6000 : ['C','AC'].includes(c) ? 7500 : 6800;
  const bridge = 1500 + (s.length>2 ? 300 : 0) + extra.length * 200;
  const report = human ? t('Empirical study','实证研究报告') : simulation ? t('Simulation and cases','模拟与案例报告')
    : c.includes('C') ? t('Prototype and cases','原型与案例报告') : t('Evaluation report','评估研究报告');
  const parts = [
    [t('Research essay','学术论文'),theory,t('Define the key concepts, defend your criteria and address the strongest counterexample.','界定关键概念，论证判断标准，回应一个最强反例。')],
    [report,17000-theory-bridge,t('Explain your design, controls, findings and methodological limits.','说明研究设计、对照与结果，讨论方法限制。')],
    [t('Integrating statement','整合说明'),bridge,t('Explain how the two pieces answer the question together and where the conclusions stop.','交代两篇如何共同回答问题，说明结论边界。')]
  ];
  const ideas = [...new Set([...s].flatMap(i => projects[i].ideas))].sort((x,y) => x-y);
  const themes = [...new Set(a.map(x => projects[x].theme))];
  return {s,c,a,extra,title,q,out,pilot,limit,level,tag,parts,ideas,themes};
}

function label(button, text) {
  button.setAttribute('aria-label',text);
  button.title=text;
}

function renderProjects() {
  document.documentElement.lang = t('en','zh-Hans');
  document.title = t('Capstone Lab · Project explorer','Capstone 选题实验室');
  $('#languages').setAttribute('aria-label',t('Language','语言'));
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed',b.dataset.lang===language));
  $('#heading').textContent = t('Project explorer','研究项目组合台');
  $('#intro').innerHTML = t('Combine research projects to plan a <b>17,000</b>-word capstone.','勾选感兴趣的项目，看看它们能怎样组成一份 <b>17,000</b> 词的 Capstone。');
  $('#projectCol').textContent = t('Projects','研究项目');
  $('#outputCol').textContent = t('Deliverable','主要产出');
  $('#levelCol').textContent = t('Difficulty','上手难度');
  $('#clear').textContent = t('Clear','清空');
  $('#presetsTitle').textContent = t('Try a combination','试试这些组合');
  $('#live').setAttribute('aria-label',t('Research plan','组合方案'));
  $('#help').innerHTML = icon('help',21);
  label($('#help'),t('How to use Capstone Lab','使用说明'));
  $('#close').innerHTML = icon('close',22);
  label($('#close'),t('Close dialog','关闭窗口'));
  $('#tableBtn').innerHTML = icon('table')+t('Compare','详细对照表');
  $('#bank').innerHTML = icon('file',16)+t('Browse all 33 ideas','查看全部 33 个脑洞');
  const fields = [
    ['ask',t('Research question','研究问题')],['do',t('Method','怎么做')],
    ['min',t('Smallest pilot','最小试做版本')],['strength',t('Skills to build on','可以复用的经验')],
    ['learn',t('Skills to develop','需要补的技能')],['dep',t('Resources','所需资源')],['limit',t('Limits','结论边界')]
  ];
  $('#projects').innerHTML=keys.map(k=>{
    const p=projects[k], open=expanded.has(k);
    return `<div id="entry${k}" class="entry">
      <div class="grid row" data-key="${k}">
        <label class="rowtitle">
          <input class="check" type="checkbox" id="cb${k}" value="${k}" aria-label="${k} ${p.title}">
          <span class="block ${p.hue}">${icon(k,25)}</span>
          <span><span class="itemName">${k} · ${p.title}</span>
            <span class="en">${p.theme}</span>
            <span class="mobileDesc">${p.out} · ${difficulty[p.diff]}</span>
          </span>
        </label>
        <div class="deliver">${p.out}</div>${levels(p.diff)}
        <button class="details" aria-controls="fold${k}" aria-label="${t('Details for project ','项目详情 ')+k}"
          title="${t('Show or hide details','展开或收起详情')}" aria-expanded="${open}" data-detail="${k}">${icon(open?'minus':'add',17)}</button>
      </div>
      <div class="fold" id="fold${k}" ${open?'':'hidden'}>
        ${fields.map(([f,h])=>`<h4>${h}</h4><p>${p[f]}</p>`).join('')}
        <h4>${t('Related ideas and sample ratings','相关脑洞与示例评分')}</h4>${tags(p.ideas)}
      </div>
    </div>`;
  }).join('');
  $('#presets').innerHTML = [['ABC',t('Identity and responsibility','身份与责任')],['AE',t('Cognitive tests','认知能力评估')],['CDF',t('Delegation and teamwork','人机授权与协作')]]
    .map(([s,n])=>`<button class="preset" data-preset="${s}"><b>${plus(s)}</b>${n}</button>`).join('');
}
const expanded = new Set();
function tags(ids){return '<div class="ideaTags">'+ids.map(i=>'<span>'+i+' · '+ideaNames[i]+' · '+ratings[i]+'/5</span>').join('')+'</div>'}
function heading(t,kind){return '<h3>'+icon(kind)+' '+t+'</h3>'}
function sub(t,desc,kind='scope'){return '<div class="sub">'+heading(t,kind)+'<p>'+desc+'</p></div>'}

function planBody(d) {
  const extra = d.extra.length ? `<div class="sub">${heading(t('How the other projects fit','其余项目怎么加入'),'add')}
    <ul>${d.extra.map(i=>`<li><b>${i}</b> · ${supplemental[i]}</li>`).join('')}</ul></div>` : '';
  return sub(t('Deliverable','可交付成果'),d.out,'cube') + sub(t('First pilot','第一轮怎么做'),d.pilot,'pilot') + sub(t('Scope and limits','范围与限制'),d.limit) + extra;
}
const byProject = (d,f) => d.a.map(i=>`<b>${i}</b> · ${projects[i][f]}`).join('<br>');
function feasibility(d) {
  const side=plus(d.extra.join(''));
  return sub(t('Feasibility · ','落地判断 · ')+d.level,d.tag)
    + sub(t('Skills to build on','可以复用的经验'),byProject(d,'strength'),'check')
    + sub(t('Skills to develop','需要补的部分'),byProject(d,'learn'),'pilot')
    + (side ? `<div class="notice">${t('Keep '+side+' as supporting analyses of the same case so the work fits the word budget.','同时做 '+d.s.length+' 个完整研究很容易超出篇幅。建议把 '+side+' 限定为同一案例的补充分析。')}</div>` : '');
}
const palette=['#246955','#64b59a','#cddf7a'];
const wordCount=n=>n.toLocaleString('en-US')+t(' words',' 词');
const budgetTitle=()=>t('Portfolio budget · 17,000 words','Portfolio 建议分配 · 17,000 词');
function wordPlan(d) {
  return `<div class="sub">${heading(budgetTitle(),'file')}
    <div class="words" aria-hidden="true">${d.parts.map(([,n],i)=>`<span style="background:${palette[i]};flex:${n}"></span>`).join('')}</div>
    ${d.parts.map(([title,n,ex],i)=>`<div class="wordrow"><i class="swatch" style="background:${palette[i]}"></i><span>${title}</span><b class="numbers">${wordCount(n)}</b></div><div class="tiny">${ex}</div>`).join('')}
    <p class="notice">${t('Adjust these numbers as needed. Submit code, data or a prototype alongside the written account of the methods and evidence. Use the integrating statement to connect the two pieces.','这是可调整的写作预算。原型、代码和数据可作为配套成果，正文仍要报告方法与证据。整合说明中交代两篇的联系。')}</p></div>`;
}
function draw(s){
 const cv=$('#art');if(!cv)return;const ctx=cv.getContext('2d');if(!ctx)return;
 ctx.scale(3,3);ctx.translate(144,50);const seed=[...s].reduce((n,k)=>n+k.charCodeAt(0)-64,0);ctx.rotate(-.5);
 for(let i=0;i<34;i++){const f=i/33;ctx.beginPath();ctx.ellipse(0,0,80-12*f,22+15*f,f*2.21+seed*.04,0,2*Math.PI);ctx.lineWidth=.75;ctx.strokeStyle='rgba(191,241,163,'+(.22+f*.45)+')';ctx.stroke()}
 for(let i=0;i<s.length;i++){let a=i*5/s.length-2.6;ctx.beginPath();ctx.arc(57*Math.cos(a),45*Math.sin(a),3.6,0,Math.PI*2);ctx.fillStyle='#dbfca1';ctx.fill()}
}

function favoriteHeader() {
  const name = t('Saved','我的收藏');
  $('#favorites').innerHTML = icon('bookmark',19)+`<span class="label">${name}</span><em>${saves.length}</em>`;
  label($('#favorites'),name+' · '+saves.length);
}
function fav(d) { return saves.some(x=>x.pick===d.s && x.core===d.c); }
function favBtn(d) {
  return fav(d) ? icon('saved')+t('Saved','已收藏') : icon('bookmark')+t('Save plan','收藏方案');
}
function coreChoices(s) { return Object.keys(cases).filter(k=>k.length===3 && [...k].every(x=>s.includes(x))); }
function render() {
  keys.forEach(k=>{
    $('#entry'+k).classList.toggle('on',pick.includes(k));
    $('#cb'+k).checked=pick.includes(k);
  });
  $('#counter').textContent=t(pick.length+' / 6 selected','已选 '+pick.length+' / 6');
  document.querySelectorAll('.preset').forEach(el=>el.setAttribute('aria-pressed',el.dataset.preset===pick));
  favoriteHeader();
  saveLocal();
  $('#jump').textContent=pick?t('View '+plus(pick),'查看 '+plus(pick)+' 方案'):t('Choose a project','请选择项目');
  if(!pick) {
    $('#live').innerHTML=`<div class="empty">${icon('cube',40)}<h2>${t('Pick a project to start','先选一个感兴趣的项目')}</h2>
      <p>${t('Select one to see a pilot, then add another to see how the question changes.','单选查看试做方案，再加一项看看研究问题会怎样变化。')}</p>
      <button class="primary" data-preset="AC">${t('Try A + C','试试 A + C')}</button></div>`;
    $('#liveMessage').textContent=t('Selection cleared','已清空');
    return;
  }
  const d=calc(), side=plus(d.extra.join(''));
  const coreBox=side?`<div class="core"><label>${t('Main study · choose three','主研究（任选三项）')}
    <span class="picker"><select id="chooseCore">${coreChoices(pick).map(k=>`<option value="${k}" ${k===core?'selected':''}>${plus(k)}</option>`).join('')}</select></span></label>
    <p class="tiny">${t('See Design for supporting work on '+side+'.','其余 '+side+' 作为补充分析，见「研究设计」。')}</p></div>`:'';
  const tabs=[['plan',t('Design','研究设计')],['fit',t('Feasibility','可行性')],['words',t('Word budget','字数分配')]];
  $('#live').innerHTML=`<div class="hero">
    <canvas id="art" width="690" height="420" aria-hidden="true"></canvas>
    <div class="tagline"><span>${pick.length===1?t('Single project','单项方案'):t('Your combination','当前组合')}</span>${[...pick].map(i=>`<b>${i}</b>`).join('<i>+</i>')}</div>
    <h2>${d.title}</h2><p>${d.q}</p>
    </div>${coreBox}
    <div class="tabs">${tabs.map(([id,name])=>`<button data-tab="${id}" aria-pressed="${tab===id}" class="${tab===id?'active':''}">${name}</button>`).join('')}</div>
    <div class="content">${tab==='plan'?planBody(d):tab==='fit'?feasibility(d):wordPlan(d)}</div>
    <div class="actionbar">
      <button class="primary" data-action="full">${icon('file')}${t('Full plan','完整方案')}</button>
      <button class="outline" data-action="save" aria-pressed="${fav(d)}">${favBtn(d)}</button>
      <button class="minor" aria-label="${t('Copy full plan','复制完整方案')}" title="${t('Copy full plan','复制完整方案')}" data-action="copy">${icon('copy')}</button>
    </div>`;
  draw(pick);
  $('#liveMessage').textContent=plus(pick)+' · '+d.title;
}
function choose(s,c){pick=s;core=validCore(c,pick)?c:pick.slice(0,3);render()}
function toggle(k){const s=keys.filter(x=>pick.includes(x)!==(k===x)).join('');const remain=[...core].filter(x=>s.includes(x));for(let x of s)if(!remain.includes(x)&&remain.length<3)remain.push(x);choose(s,remain.sort().join(''))}
