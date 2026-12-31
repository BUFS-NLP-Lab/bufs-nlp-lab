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
