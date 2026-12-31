import { loadData } from './data.js';
import { loadSite, pages, people } from './site.js';
import { ext, go, pair } from './shared.js';
import { home, projectList, gallery, contact } from './pages/general.js';
import { professor } from './pages/professor.js';
import { members, alumni } from './pages/members.js';
import { publications } from './pages/publications.js';

const [records, settings] = await Promise.all([loadData(), loadSite()]);
const {
  publications: papers, members: labMembers, alumni: formerMembers,
  gallery: photos, projects, news
} = records;
const { site, professor: profile, contact: office } = settings;
const errors = [...settings.errors, ...records.errors];
const blank = ['', ''];
const { title = pages.home, university = blank, heading = pages.home, intro = blank } = site || {};
const universityCredit = i => {
  const name = site?.school ? ext(site.school, university[i]) : university[i];
  return [name, site?.location[i]].filter(Boolean).join(' · ');
};

const selectOne=s=>document.querySelector(s);
const selectMany=s=>Array.from(document.querySelectorAll(s));
const logo='<img class="lab-icon" width="42" height="42" alt="" src="./images/bufs-mark.png">';
const closeMark='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>';
let lang=0, page='home', selection='';
// Text inserted via DOM properties should not display HTML entities.
const plainText = value => value.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&amp;', '&');
const tr=pair=>pair[lang];
const t=(en,ko)=>lang?ko:en;
const label=(node,name)=>node.setAttribute('aria-label',name);

const view = {
  home: () => home(news),
  professor: () => professor(profile, office),
  members: () => members(labMembers),
  alumni: () => alumni(formerMembers, papers),
  publications: () => publications(papers, t, site, profile),
  projects: () => projectList(projects, site?.projectsIntro || blank),
  gallery: () => gallery(photos),
  contact: () => contact(office, profile, site)
};

// Publication filters and site search
const normalize=s=>String(s).replaceAll('&amp;', '&').toLowerCase().normalize('NFC').replace(/[\s.,·'’\-–]/gu,'');
function includes(all,query){return query.toLowerCase().trim().split(/\s+/).every(w=>normalize(all).includes(normalize(w)))}
const paperText=p=>[p.name,p.year,p.venueLabel,p.journal?'journal article 학술지 논문':'conference 학술대회 논문',...p.names.flat(),p.meeting,p.location,p.dates,p.pp,p.about,p.award?'우수논문상 Outstanding Paper Award':''].flat().join(' ');
function filterPapers(){
 const y=selectOne('#year').value, kind=selectOne('#pub-type').value,query=selectOne('#filter').value;
 let n=0;
 papers.forEach(p=>{const hide=!!((kind && kind!==(p.journal?'journal':'conference'))||(y&&y!==String(p.year))||!includes(paperText(p),query));selectOne('#work-'+p.id).hidden=hide;if(!hide)n++});
 selectMany('.paper-year').forEach(group=>{
  const count=group.querySelectorAll('.paper:not([hidden])').length;
  group.hidden=count===0;
  group.querySelector('.year-total').innerHTML=pair(count+(count===1?' paper':' papers'),count+'편');
 });
 selectOne('#noresults').hidden=n>0; selectOne('.pubcount').innerHTML=pair(n+(n===1?' paper':' papers'), '논문 '+n+'편');
}
function profileKeywords(member) {
  return [...member.name, ...member.role, ...member.interests.flat()];
}

function findMatches() {
 const q=selectOne('#query').value;
 const keywords = {
   home: [title, heading, university, intro, 'News 소식'],
   professor: ['faculty 교수 지도교수', ...(profile ? [
     ...profileKeywords(profile), ...profile.background, ...profile.research,
     ...profile.selected.flatMap(item => item.title)
   ] : [])],
   members: ['current students, 연구원, 재학생', ...labMembers.flatMap(profileKeywords)],
   alumni: ['graduates, 동문', ...formerMembers.flatMap(member => [...profileKeywords(member), ...member.research])],
   contact: ['office email map 주소 연락처 전화', ...(office ? [
     ...office.office, ...office.address.flat(), ...office.phone, office.email, office.email.replace('@', ' [at] '),
     ...office.inquiries
   ] : [])],
   gallery: ['photos, 사진', ...photos.flatMap(photo => photo.caption)]
 };
 const records=[
  ...Object.entries(pages).map(([id, name]) => [
    id, '', tr(name), [name, keywords[id] || []].flat(2).join(' ')
  ]),
  ...papers.map(p=>['publications/'+p.id,tr(p.venueLabel)+' '+p.year,tr(p.name),paperText(p)]),
  ...projects.map(p=>['projects/'+p.id,tr(pages.projects),tr(p.name),[p.when,p.name,p.about,p.partner].flat().join(' ')]),
  ...news.map(n=>[n.target||'home',t('News','소식')+' · '+n.date.replace('-','.'),tr(n.title),[n.date,...n.title,...n.body].join(' ')])
 ];
 const matches=q.trim()?records.filter(r=>includes(r[3],q)):records.slice(0,Object.keys(pages).length);
 selectOne('#matches').innerHTML=matches.map(([href,kind,name])=>go(href,(kind?'<small>'+kind+'</small>':'')+name)).join('')||'<p>'+t('No results. Try another keyword.','검색 결과가 없습니다. 다른 단어로 검색해 보세요.')+'</p>';
 bindLinks();
}

// Navigation and the members submenu
function expandPeople(expand){
 const btn=selectOne('#people-toggle'), panel=selectOne('#people-panel');
 if(!btn||!panel)return;
 btn.setAttribute('aria-expanded',String(expand));
 panel.hidden=!expand;
}
function navigation(){
 const link=id=>'<a href="#'+id+'"'+(page===id?' aria-current="page"':'')+'>'+pair(...pages[id])+'</a>';
 const anchor='<button class="members-toggle'+(people.includes(page)?' active':'')+'" type="button" id="people-toggle" aria-controls="people-panel" aria-expanded="false">'+pair('Members','구성원')+'<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16"><path d="m3 6 5 5 5-5"/></svg></button>';
 selectOne('nav').innerHTML=link('home')+'<div class="member-group">'+anchor+'<div id="people-panel" hidden>'+people.map(link).join('')+'</div></div>'+['publications','projects','gallery','contact'].map(link).join('');
 const button=selectOne('#people-toggle');
 button.onclick=()=>expandPeople(selectOne('#people-panel').hidden);
 button.onkeydown=e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();expandPeople(true);
   const choices=selectMany('#people-panel a');
   choices[e.key==='ArrowDown'?0:choices.length-1].focus();
  }
 };
 selectOne('#people-panel').onkeydown=e=>{
  const links=selectMany('#people-panel a'),i=links.indexOf(document.activeElement);
  if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
    e.preventDefault();
    links[e.key==='Home'?0:e.key==='End'?links.length-1:(i+(e.key==='ArrowDown'?1:-1)+links.length)%links.length].focus();
  }
 };
}
function menu(open){
 if(!open) expandPeople(false);
 selectOne('#menu').setAttribute('aria-expanded',String(open));
 selectOne('nav').classList.toggle('open',open);
}

// Routing and language controls
let route=location.hash;
function localize(){
 const active=lang?'ko':'en';
 document.documentElement.lang=active;
 document.title=(page==='home'?'':tr(pages[page])+' | ')+plainText(tr(title));
 if (site) selectOne('meta[name="description"]').content = plainText(tr(intro));
 selectOne('.skip').textContent=t('Skip to content','본문 바로가기');
 label(selectOne('.bar .brand'),plainText(tr(title))+' '+tr(pages.home));
 label(selectOne('nav'),t('Primary navigation','주 메뉴'));
 label(selectOne('#menu'),t('Menu','메뉴'));
 selectOne('#en').setAttribute('aria-pressed',String(!lang));
 selectOne('#ko').setAttribute('aria-pressed',String(!!lang));
 label(selectOne('#search'),t('Search','검색'));
 selectOne('#finderlabel').textContent=t('Search the site','사이트 검색');
 selectOne('#query').placeholder=t('Search pages, authors, or research topics','페이지, 저자, 연구 주제 검색');
 label(selectOne('#query'),selectOne('#query').placeholder);
 label(selectOne('.close'),t('Close','닫기'));
 if(page==='publications'){
   const q=selectOne('#filter'), type=selectOne('#pub-type'), year=selectOne('#year');
   q.placeholder=t('Title, author, venue','제목, 저자, 학술지, 학술대회');
   label(q,t('Search papers','논문 검색'));label(type,t('Publication type','논문 유형'));label(year,t('Year','연도'));
   [t('All types','전체 유형'),t('Journal articles','학술지 논문'),t('Conference papers','학술대회 논문')].forEach((v,i)=>type.options[i].textContent=v);
   year.options[0].textContent=t('All years','전체 연도');
 }
}
function render(){
 const [where,part]=route.slice(1).split('/');
 page=Object.hasOwn(pages,where)?where:'home';selection=part||'';
 const isHome=page==='home';
 selectOne('.mast').classList.toggle('inner',!isHome);
 selectOne('.mast').classList.toggle('no-photo',page==='gallery');
 selectOne('.bar .brand').innerHTML=logo+title[0];
 navigation();
 menu(false);
 selectOne('.intro').innerHTML='<div class="kicker">'+pair(...university)+'</div><h1>'+(isHome?pair(...heading):pair(...pages[page]))+'</h1>'+(isHome?'<p>'+pair(...intro)+'</p>':'');
 const warning=errors.length?'<p role="alert" class="wrap data-warning">'+
  pair('Some entries could not be loaded.','일부 항목을 불러오지 못했습니다.')+' ('+errors.join(', ')+')</p>':'';
 selectOne('main').innerHTML=warning+view[page]();
 selectOne('.foot .wrap').innerHTML='<div><a class="brand" href="#home">'+logo+pair(...title)+'</a><span class="credit">'+pair(universityCredit(0), universityCredit(1))+'</span></div>';
 selectOne('.close').innerHTML=closeMark;
 if(page==='publications'){
   selectOne('#year').value=papers.some(p=>String(p.year)===selection)?selection:'';
   if(papers.some(p=>p.id===selection&&p.about))selectOne('#work-'+selection+' details').open=true;
   filterPapers();selectOne('#pub-type').onchange=filterPapers;selectOne('#year').onchange=filterPapers;selectOne('#filter').oninput=filterPapers;
 }
 localize();bindLinks();
 scrollTo(0,0);
 const chosen=selectMany('.item').find(a=>a.id==='work-'+selection);
 if(chosen){chosen.scrollIntoView({block:'center'});chosen.tabIndex=-1;chosen.focus({preventScroll:true})}
}
// Keep filters, menus, open summaries, focus, and scroll position on the same nodes.
selectOne('#en').onclick=()=>{lang=0;localize()};
selectOne('#ko').onclick=()=>{lang=1;localize()};
selectOne('#menu').onclick=()=>menu(!selectOne('nav').classList.contains('open'));
selectOne('#query').oninput=findMatches;
selectOne('#search').onclick=()=>{menu(false);selectOne('#query').value='';findMatches();selectOne('#finder').showModal();selectOne('#query').focus()};
selectMany('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(!selectOne('#people-panel').hidden){expandPeople(false);selectOne('#people-toggle').focus()}
 else if(selectOne('nav').classList.contains('open')){menu(false);selectOne('#menu').focus()}
});
function dismissOutside(e){
 if(!e.target.closest('.member-group,.lang'))expandPeople(false);
 if(!e.target.closest('.bar'))menu(false);
}
document.addEventListener('pointerdown',dismissOutside,true);
document.addEventListener('focusin',dismissOutside,true);
function bindLinks(){
 for(const el of selectMany('a[href^="#"]')){
  const hash=el.getAttribute('href');
  if(window.self!==window.top){
   el.removeAttribute('href');el.setAttribute('role','link');el.tabIndex=0;
   el.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();el.click()}};
  }
  el.onclick=e=>{
   if(hash==='#content'){e.preventDefault();selectOne('main').focus();selectOne('main').scrollIntoView();return}
   if(selectOne('#finder').open)selectOne('#finder').close();
   menu(false);
   if(window.self!==window.top||location.hash===hash){
    e.preventDefault();e.stopPropagation();route=hash;render();
   }
  };
 }
}
window.addEventListener('hashchange',()=>{route=location.hash;render()});
render();
