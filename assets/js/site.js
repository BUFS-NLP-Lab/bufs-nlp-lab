import { bilingual, check, link, member, readJSON, text } from './data.js';

export const pages = {
  home: ['Home', '홈'], professor: ['Professor', '지도교수'], members: ['Members', '현 구성원'],
  alumni: ['Alumni', '졸업생'], publications: ['Publications', '논문'], projects: ['Projects', '연구 과제'],
  gallery: ['Gallery', '갤러리'], contact: ['Contact', '연락처']
};
export const people = ['professor', 'members', 'alumni'];

function site(row) {
  return {
    intro: bilingual(row, 'intro'),
    heading: bilingual(row, 'heading'),
    title: bilingual(row, 'title'),
    university: bilingual(row, 'university'),
    location: bilingual(row, 'location', ''),
    projectsIntro: bilingual(row, 'projects_intro', ''),
    school: link(row.university_url),
    journal: link(row.journal_archive_url),
    conference: link(row.conference_archive_url)
  };
}

function professor(row) {
  const profile = member(row);
  const selected = row.selected_work ?? [];
  check(Array.isArray(selected), 'selected_work must be a list');
  return {
    ...profile,
    heading: [
      profile.name[0] + (row.degree ? ', ' + text(row.degree) : ''),
      profile.name[1] + (row.honorific ? ' ' + text(row.honorific) : '')
    ],
    background: bilingual(row, 'background', ''),
    profile: link(row.profile_url),
    scholar: link(row.scholar_url),
    faculty: link(row.faculty_url),
    selected: selected.map(item => {
      check(/^(publications|projects)\/[a-z0-9-]+$/.test(item.target), 'Invalid selected work target');
      return { title: bilingual(item, 'title'), target: item.target };
    })
  };
}

function contact(row) {
  const address = [row.address_en, row.address_ko].map(lines => {
    check(Array.isArray(lines) && lines.length > 0, 'Enter each address as a list of lines');
    return lines.map(text);
  });
  const email = String(row.email || '').trim().replace(/\s*\[at\]\s*/i, '@');
  check(/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email), 'Invalid contact email');
  const phone = bilingual(row, 'phone');
  check(phone.every(number => /^\+?[0-9 ()-]+$/.test(number) && /\d/.test(number)), 'Invalid phone number');
  return {
    address, email, phone,
    tel: phone[0].replace(/[ ()-]/g, ''),
    office: bilingual(row, 'office'),
    map: link(row.map_url),
    inquiries: bilingual(row, 'inquiries', '')
  };
}

const sections = { site, professor, contact };

// A mistake in one file should leave the other pages available.
export async function loadSite(read = readJSON, onError = console.error) {
  const result = { errors: [] };
  await Promise.all(Object.entries(sections).map(async ([key, parse]) => {
    try {
      result[key] = parse(await read(key + '.json'));
    } catch (error) {
      result.errors.push(key);
      onError(new Error(key + '.json — ' + error.message));
    }
  }));
  return result;
}
