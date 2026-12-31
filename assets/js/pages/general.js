import { emailLink, emptyPanel, ext, go, pair } from '../shared.js';

export function home(news){
 return '<section class="news wrap"><div class="headrow"><h2>'+pair('Latest News','연구실 소식')+'</h2>'+go('publications',pair('View publications','논문 보기'))+'</div><ul class="newslist">'+
 news.map(n=>{
   const headline=i=> (n.target?go(n.target,n.title[i]):n.title[i])+n.body[i];
   return '<li><time datetime="'+n.date+'">'+n.date.replace('-','.')+'</time><span>'+
     pair(headline(0),headline(1))+'</span></li>';
 }).join('')+'</ul></section>';
}

export function projectList(projects, description){
 return '<section class="page wrap"><h2>'+pair('Selected projects','주요 연구 과제')+'</h2><p class="sub">'+pair(...description)+'</p><div class="rows">'+
 projects.map(p=>'<article class="item" id="work-'+p.id+'"><div class="meta">'+p.when+'</div><div><h3>'+pair(...p.name)+'</h3><p>'+pair(...p.about)+'</p><div class="links"><span class="muted">'+pair(...p.partner)+'</span>'+(p.url?ext(p.url,p.isNews?pair('BUFS news','학교 소식'):pair('Project record','과제 목록')):'')+'</div></div></article>').join('')+'</div></section>';
}

export function gallery(photos){
 if(!photos.length)return emptyPanel('No photos yet.','아직 등록된 사진이 없습니다.');
 return '<div class="wrap page gallery-grid">'+photos.map(photo=>
  '<figure><img loading="lazy" alt="" src="'+photo.src+'"><figcaption>'+
  pair(...photo.caption)+'</figcaption></figure>'
 ).join('')+'</div>';
}

export function contact(office, profile, site) {
  if (!office) return emptyPanel('Contact details unavailable.', '연락처를 불러오지 못했습니다.');
  const line = (label, value) => '<dt>' + label + '</dt><dd>' + value + '</dd>';
  const name = profile && pair(...profile.name);
  const university = site?.university || ['', ''];
  const address = pair(
    [university[0], ...office.address[0]].filter(Boolean).join('<br>'),
    [...office.address[1], university[1]].filter(Boolean).join('<br>')
  );
  const links = [
    office.map && ext(office.map, pair('Campus map', '캠퍼스 지도')),
    site?.school && ext(site.school, pair('University website', '대학 홈페이지'))
  ].filter(Boolean);
  return `<div class="page wrap">
    <section class="split">
      <h2>${pair('Get in touch', '연구 문의')}</h2>
      <div class="copy">
        <p>${pair(...office.inquiries)}</p>
        <dl>
          ${profile ? line(pair('Professor', '지도교수'), profile.profile ? ext(profile.profile, name) : name) : ''}
          ${line(pair('Email', '이메일'), emailLink(office.email))}
          ${line(pair('Office phone', '연구실 전화'), `<a href="tel:${office.tel}">${pair(...office.phone)}</a>`)}
        </dl>
      </div>
    </section>
    <section class="split">
      <h2>${pair('Visiting BUFS', '찾아오시는 길')}</h2>
      <div class="copy">
        <dl>
          ${line(pair('Faculty office', '교수 연구실'), pair(...office.office))}
          ${line(pair('Address', '주소'), address)}
        </dl>
        ${links.length ? `<div class="links">${links.join('')}</div>` : ''}
      </div>
    </section>
  </div>`;
}
