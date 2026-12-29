/* Offline, with no trackers, remote APIs or server-side state. */
(() => {
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const prefix='ai-awareness-club:v1:';
function read(key,fallback){try{return JSON.parse(localStorage.getItem(prefix+key))??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem(prefix+key,JSON.stringify(value));return true}catch{return false}}
let en=read('lang',/^zh/i.test(navigator.language)?'zh':'en')==='en';
const L=(zh,english)=>en?english:zh;
const strings=JSON.parse($('#translations').textContent);
const tr=key=>en?strings[key]||key:key;
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
const labels=[],attributes=[];
while(walker.nextNode()){
 const el=walker.currentNode;
 if(el.parentNode.closest('script,style'))continue;
 const original=el.textContent;
 if(strings[original.trim()])labels.push([el,original]);
}
for(const attr of ['placeholder','title','aria-label','alt']){
 for(const el of all('['+attr+']')){
  const original=el.getAttribute(attr);if(strings[original])attributes.push([el,attr,original]);
 }
}
const root=document.documentElement;
const menu=$('.menu-button'),mobile=$('#mobile-nav');
root.dataset.theme=read('theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
$('.theme-toggle').onclick=()=>{
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
 write('theme',root.dataset.theme);
};
function setMenu(open){
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?L('关闭菜单','Close menu'):L('打开菜单','Open menu'));
 mobile.hidden=!open;
}
menu.onclick=()=>setMenu(mobile.hidden);
for(const a of all('#mobile-nav a'))a.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',e=>{if(!mobile.hidden&&e.key==='Escape'){setMenu(false);menu.focus()}});
function readProgress(key){
 try{
  const value=JSON.parse(localStorage.getItem(prefix+key)??'{}');
  if(value&&typeof value==='object'&&!Array.isArray(value)&&
   Object.entries(value).every(([step,done])=>/^\d+$/.test(step)&&typeof done==='boolean'))return value;
 }catch{}
 return null;
}
const paths=all('.path-choice');
let active=paths.find(b=>b.dataset.path===read('path','starter'))||paths[0];
function showPath(){
 if(!active)return;
 const data=active.dataset,index=paths.indexOf(active);
 paths.forEach(b=>b.setAttribute('aria-pressed',b===active));
 const progress=readProgress('progress:'+data.slug)||{};
 const pending=Array.from({length:+data.count},(_,i)=>i+1).filter(i=>!progress[i]);
 const done=data.count-pending.length;
 const dest=new URL((root.dataset.siteRoot||'./')+'guides/'+data.slug+'/index.html',document.baseURI);
 const title=$('#path-title'),label=tr(data.title);
 const split=en?-1:label.indexOf('：');
 if(split<0)title.textContent=label;
 else{
  const task=document.createElement('span');
  task.textContent=label.slice(split+1);
  title.replaceChildren(label.slice(0,split+1),task);
 }
 {
  const tag=document.createElement('small');
  tag.lang='zh-CN';
  tag.textContent=['AI 入门','AI 转型','个人品牌','团队管理'][index];
  title.prepend(tag);
 }
 $('#path-description').textContent=tr(data.step);
 $('#resume').textContent=L('第一步','First step')+'　/　'+done+' '+L('项已完成，共 '+data.count+' 项','of '+data.count+' done');
 $('#reading').textContent=data.time+' MIN';
 $('#volume').textContent='0'+(index+1);
 $('.workbook').dataset.choice=data.path;
 $('.rosette').style.transform='rotate('+index*27+'deg)';
 all('.rosette ellipse').forEach((el,i)=>{el.setAttribute('rx',[47,25,72,39][index]);el.setAttribute('ry',index===3?85+38*Math.cos(i*.84):123)});
 $('#path-link').href=dest.href+(done&&pending.length?'#step-'+pending[0]:'');
 $('#path-link').textContent=done&&pending.length?L('继续学习 ↗','Continue ↗'):L('打开指南 ↗','Read guide ↗');
 $('#shareGuide').onclick=()=>copyPublic(location.protocol==='file:'?new URL('guides/'+data.slug+'/',document.querySelector('link[rel=canonical]').href).href+'?via=guide':dest.href+'?via=guide');
}
paths.forEach(b=>b.onclick=()=>{active=b;write('path',active.dataset.path);showPath()});
const search=$('#guide-search'),category=$('#category-filter');
function filter(){
 if(!search)return;
 const query=search.value.trim().toLowerCase();
 let total=0;
 for(const card of all('[data-filter-item]')){
  const match=(!query||(card.textContent+' '+card.dataset.keywords).toLowerCase().includes(query))&&
   (category.value==='all'||category.value===card.dataset.category);
  card.hidden=!match;if(match)total++;
 }
 $('#result-count').textContent=L('共 '+total+' 条指南',total+(total===1?' guide':' guides'));
 $('#no-results').hidden=total!==0;
}
if(search){
 search.oninput=filter;category.onchange=filter;
 $('#clear-guides').onclick=()=>{
  search.value='';category.value='all';filter();search.focus();
 };
}
const boxes=all('input[data-step][data-guide]');
const key=boxes.length?'progress:'+boxes[0].dataset.guide:'';
const saved=key?readProgress(key):{};
let persisted=saved!==null;
function progress(save=false){
 if(!boxes.length)return;
 const result={};
 for(const box of boxes){
  result[box.dataset.step]=box.checked;
  box.closest('article').classList.toggle('is-complete',box.checked);
 }
 if(save&&saved!==null)persisted=write(key,{...saved,...result});
 const done=boxes.filter(b=>b.checked).length;
 $('#progress-status').textContent=done+' / '+boxes.length+L(' 已完成',' complete')+(persisted?'':L(' · 本页进度未保存，请导出备份',' · Unsaved. Export your progress before leaving.'));
 $('#progress-bar').style.width=done/boxes.length*100+'%';
}
if(boxes.length){
 boxes.forEach(box=>{box.checked=!!saved?.[box.dataset.step];box.onchange=()=>progress(true)});
 $('#reset-progress').onclick=()=>{
  if(!confirm(L('确定清空本页的学习进度吗？','Clear progress on this page?')))return;
  boxes.forEach(b=>b.checked=false);progress(true);
 };
 $('#export-progress').onclick=()=>{
  const text=[$('h1').textContent,L('AI醒觉社 · 个人学习记录','AI Awareness Club · Personal progress'),new Date().toISOString().slice(0,10),'',
   ...boxes.map(b=>(b.checked?'[x] ':'[ ] ')+b.closest('article').querySelector('h3').textContent),'',L('仅供个人记录，不代表认证。','Personal record only. No certification.')].join('\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.download='AI-Awareness-Club-'+boxes[0].dataset.guide+'-progress.txt';
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 };
}
const title=document.title,desc=$('meta[name=description]').content;
function localize(){
 $('#notice').textContent='';
 root.lang=L('zh-CN','en');
 $('#language').textContent=L('EN','中文');
 $('#language').lang=L('en','zh-CN');
 $('#language').setAttribute('aria-label',L('EN · Switch to English','切换到中文'));
 document.title=tr(title);
 for(const node of all('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]'))node.content=tr(desc);
 for(const node of all('meta[property="og:title"],meta[name="twitter:title"]'))node.content=document.title;
 $('meta[property="og:locale"]').content=L('zh_CN','en_US');
 for(const [node,original] of labels)node.textContent=original.replace(original.trim(),tr(original.trim()));
 for(const [node,attr,value] of attributes)node.setAttribute(attr,tr(value));
 setMenu(false);showPath();filter();progress();
}
$('#language').onclick=()=>{en=!en;write('lang',L('zh','en'));localize()};
localize();
window.addEventListener('pageshow',showPath);


let noticeTimer;
async function copyPublic(text,isId=false){
 const n=document.getElementById('notice');
 clearTimeout(noticeTimer);n.textContent='';
 try{
  await navigator.clipboard.writeText(text);
  n.textContent=isId?L('微信号已复制','WeChat ID copied'):L('链接已复制','Link copied');
  noticeTimer=setTimeout(()=>n.textContent='',2400);
 }catch{
  const field=document.getElementById('toCopy');
  document.getElementById('manualTitle').textContent=isId?L('请手动复制微信号','Copy this WeChat ID manually'):L('请手动复制链接','Copy this link manually');
  document.getElementById('dismiss').textContent=L('关闭','Close');
  field.value=text;document.getElementById('manual').showModal();field.focus();field.select();
 }
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-share],[data-copy-wechat]');
 if(!btn)return;
 if(btn.dataset.copyWechat)copyPublic('AIPMAndy',true);
 else{
  const url=new URL(location.protocol==='file:'?document.querySelector('link[rel=canonical]')?.href||location.href:location.href);
  url.search='';url.hash=btn.dataset.share||'';
  copyPublic(url.href);
 }
});
})();

/* A result may link only to this project's public route and presets.
   No tracker, storage, form submission or access to the user's clipboard. */
(() => {
  'use strict';
  const project = 'AI-Awareness-Club';
  const find = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const L = (zh, en) => document.documentElement.lang.startsWith('zh') ? zh : en;
  const query = new URLSearchParams(location.search);
  const origin = query.get('via');
  let shared = false;
  let activated = false;
  function record(stage) {
    const source = shared ? 'shared' : document.referrer && !document.referrer.startsWith(location.origin + '/') ? 'external' : 'direct';
    window.dispatchEvent(new CustomEvent('freekit:stage', {detail:{project, source, stage}}));
  }
  function activate() {
    if (activated) return;
    activated = true;
    record('activated');
  }
  function node(tag, cls, label) {
    const el = document.createElement(tag);
    el.className = cls;
    if (label) el.textContent = label;
    return el;
  }
  function action(label, run, cls = 'kit-action') {
    const btn = node('button', cls, label);
    btn.type = 'button';
    btn.addEventListener('click', run);
    return btn;
  }
  function link(via, hash = '', run = '') {
    const url = new URL(find('link[rel=canonical]').href);
    url.search = '';
    url.hash = hash;
    url.searchParams.set('via', via);
    if (run) url.searchParams.set('run', run);
    return url.href;
  }
  function landing(parent, valid, message) {
    if (!origin) return;
    shared = valid;
    const tip = node('p', 'kit-landing', valid ? message :
      L('这条分享链接不完整。可以从本页重新开始。','This link is incomplete. Start again on this page.'));
    parent.prepend(tip);
    const translate = () => {
      tip.textContent = valid ? received() :
        L('这条分享链接不完整。可以从本页重新开始。','This link is incomplete. Start again on this page.');
    };
    languageChanges.push(translate);
  }
  const languageChanges = [];
  const service = {
  "name": [
    "求职陪跑",
    "Career coaching"
  ],
  "scope": [
    "围绕真实岗位，梳理项目证据和面试表达。练习指南始终免费。",
    "Discuss project evidence and interview stories for a specific role. Guides stay free."
  ],
  "context": [
    "例如，应届生缺少作品表达经验",
    "Example: graduate preparing a portfolio"
  ],
  "outcome": [
    "例如，一份项目讲解提纲",
    "Example: a project presentation outline"
  ]
};
  const offer = () => L(...service.name);
  function modal(title) {
    const dialog = node('dialog', 'kit-dialog');
    dialog.setAttribute('aria-labelledby','kit-dialog-heading');
    const header = node('div','kit-header');
    const heading = node('h2','',title);
    heading.id = 'kit-dialog-heading';
    const close = action(L('关闭','Close'), () => dialog.close(), 'kit-dismiss');
    header.append(heading, close);
    const note = node('p','kit-note');
    note.setAttribute('role','status');
    const area = node('textarea','kit-preview');
    area.readOnly = true;
    area.rows = 4;
    area.setAttribute('aria-label', L('待复制的内容','Text to copy'));
    area.addEventListener('focus', () => area.select());
    dialog.append(header);
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
    document.body.append(dialog);
    async function copy(value, stage, fallback = area) {
      note.textContent = '';
      try {
        await navigator.clipboard.writeText(value);
        note.textContent = stage === 'id_copied' ? L('微信号已复制。','WeChat ID copied.')
          : stage === 'brief_copied' ? L('简报已复制。请自行粘贴发送，本站没有代发。','Brief copied. Paste and send it yourself. Nothing was sent here.')
          : L('已复制。可以粘贴给朋友。','Copied. Paste it in a message to a friend.');
        record(stage);
      } catch {
        fallback.focus();
        fallback.select();
        note.textContent = L('无法自动复制，请长按选中文字或用快捷键复制。','Copy blocked. Long-press the selection or use your copy shortcut.');
      }
    }
    return {dialog, note, area, copy};
  }
  function share(data) {
    const {dialog, note, area, copy} = modal(data.title);
    area.value = data.text + '\n' + data.url;
    area.rows = data.text.length>160 ? 8 : 4;
    const buttons = node('div','kit-actions');
    buttons.append(action(L('复制全文','Copy text and link'),()=>copy(area.value,'share_copied')));
    const linkLabel = node('label','kit-label',L('公开链接','Public link'));
    const linkField = node('input','kit-url');
    linkLabel.append(linkField);
    linkField.readOnly = true;
    linkField.value = data.url;
    linkField.setAttribute('aria-label',L('公开链接','Public link'));
    linkField.addEventListener('focus',()=>linkField.select());
    buttons.append(action(L('只复制链接','Copy link only'),()=>copy(data.url,'link_copied',linkField)));
    if (typeof navigator.share === 'function') {
      buttons.append(action(L('系统分享','Share…'), async()=>{
        try {
          await navigator.share({title:data.title, text:data.text, url:data.url});
          record('share_sheet_returned');
          note.textContent = L('已返回。接收状态请在所选应用查看。','Back here. Check delivery in the app you chose.');
        } catch (err) {
          note.textContent = err.name === 'AbortError' ? L('已取消。','Cancelled.') :
            L('系统分享不可用，可以复制链接。','Sharing unavailable. Copy the link instead.');
        }
      }));
    }
    dialog.append(node('p','kit-policy',data.guard), area, linkLabel, buttons, note);
    dialog.showModal();
    record('share_preview');
  }
  function consult() {
    const {dialog, note, area, copy} = modal(offer());
    const idLine = node('div','kit-actions');
    const id = node('input','kit-id');
    id.value = 'AIPMAndy';
    id.readOnly = true;
    id.setAttribute('aria-label',L('Andy 的微信号','Andy’s WeChat ID'));
    const idCopy = action(L('复制微信号','Copy WeChat ID'),()=>copy(id.value,'id_copied',id));
    idLine.append(id,idCopy);
    const field = (text, prompt, max) => {
      const input = node('input','kit-field');
      input.type = 'text';
      input.maxLength = max;
      input.autocomplete = 'off';
      input.placeholder = prompt;
      input.required = true;
      input.setAttribute('aria-describedby','kit-field-error');
      const label = node('label','kit-label',text);
      label.append(input);
      dialog.append(label);
      return input;
    };
    const official = node('a','kit-official',L('在官网了解服务 ↗','Services on Andy’s site ↗'));
    official.href = 'https://metaver.vip/services';
    official.target = '_blank';
    official.rel = 'noopener noreferrer';
    dialog.append(node('p','kit-policy',L(...service.scope)),official,
      node('p','kit-privacy',L('服务范围、价格和交付时间需另行确认。先复制微信号，再准备简报。','Scope, price and timing require confirmation. Copy the WeChat ID first, then prepare your brief.')),idLine,
      node('p','kit-privacy',L('仅在本页整理。请勿填写姓名、账号、健康或财务数据。','Draft stays on this page. Omit personal details, account, health and financial data.')));
    const context = field(L('谁遇到了什么问题？','Who needs help and with what?'),L(...service.context),100);
    const outcome = field(L('希望交付什么？','What should be delivered?'),L(...service.outcome),120);
    const error = node('p','kit-error');
    error.id = 'kit-field-error';
    error.setAttribute('role','alert');
    area.hidden = true;
    const prepare = action(L('预览咨询简报','Preview brief'),()=>{
      const invalid = [context,outcome].find(input=>Array.from(input.value.trim()).length<3);
      if (invalid) {
        error.textContent = L('请具体描述这一项，至少 3 个字符。','Describe this item in at least 3 characters.');
        invalid.setAttribute('aria-invalid','true');
        invalid.focus();
        return;
      }
      area.value = [project+' · '+offer(), L('场景','Context')+' — '+context.value.trim(),
        L('交付目标','Deliverable')+' — '+outcome.value.trim(),
        L('请确认是否适合、费用和交付时间。','Please confirm fit, fees and delivery time.'),
        shared ? L('来自公开分享','Via shared example') : L('来自开源站','Via project site')].join('\n');
      area.hidden = send.hidden = false;
      area.focus();
      record('brief_preview');
    });
    const send = action(L('复制简报，自行发送','Copy brief to send yourself'),()=>copy(area.value,'brief_copied'));
    send.hidden = true;
    for (const input of [context,outcome]) input.addEventListener('input',()=>{
      input.removeAttribute('aria-invalid');
      area.hidden = send.hidden = true;
      error.textContent = note.textContent = area.value = '';
    });
    dialog.append(error, prepare, area, send, note);
    dialog.showModal();
    record('consult_opened');
  }
  function result(parent, cls, content, shareLabel, getData, id = 'kit-result') {
    const box = node('div','kit-result '+cls);
    box.id = id;
    const actions = node('div','kit-actions');
    const sharing = action(shareLabel(),()=>share(getData()),'kit-share');
    const inquiry = action('',consult,'kit-consult');
    const translate = () => {
      sharing.textContent = shareLabel();
      inquiry.textContent = L('咨询 · ','Ask about ')+offer();
    };
    translate();
    languageChanges.push(translate);
    actions.append(sharing,inquiry);
    box.append(content, actions);
    parent.append(box);
    return box;
  }
  /* Project-specific task and public result */
  const steps = all('input[data-step][data-guide]');
  if (!steps.length) return;
  const received = () => L('这是一份公开指南。完成一项就勾一项，进度仅在本机。','A shared guide. Check off your own steps. Progress stays on this device.');
  landing(find('.guide-hero'),origin==='guide',received());
  const target = node('div','kit-next');
  const heading = box => box.closest('article').querySelector('h3').textContent.trim();
  const update = () => {
    const next = steps.find(el=>!el.checked);
    const nextLabel = next ? L('下一步 · ','Next · ')+heading(next) :
      L('已勾完本篇，导出个人进度 ↓','All checked. Export personal progress ↓');
    target.replaceChildren(action(nextLabel,()=>{
      const dest = next ? next.closest('article') : find('#export-progress');
      if (next) dest.tabIndex = -1;
      dest.focus({preventScroll:true});
      dest.scrollIntoView({block:'center'});
    },'kit-next-button'));
  };
  const panel = result(find('.guide-steps'),'kit-guide',target,
    ()=>L('邀请朋友一起练习','Invite a practice partner'),()=>({
      title:L('分享练习','Share this exercise'),
      text:['AI Awareness Club · '+find('h1').textContent.trim(),L('从这里开始 · ','Start here · ')+heading(steps[0])].join('\n'),
      url:link('guide'),
      guard:L('只含公开题目和第一步，不含个人进度。','Includes the public exercise and first step only. No personal progress.')
    }));
  find('.steps-header').after(panel);
  steps.forEach(box=>box.addEventListener('change',()=>{if(box.checked)activate();update()}));
  find('#reset-progress').addEventListener('click',update);
  languageChanges.push(update);
  update();
  new MutationObserver(()=>languageChanges.forEach(fn=>fn())).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  record('opened');
})();
