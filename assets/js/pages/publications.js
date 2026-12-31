import { ext, pair } from '../shared.js';

const sourceLabel={record:['Paper record','논문 정보'],program:['Conference program','학술대회 프로그램'],pdf:['Paper (PDF)','논문 원문 (PDF)'],proceedings:['Proceedings (PDF)','논문집 (PDF)'],materials:['Conference materials','학술대회 자료']};

function publicationRow(p, names){
 const winner=p.award?'<span class="award">'+pair('Outstanding Paper Award','우수논문상')+'</span>':'';
 const left=pair(...p.venueLabel);
 const more=p.about?'<details><summary>'+pair('Research summary','연구 요약')+'</summary><p>'+pair(...p.about)+'</p></details>':'';
 const label=(p.url?ext(p.url,pair(...sourceLabel[p.kind])):'')+(p.file?ext(p.file,pair(...sourceLabel.pdf)):'');
 const kind=p.journal?pair('Journal article','학술지 논문'):pair('Conference paper','학술대회 논문');
 const cite=i=>{
  const title=p.name[i], by=p.names[i].map(n=>names.includes(n.replaceAll('-', ' '))?'<strong>'+n+'</strong>':n).join(', ');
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

export function publications(papers, t, site, profile){
 const names = (profile?.name || []).map(name => name.replaceAll('-', ' '));
 const archives = [
   site?.journal && ext(site.journal, pair('Journal archive','학술지 목록')),
   site?.conference && ext(site.conference, pair('Conference archive','학술대회 목록'))
 ].filter(Boolean).join('');
 const years=[...new Set(papers.map(p=>p.year))].sort((a,b)=>b-a);
 const sections=years.map(y=>{
  const items=papers.filter(p=>p.year===y);
  return '<section class="paper-year" aria-labelledby="yr-'+y+'"><div class="year-line"><h3 id="yr-'+y+'">'+pair(String(y),y+'년')+'</h3><span class="year-total"></span></div>'+
    items.map(paper => publicationRow(paper, names)).join('')+'</section>';
 }).join('');
 return '<section class="page wrap"><div class="pubhead"><h2>'+pair('Journal articles and conference papers','학술지 및 학술대회 논문')+'</h2>'+
 '<div class="pub-sources">'+archives+'</div></div>'+
 '<div class="filters"><input id="filter" type="search" aria-label="'+t('Search papers','논문 검색')+'" placeholder="'+t('Title, author, venue','제목, 저자, 학술지, 학술대회')+'"><select id="pub-type" aria-label="'+t('Publication type','논문 유형')+'"><option value="">'+t('All types','전체 유형')+'</option><option value="journal">'+t('Journal articles','학술지 논문')+'</option><option value="conference">'+t('Conference papers','학술대회 논문')+'</option></select><select id="year" aria-label="'+t('Year','연도')+'"><option value="">'+t('All years','전체 연도')+'</option>'+years.map(y=>'<option>'+y+'</option>').join('')+'</select></div>'+
 '<p class="pubcount" role="status"></p><div id="papers" class="rows">'+sections+'</div><p id="noresults" hidden>'+pair('No matching papers. Try another name or year.','검색 결과가 없습니다. 다른 검색어나 연도를 선택해 주세요.')+'</p></section>';
}
