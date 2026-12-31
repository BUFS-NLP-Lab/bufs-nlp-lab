import { links, profInterests } from '../site.js';
import { email, ext, go, pair } from '../shared.js';

export function professor() {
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
