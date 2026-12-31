import { authors, links } from '../site.js';
import { email, emptyPanel, ext, go, pair } from '../shared.js';

export function home(news){
 return '<section class="news wrap"><div class="headrow"><h2>'+pair('Latest News','연구실 소식')+'</h2>'+go('publications',pair('View publications','논문 보기'))+'</div><ul class="newslist">'+
 news.map(n=>{
   const headline=i=> (n.target?go(n.target,n.title[i]):n.title[i])+n.body[i];
   return '<li><time datetime="'+n.date+'">'+n.date.replace('-','.')+'</time><span>'+
     pair(headline(0),headline(1))+'</span></li>';
 }).join('')+'</ul></section>';
}

export function projectList(projects){
 return '<section class="page wrap"><h2>'+pair('Selected projects','주요 연구 과제')+'</h2><p class="sub">'+pair('Research and education projects involving Professor Ryu at BUFS.','류법모 교수가 부산외국어대학교에서 참여한 연구 및 교육 사업입니다.')+'</p><div class="rows">'+
 projects.map(p=>'<article class="item" id="work-'+p.id+'"><div class="meta">'+p.when+'</div><div><h3>'+pair(...p.name)+'</h3><p>'+pair(...p.about)+'</p><div class="links"><span class="muted">'+pair(...p.partner)+'</span>'+(p.url?ext(p.url,p.isNews?pair('BUFS news','학교 소식'):pair('Project record','과제 목록')):'')+'</div></div></article>').join('')+'</div></section>';
}

export function gallery(photos){
 if(!photos.length)return emptyPanel('No photos yet.','아직 등록된 사진이 없습니다.');
 return '<div class="wrap page gallery-grid">'+photos.map(photo=>
  '<figure><img loading="lazy" alt="" src="'+photo.src+'"><figcaption>'+
  pair(...photo.caption)+'</figcaption></figure>'
 ).join('')+'</div>';
}

export function contact(){
 const line=(l,v)=>'<dt>'+l+'</dt><dd>'+v+'</dd>';
 return '<div class="page wrap"><section class="split"><h2>'+pair('Get in touch','연구 문의')+'</h2><div class="copy"><p>'+pair('For student inquiries and research collaborations, email Professor Ryu with a short introduction and the topic you would like to discuss.','연구실 참여나 공동 연구에 관심이 있으시면 간단한 자기소개와 논의하고 싶은 연구 주제를 적어 류법모 교수님께 이메일로 보내 주세요.')+'</p><dl>'+
 line(pair('Professor','지도교수'),ext(links.profile,pair(...authors.r)))+line(pair('Email','이메일'),email)+line(pair('Office phone','연구실 전화'),'<a href="tel:+82515096782">'+pair('+82 51 509 6782','051-509-6782')+'</a>')+'</dl></div></section>'+
 '<section class="split"><h2>'+pair('Visiting BUFS','찾아오시는 길')+'</h2><div class="copy"><dl>'+line(pair('Faculty office','교수 연구실'),pair('Room I524','I동 524호'))+line(pair('Address','주소'),pair('Busan University of Foreign Studies<br>65, Geumsaem-ro 485beon-gil, Geumjeong-gu,<br>Busan 46234, Republic of Korea','(46234) 부산광역시 금정구 금샘로485번길 65<br>부산외국어대학교'))+'</dl><div class="links">'+ext(links.map,pair('Campus map','캠퍼스 지도'))+ext(links.school,pair('University website','대학 홈페이지'))+'</div></div></section></div>';
}
