// JSON is plain text. Only the site templates may contain markup.
function check(condition, message) {
  if (!condition) throw new Error(message);
}

function text(value) {
  check(typeof value === 'string' || typeof value === 'number', 'Expected plain text');
  return String(value).trim().replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function bilingual(row, key, fallback) {
  const shared = row[key] || row[key + '_en'] || row[key + '_ko'] || fallback;
  check(shared !== undefined, 'Missing ' + key);
  return [row[key + '_en'] || shared, row[key + '_ko'] || shared].map(text);
}

function link(value) {
  if (!value) return '';
  const url = new URL(value);
  check(['https:', 'http:'].includes(url.protocol) && !url.username && !url.password,
    'Use an HTTP or HTTPS link without credentials');
  return url.href;
}

function slug(value) {
  check(typeof value === 'string' && /^[a-z][a-z0-9-]*$/.test(value), 'Invalid ID');
  return value;
}

function image(filename, folder) {
  check(typeof filename === 'string' && /^[a-z0-9_-]+\.(jpe?g|png|webp|avif)$/i.test(filename),
    'Use just the image filename, for example lab-day.webp');
  return './images/' + folder + '/' + filename;
}

function researchInterests(row) {
  const shared = row.interests ?? row.interests_en ?? row.interests_ko ?? [];
  const en = row.interests_en ?? shared;
  const ko = row.interests_ko ?? shared;
  for (const list of [en, ko]) {
    check(Array.isArray(list) && list.every(topic => typeof topic === 'string' && topic.trim()),
      'Use an array of non-empty research interests');
  }
  check(en.length === ko.length, 'Match each English research interest with a Korean one');
  return en.map((topic, index) => [text(topic), text(ko[index])]);
}

function member(row) {
  const papers = row.papers ?? [];
  check(Array.isArray(papers), 'papers must be an array of IDs');
  return {
    name: bilingual(row, 'name'),
    role: bilingual(row, 'position'),
    interests: researchInterests(row),
    email: text(row.email || '').replace(/\s*(?:@|\[at\])\s*/i, ' [at] '),
    research: bilingual(row, 'research', ''),
    photo: row.photo ? image(row.photo, 'members') : '',
    papers: papers.map(slug)
  };
}

function publication(row) {
  const kind = row.url_type || 'record';
  check(['program', 'pdf', 'materials', 'record', 'proceedings'].includes(kind), 'Invalid url_type');
  check(['journal', 'conference'].includes(row.type), 'Invalid publication type');
  check(Number.isInteger(row.year) && row.year >= 1000 && row.year <= 9999, 'Use a four-digit year');
  check(row.venue, 'Missing venue');
  const common = row.authors || row.authors_en || row.authors_ko;
  const names = [row.authors_en || common, row.authors_ko || common].map(list => {
    check(Array.isArray(list) && list.length && list.every(n => typeof n === 'string' && n.trim()),
      'Use an array of author names');
    return list.map(text);
  });
  check(names[0].length === names[1].length, 'Check both author lists');
  const summary = bilingual(row, 'summary', '');
  return {
    id: slug(row.id),
    year: row.year,
    journal: row.type === 'journal',
    venue: text(row.venue),
    name: bilingual(row, 'title'),
    names,
    meeting: bilingual(row, 'event', row.venue),
    dates: bilingual(row, 'date', row.year),
    location: bilingual(row, 'location', ''),
    pp: text(row.pages || ''),
    volume: text(row.volume || ''),
    issue: text(row.issue || ''),
    award: row.award === true,
    candidate: row.kci_candidate === true,
    url: link(row.url),
    kind,
    link: link(row.venue_url),
    file: link(row.pdf_url),
    translated: row.show_original === true,
    about: summary[0] ? summary : null
  };
}

function project(row) {
  return {
    id: slug(row.id),
    when: text(row.period),
    name: bilingual(row, 'title'),
    about: bilingual(row, 'description'),
    partner: bilingual(row, 'partner', ''),
    url: link(row.url),
    isNews: row.url_type === 'news'
  };
}

function story(row) {
  check(/^\d{4}-(0[1-9]|1[0-2])$/.test(row.date), 'Use YYYY-MM for dates');
  check(!row.target || /^(home|professor|members|alumni|gallery|contact|(?:projects|publications)(?:\/[a-z0-9-]+)?)$/.test(row.target),
    'Expected a page or an internal project or publication target');
  const [en, ko] = bilingual(row, 'text', '');
  return {
    date: row.date,
    target: row.target || '',
    title: bilingual(row, 'title'),
    body: [' ' + en, (/^(가|이|을|를|은|는) /.test(ko) ? '' : ' ') + ko]
  };
}

const parsers = {
  members: member,
  alumni: member,
  publications: publication,
  projects: project,
  news: story,
  gallery: row => ({ src: image(row.file, 'gallery'), caption: bilingual(row, 'caption') })
};
export const collections = Object.keys(parsers);

export function parseCollection(key, rows, onError = error => { throw error; }) {
  check(Array.isArray(rows), key + '.json must contain an array');
  const ids = new Set();
  const records = [];
  rows.forEach((row, i) => {
    try {
      const record = parsers[key](row);
      if (record.id) {
        check(!ids.has(record.id), 'Duplicate ID ' + record.id);
        ids.add(record.id);
      }
      records.push(record);
    } catch (error) {
      onError(new Error(key + '.json, entry ' + (i + 1) + ' — ' + error.message));
    }
  });
  if (key === 'publications') records.sort((a, b) => b.year - a.year);
  if (key === 'news') records.sort((a, b) => b.date.localeCompare(a.date));
  return records;
}

// A typo in a single record should leave the rest of the website usable.
export async function loadData() {
  const errors = new Set();
  const data = {};
  await Promise.all(collections.map(async key => {
    function report(error) {
      errors.add(key);
      console.error(error);
    }
    try {
      const response = await fetch(new URL('../data/' + key + '.json', import.meta.url));
      if (!response.ok) throw new Error(key + '.json returned HTTP ' + response.status);
      data[key] = parseCollection(key, await response.json(), report);
    } catch (error) {
      report(error);
      data[key] = [];
    }
  }));
  return { ...data, errors: [...errors] };
}
