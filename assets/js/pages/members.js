import { emptyPanel, go, pair } from '../shared.js';

// Collect matching positions in the order they first appear in members.json.
function groupByRole(members) {
  const groups = new Map();
  for (const member of members) {
    const key = JSON.stringify(member.role);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(member);
  }
  return [...groups.values()];
}

function initials(name) {
  const words = name.trim().split(/\s+/);
  return [words[0], ...(words.length > 1 ? [words.at(-1)] : [])]
    .map(word => word.match(/[\p{L}\p{N}]/u)?.[0] || '')
    .join('').toUpperCase();
}

function profile(member, pair) {
  const portrait = member.photo
    ? `<img class="portrait" loading="lazy" alt="" src="${member.photo}">`
    : `<span class="portrait directory-initials" aria-hidden="true">${initials(member.name[0])}</span>`;
  const topics = index => member.interests.map(topic => topic[index]).join(', ');
  const interests = member.interests.length
    ? `<p class="directory-label">${pair('Research interests', '관심 연구 분야')}</p>
       <p class="directory-topics">${pair(topics(0), topics(1))}</p>`
    : '';
  const contact = member.email ? `<p class="directory-email">${member.email}</p>` : '';

  return `<article class="directory-person">
    ${portrait}
    <div>
      <h3>${pair(...member.name)}</h3>
      ${interests}
      ${contact}
    </div>
  </article>`;
}

export function memberDirectory(members, pair) {
  return groupByRole(members).map(group => {
    const [position, korean] = group[0].role;
    const english = position.replace(/\b(Researcher|Student|Intern|Fellow|Member)$/, '$1s');
    return `<section class="directory-group">
      <h2>${pair(english, korean)}</h2>
      <div class="directory-list">${group.map(member => profile(member, pair)).join('')}</div>
    </section>`;
  }).join('');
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

function alumniProfile(member, papers) {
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

export function members(labMembers) {
  if (!labMembers.length) return emptyPanel('No member profiles yet.', '아직 등록된 구성원이 없습니다.');
  return `<div class="wrap page">${memberDirectory(labMembers, pair)}</div>`;
}

export function alumni(formerMembers, papers) {
  if (!formerMembers.length) return emptyPanel('Alumni profiles will be added here.', '졸업생 소개를 준비하고 있습니다.');
  return `<div class="wrap page">${formerMembers.map(member => alumniProfile(member, papers)).join('')}</div>`;
}
