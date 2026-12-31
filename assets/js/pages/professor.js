import { emailLink, emptyPanel, ext, go, pair } from '../shared.js';

export function professor(profile, contact) {
  if (!profile) return emptyPanel('Profile unavailable.', '교수 소개를 불러오지 못했습니다.');
  const fields = profile.interests;
  const topics = index => fields.map(field => field[index]).join(', ');
  const works = index => profile.selected.map(item => go(item.target, item.title[index])).join(' · ');
  const links = [
    profile.profile && ext(profile.profile, pair('Personal website', '개인 홈페이지')),
    profile.scholar && ext(profile.scholar, 'Google Scholar'),
    profile.faculty && ext(profile.faculty, pair('BUFS profile', '교수 소개')),
    emailLink(contact?.email)
  ].filter(Boolean);

  return `<div class="wrap page">
    <section class="split professor-profile">
      ${profile.photo ? `<img class="portrait" src="${profile.photo}" alt="" width="413" height="531">` : '<div></div>'}
      <div class="copy">
        <h2>${pair(...profile.heading)}</h2>
        <p class="muted">${pair(...profile.role)}</p>
        ${fields.length ? `<dl class="professor-interests">
          <dt>${pair('Research interests', '관심 연구 분야')}</dt>
          <dd>${pair(topics(0), topics(1))}</dd>
        </dl>` : ''}
        ${profile.research[0] ? `<p>${pair(...profile.research)}</p>` : ''}
        ${profile.background[0] ? `<p>${pair(...profile.background)}</p>` : ''}
        ${links.length ? `<div class="links">${links.join(' ')}</div>` : ''}
      </div>
    </section>
    ${profile.selected.length ? `<section class="split">
      <h2>${pair('Selected work', '주요 연구')}</h2>
      <div class="copy"><p>${pair(works(0), works(1))}</p></div>
    </section>` : ''}
  </div>`;
}
