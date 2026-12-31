import { loadData } from './data.js';
import { memberDirectory } from './members.js';

const {
  publications: papers, members: labMembers, alumni: formerMembers,
  gallery: photos, projects, news, errors
} = await loadData();

// Each bilingual pair is [English, Korean]. Keep the source links with their records.
const title = ['BUFS NLP Lab','부산외대 자연어처리 연구실'];
const uni = ['Busan University of Foreign Studies','부산외국어대학교'];
const prof = ['Prof. Pum-Mo Ryu','류법모 교수'];
const profInterests = ['Information retrieval, Natural language processing', '정보검색, 자연어처리'];
const intro = ['Our AI research focuses on natural language processing (NLP) and large language models (LLMs).','우리 연구실은 자연어처리(NLP)와 대규모 언어 모델(LLM)을 중심으로 인공지능(AI)을 연구합니다.'];
// Keep parenthesized terms with their Korean particles, even in a narrow column.
const lead=[intro[0],intro[1].replace(/\S+\([A-Z]+\)[가-힣]+/g,'<span class="term">$&</span>')];
const links = {
  profile:'https://sites.google.com/site/pummoryu',
  scholar:'https://scholar.google.com/citations?hl=en&user=PIvbDLAAAAAJ',
  faculty:'https://www.bufs.ac.kr/bbs/my/ajax.view.skin.php?bo_table=bufs_professor&wr_id=138',
  school:'https://www.bufs.ac.kr/',
  map:'https://oiaglobal.bufs.ac.kr/map',
  papers:'https://sites.google.com/site/pummoryu/publication/domesticconference',
  email:'mailto:pmryu'+String.fromCharCode(64)+'bufs.ac.kr'
};
const pages = {
 home:['Home','홈'],professor:['Professor','지도교수'],members:['Members','현 구성원'],alumni:['Alumni','졸업생'],
 publications:['Publications','논문'],projects:['Projects','연구 과제'],gallery:['Gallery','갤러리'],contact:['Contact','연락처']
};
const people=['professor','members','alumni'];
const authors={r:['Pum-Mo Ryu','류법모']};
const sourceLabel={record:['Paper record','논문 정보'],program:['Conference program','학술대회 프로그램'],pdf:['Paper (PDF)','논문 원문 (PDF)'],proceedings:['Proceedings (PDF)','논문집 (PDF)'],materials:['Conference materials','학술대회 자료']};
const selectOne=s=>document.querySelector(s);
const selectMany=s=>Array.from(document.querySelectorAll(s));
const logo='<img class="lab-icon" width="42" height="42" alt="" src="./images/bufs-mark.png">';
const closeMark='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>';
let lang=0, page='home', selection='';
const tr=pair=>pair[lang];
const t=(en,ko)=>lang?ko:en;
const ext=(url,label)=>'<a href="'+url.replaceAll("&","&amp;")+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const email='<a href="'+links.email+'">pmryu [at] bufs.ac.kr</a>';
const label=(node,name)=>node.setAttribute('aria-label',name);
const go=(hash,name)=>'<a href="#'+hash+'">'+name+'</a>';
// Both translations participate in the same CSS grid track. Only one is
// visible and interactive. No text, including user input, is measured in pixels.
function pair(en,ko){
 if(en===ko)return en;
 return '<span class="pair"><span lang="en">'+en+'</span><span lang="ko">'+ko+'</span></span>';
}
function home(){
 return '<section class="news wrap"><div class="headrow"><h2>'+pair('Latest News','연구실 소식')+'</h2>'+go('publications',pair('View publications','논문 보기'))+'</div><ul class="newslist">'+
 news.map(n=>{
   const headline=i=> (n.target?go(n.target,n.title[i]):n.title[i])+n.body[i];
   return '<li><time datetime="'+n.date+'">'+n.date.replace('-','.')+'</time><span>'+
     pair(headline(0),headline(1))+'</span></li>';
 }).join('')+'</ul></section>';
}
function professor() {
  return `<div class="wrap page">
    <section class="split professor-profile">
      <img class="portrait" src="./images/members/pum-mo-ryu.webp" alt="" width="413" height="531">
      <div class="copy">
        <h2>${pair('Pum-Mo Ryu, Ph.D.', '류법모 교수')}</h2>
        <p class="muted">${pair('Professor at BUFS and Dean of the Graduate School of AI Language Convergence', '부산외국어대학교 AI언어융합대학원장')}</p>
        <dl class="professor-interests">
          <dt>${pair('Research interests', '관심 연구 분야')}</dt>
          <dd>${pair(...profInterests)}</dd>
        </dl>
        <p>${pair('Professor Ryu also studies ontologies, question answering, large language models, and knowledge graphs. At BUFS, he works on tools for Korean language learners and multilingual information services.', '류법모 교수는 온톨로지, 질의응답 기술, 대규모 언어 모델, 지식그래프도 연구합니다. 부산외국어대학교에서 한국어 학습을 돕는 도구와 다국어 정보 서비스에 관한 연구를 진행하고 있습니다.')}</p>
        <p>${pair('He earned a Ph.D. in Computer Science from KAIST and a master’s degree from POSTECH. Before joining BUFS, he was a principal researcher at the Electronics and Telecommunications Research Institute (ETRI).', '한국과학기술원(KAIST)에서 전산학 박사 학위를, 포항공과대학교(POSTECH)에서 석사 학위를 받았습니다. 부산외국어대학교 부임 전에는 한국전자통신연구원(ETRI)에서 책임연구원으로 근무했습니다.')}</p>
        <div class="links">
          ${ext(links.profile, pair('Personal website', '개인 홈페이지'))}
          ${ext(links.scholar, 'Google Scholar')}
          ${ext(links.faculty, pair('BUFS profile', '교수 소개'))}
          ${email}
        </div>
      </div>
    </section>
    <section class="split">
      <h2>${pair('Selected work', '주요 연구')}</h2>
      <div class="copy"><p>${pair(
        go('publications/2026','Korean handwriting recognition')+' · '+go('publications/chatbot','Multilingual dialogue')+' · '+go('projects/mapping','Knowledge representation')+' · '+go('publications/invoice','Information extraction'),
        go('publications/2026','한국어 필기체 인식')+' · '+go('publications/chatbot','다국어 대화')+' · '+go('projects/mapping','지식표현')+' · '+go('publications/invoice','정보 추출')
      )}</p></div>
    </section>
  </div>`;
}
function publicationRow(p){
 const winner=p.award?'<span class="award">'+pair('Outstanding Paper Award','우수논문상')+'</span>':'';
 const left=pair(p.venue,({'Bilingualism':'이중언어학회','Multicultural Education':'다문화사회와 교육연구학회'})[p.venue]||p.venue);
 const more=p.about?'<details><summary>'+pair('Research summary','연구 요약')+'</summary><p>'+pair(...p.about)+'</p></details>':'';
 const label=(p.url?ext(p.url,pair(...sourceLabel[p.kind])):'')+(p.file?ext(p.file,pair(...sourceLabel.pdf)):'');
 const kind=p.journal?pair('Journal article','학술지 논문'):pair('Conference paper','학술대회 논문');
 const cite=i=>{
  const title=p.name[i], by=p.names[i].map(n=>['류법모','Pum-Mo Ryu','Pum Mo Ryu'].includes(n)?'<strong>'+n+'</strong>':n).join(', ');
  const venue=p.link?ext(p.link,p.meeting[i]):p.meeting[i];
  const positions=[p.dates[i],p.location&&p.location[i],p.volume&&(i?'제'+p.volume+'권':'Vol. '+p.volume),p.issue&&(i?'제'+p.issue+'호':'No. '+p.issue),p.pp&&'pp. '+p.pp,p.candidate&&(i?'발행 당시 KCI 등재후보':'KCI candidate at publication')].filter(Boolean).join(' · ');
  const original=(!i&&p.translated)?'<p class="original" lang="ko">'+p.name[1]+'</p>':'';
  return '<div lang="'+(i?'ko':'en')+'"><h4>'+(p.url&&!['program','proceedings','materials'].includes(p.kind)?ext(p.url,title):title)+'</h4>'+original+
   '<p class="authors">'+by+'</p><p class="venue">'+venue+'</p><p class="where">'+positions+'</p></div>';
 };
 return '<article class="item paper" id="work-'+p.id+'"><div class="meta"><span>'+left+'</span><span class="pubtype">'+kind+'</span>'+winner+'</div>'+
 '<div><div class="pair citation">'+cite(0)+cite(1)+'</div>'+
 (label||more?'<div class="paper-links">'+label+more+'</div>':'')+'</div></article>';
}
function publications(){
 const years=[...new Set(papers.map(p=>p.year))].sort((a,b)=>b-a);
 const sections=years.map(y=>{
  const items=papers.filter(p=>p.year===y);
  return '<section class="paper-year" aria-labelledby="yr-'+y+'"><div class="year-line"><h3 id="yr-'+y+'">'+pair(String(y),y+'년')+'</h3><span class="year-total"></span></div>'+
    items.map(publicationRow).join('')+'</section>';
 }).join('');
 return '<section class="page wrap"><div class="pubhead"><h2>'+pair('Journal articles and conference papers','학술지 및 학술대회 논문')+'</h2>'+
 '<div class="pub-sources">'+ext('https://sites.google.com/site/pummoryu/publication/domesticjournal',pair('Journal archive','학술지 목록'))+ext(links.papers,pair('Conference archive','학술대회 목록'))+'</div>'+'</div>'+
 '<div class="filters"><input id="filter" type="search" aria-label="'+t('Search papers','논문 검색')+'" placeholder="'+t('Title, author, venue','제목, 저자, 학술지, 학술대회')+'"><select id="pub-type" aria-label="'+t('Publication type','논문 유형')+'"><option value="">'+t('All types','전체 유형')+'</option><option value="journal">'+t('Journal articles','학술지 논문')+'</option><option value="conference">'+t('Conference papers','학술대회 논문')+'</option></select><select id="year" aria-label="'+t('Year','연도')+'"><option value="">'+t('All years','전체 연도')+'</option>'+years.map(y=>'<option>'+y+'</option>').join('')+'</select></div>'+
 '<p class="pubcount" role="status"></p><div id="papers" class="rows">'+sections+'</div><p id="noresults" hidden>'+pair('No matching papers. Try another name or year.','검색 결과가 없습니다. 다른 검색어나 연도를 선택해 주세요.')+'</p></section>';
}

function projectList(){
 return '<section class="page wrap"><h2>'+pair('Selected projects','주요 연구 과제')+'</h2><p class="sub">'+pair('Research and education projects involving Professor Ryu at BUFS.','류법모 교수가 부산외국어대학교에서 참여한 연구 및 교육 사업입니다.')+'</p><div class="rows">'+
 projects.map(p=>'<article class="item" id="work-'+p.id+'"><div class="meta">'+p.when+'</div><div><h3>'+pair(...p.name)+'</h3><p>'+pair(...p.about)+'</p><div class="links"><span class="muted">'+pair(...p.partner)+'</span>'+(p.url?ext(p.url,p.isNews?pair('BUFS news','학교 소식'):pair('Project record','과제 목록')):'')+'</div></div></article>').join('')+'</div></section>';
}
function emptyPanel(en,ko){
 return '<div class="page wrap empty-panel"><p>'+pair(en,ko)+'</p></div>';
}
function gallery(){
 if(!photos.length)return emptyPanel('No photos yet.','아직 등록된 사진이 없습니다.');
 return '<div class="wrap page gallery-grid">'+photos.map(photo=>
  '<figure><img loading="lazy" alt="" src="'+photo.src+'"><figcaption>'+
  pair(...photo.caption)+'</figcaption></figure>'
 ).join('')+'</div>';
}

function memberInterests(interests) {
  if (!interests.length) return '';
  const topics = interests.map(topic => `<li>${pair(...topic)}</li>`).join('');
  return `<div class="member-interests">
    <h3>${pair('Research interests', '관심 연구 분야')}</h3>
    <ul>${topics}</ul>
  </div>`;
}

function memberCitation(paper) {
  const award = paper.award
    ? ` <span class="work-award">${pair('Outstanding Paper Award', '우수논문상')}</span>`
    : '';
  return `<li>
    ${go('publications/' + paper.id, pair(...paper.name))}
    <span class="work-source">${paper.venue} ${paper.year}${award}</span>
  </li>`;
}

function alumniProfile(member) {
  const portrait = member.photo
    ? `<img class="portrait" loading="lazy" alt="" src="${member.photo}">`
    : '';
  const otherName = pair(
    `<span lang="ko">${member.name[1]}</span>`,
    `<span lang="en">${member.name[0]}</span>`
  );
  const research = member.research[0]
    ? `<h3>${pair('Research', '연구 소개')}</h3><p>${pair(...member.research)}</p>`
    : '';
  const works = member.papers.map(id => papers.find(paper => paper.id === id)).filter(Boolean);
  const selected = works.length
    ? `<h3>${pair('Selected publications', '주요 논문')}</h3>
       <ul class="member-works">${works.map(memberCitation).join('')}</ul>`
    : '';

  return `<article class="split member-profile">
    <header>
      ${portrait}
      <h2>${pair(...member.name)}</h2>
      <p class="other-name">${otherName}</p>
      <p class="member-role">${pair(...member.role)}</p>
      ${memberInterests(member.interests)}
    </header>
    ${research || selected ? `<div class="profile-text">${research}${selected}</div>` : ''}
  </article>`;
}

function members() {
  if (!labMembers.length) return emptyPanel('No member profiles yet.', '아직 등록된 구성원이 없습니다.');
  return `<div class="wrap page">${memberDirectory(labMembers, pair)}</div>`;
}

function alumni() {
  if (!formerMembers.length) return emptyPanel('Alumni profiles will be added here.', '졸업생 소개를 준비하고 있습니다.');
  return `<div class="wrap page">${formerMembers.map(alumniProfile).join('')}</div>`;
}

function contact(){
 const line=(l,v)=>'<dt>'+l+'</dt><dd>'+v+'</dd>';
 return '<div class="page wrap"><section class="split"><h2>'+pair('Get in touch','연구 문의')+'</h2><div class="copy"><p>'+pair('For student inquiries and research collaborations, email Professor Ryu with a short introduction and the topic you would like to discuss.','연구실 참여나 공동 연구에 관심이 있으시면 간단한 자기소개와 논의하고 싶은 연구 주제를 적어 류법모 교수님께 이메일로 보내 주세요.')+'</p><dl>'+
 line(pair('Professor','지도교수'),ext(links.profile,pair(...authors.r)))+line(pair('Email','이메일'),email)+line(pair('Office phone','연구실 전화'),'<a href="tel:+82515096782">'+pair('+82 51 509 6782','051-509-6782')+'</a>')+'</dl></div></section>'+
 '<section class="split"><h2>'+pair('Visiting BUFS','찾아오시는 길')+'</h2><div class="copy"><dl>'+line(pair('Faculty office','교수 연구실'),pair('Room I524','I동 524호'))+line(pair('Address','주소'),pair('Busan University of Foreign Studies<br>65, Geumsaem-ro 485beon-gil, Geumjeong-gu,<br>Busan 46234, Republic of Korea','(46234) 부산광역시 금정구 금샘로485번길 65<br>부산외국어대학교'))+'</dl><div class="links">'+ext(links.map,pair('Campus map','캠퍼스 지도'))+ext(links.school,pair('University website','대학 홈페이지'))+'</div></div></section></div>';
}
const normalize=s=>String(s).replaceAll('&amp;', '&').toLowerCase().normalize('NFC').replace(/[\s.,·'’\-–]/gu,'');
function includes(all,query){return query.toLowerCase().trim().split(/\s+/).every(w=>normalize(all).includes(normalize(w)))}
const paperText=p=>[p.name,p.year,p.venue,p.journal?'journal article 학술지 논문':'conference 학술대회 논문',...p.names.flat(),p.meeting,p.location,p.dates,p.pp,p.about,p.award?'우수논문상 Outstanding Paper Award':''].flat().join(' ');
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
   home: [title, uni, intro, 'News 소식'],
   professor: [...prof, ...profInterests, 'ontologies, question answering, 온톨로지, 질의응답 기술, faculty, KAIST, ETRI, 교수, 지도교수'],
   members: ['current students, 연구원, 재학생', ...labMembers.flatMap(profileKeywords)],
   alumni: ['graduates, 동문', ...formerMembers.flatMap(member => [...profileKeywords(member), ...member.research])],
   contact: ['office email map 주소 연락처 전화 I524 pmryu [at] bufs.ac.kr'],
   gallery: ['photos, 사진', ...photos.flatMap(photo => photo.caption)]
 };
 const records=[
  ...Object.entries(pages).map(([id, name]) => [
    id, '', tr(name), [name, keywords[id] || []].flat(2).join(' ')
  ]),
  ...papers.map(p=>['publications/'+p.id,p.venue+' '+p.year,tr(p.name),paperText(p)]),
  ...projects.map(p=>['projects/'+p.id,tr(pages.projects),tr(p.name),[p.when,p.name,p.about,p.partner].flat().join(' ')]),
  ...news.map(n=>[n.target||'home',t('News','소식')+' · '+n.date.replace('-','.'),tr(n.title),[n.date,...n.title,...n.body].join(' ')])
 ];
 const matches=q.trim()?records.filter(r=>includes(r[3],q)):records.slice(0,Object.keys(pages).length);
 selectOne('#matches').innerHTML=matches.map(([href,kind,name])=>go(href,(kind?'<small>'+kind+'</small>':'')+name)).join('')||'<p>'+t('No results. Try another keyword.','검색 결과가 없습니다. 다른 단어로 검색해 보세요.')+'</p>';
 bindLinks();
}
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
const view={home,professor,members,alumni,publications,projects:projectList,gallery,contact};
let route=location.hash;
function localize(){
 const active=lang?'ko':'en';
 document.documentElement.lang=active;
 document.title=(page==='home'?'':tr(pages[page])+' | ')+tr(title);
 selectOne('.skip').textContent=t('Skip to content','본문 바로가기');
 label(selectOne('.bar .brand'),tr(title)+' '+tr(pages.home));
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
 selectOne('.bar .brand').innerHTML=logo+'BUFS NLP Lab';
 navigation();
 menu(false);
 selectOne('.intro').innerHTML='<div class="kicker">'+pair(...uni)+'</div><h1>'+(isHome?pair('Natural Language Processing Lab','자연어처리 연구실'):pair(...pages[page]))+'</h1>'+(isHome?'<p>'+pair(...lead)+'</p>':'');
 const warning=errors.length?'<p role="alert" class="wrap data-warning">'+
  pair('Some entries could not be loaded.','일부 항목을 불러오지 못했습니다.')+' ('+errors.join(', ')+')</p>':'';
 selectOne('main').innerHTML=warning+view[page]();
 selectOne('.foot .wrap').innerHTML='<div><a class="brand" href="#home">'+logo+pair(...title)+'</a><span class="credit">'+pair(ext(links.school,uni[0])+' · Busan, Republic of Korea',ext(links.school,uni[1])+' · 부산광역시 금정구')+'</span></div>';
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
