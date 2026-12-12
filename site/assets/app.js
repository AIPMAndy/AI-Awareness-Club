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
 $('#shareGuide').onclick=()=>copyPublic(location.protocol==='file:'?new URL('guides/'+data.slug+'/',document.querySelector('link[rel=canonical]').href).href:dest.href);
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
