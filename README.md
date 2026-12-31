# BUFS NLP Lab · 부산외대 자연어처리 연구실

[Website · 연구실 홈페이지](https://bufs-nlp-lab.github.io/bufs-nlp-lab/) · [Professor Ryu · 류법모 교수](https://sites.google.com/site/pummoryu)

## Update the site on GitHub · 홈페이지 수정하기

| To change | 수정할 내용 | File |
| --- | --- | --- |
| Current members | 현 구성원 | [members.json](data/members.json) |
| Alumni | 졸업생 | [alumni.json](data/alumni.json) |
| Publications | 논문 | [publications.json](data/publications.json) |
| Projects | 연구 과제 | [projects.json](data/projects.json) |
| Homepage news | 연구실 소식 | [news.json](data/news.json) |
| Gallery | 갤러리 | [gallery.json](data/gallery.json) |

1. Open a file above and click the pencil. Copy an entry inside the outer `[ ]` and edit the copy. Separate entries with a comma. Leave the last entry without a trailing comma.
2. Select **Commit changes**. Choose a new branch, open a pull request and ask a lab member to review the names, links and translations.
3. Merge the pull request into `main`. GitHub Pages publishes the updated files automatically once Pages is enabled. Check both languages on the website.

1. 위 표에서 파일을 선택하고 연필 아이콘을 누르세요. 바깥쪽 `[ ]` 안에서 기존 항목 하나를 복사한 뒤 내용을 수정하세요. 항목 사이에만 쉼표를 넣으세요.
2. **Commit changes**에서 새 브랜치를 만들고 풀 리퀘스트를 여세요. 연구실 동료에게 이름, 링크, 번역 검토를 요청하세요.
3. `main`에 병합하면 GitHub Pages 설정이 완료된 사이트에 변경 사항이 자동으로 반영됩니다. 홈페이지에서 두 언어를 모두 확인하세요.

Use public information and photos approved for publication. Treat the full commit history as public. 공개에 동의한 정보와 사진만 올리세요. 이전 커밋에도 기록이 남습니다.

## Add a member · 구성원 추가

Copy Dave’s entry in [members.json](data/members.json) or adapt this example. Keep Dave first. Add only the new person's paper IDs. Leave `papers` empty if there are none.

[구성원 파일](data/members.json)의 첫 번째 항목은 그대로 두고 아래 예시를 수정해 추가하세요. 본인이 참여한 논문의 `id`만 `papers`에 기입하세요. 논문이 없으면 `[]`로 두세요.

```json
{
  "name_en": "Your name",
  "name_ko": "한글 이름",
  "position_en": "Undergraduate Researcher",
  "position_ko": "학부연구생",
  "research_en": "Describe your current research in one or two sentences.",
  "research_ko": "현재 연구 주제를 한두 문장으로 소개하세요.",
  "photo": "",
  "papers": []
}
```

For a portrait, upload a file to [images/members](images/members) and enter just its filename in `photo`. Move the profile to [alumni.json](data/alumni.json) upon graduation and update the position.

프로필 사진은 [images/members](images/members)에 올리고 `photo`에 파일명만 입력하세요. 졸업할 때는 해당 항목을 [alumni.json](data/alumni.json)으로 옮기고 소속 정보를 수정하세요.

## Add a paper · 논문 추가

Add a record to [publications.json](data/publications.json). Use a unique, stable `id` starting with a lowercase letter and containing only lowercase letters, digits and hyphens. Papers are grouped automatically by year, in file order within each year. For a journal article set `type` to `journal`.

[논문 파일](data/publications.json)에 아래 형식으로 항목을 추가하세요. 영문 소문자로 시작하고 소문자, 숫자, 하이픈만 포함하는 고유한 `id`를 정하세요. 연도별로 자동 분류되고 같은 연도에서는 파일에 적힌 순서대로 표시됩니다. 학술지 논문은 `type`을 `journal`로 설정하세요.

```json
{
  "id": "example-paper-2026",
  "year": 2026,
  "type": "conference",
  "venue": "HCLT",
  "title_en": "English title",
  "title_ko": "한국어 제목",
  "authors_en": ["First Author", "Pum-Mo Ryu"],
  "authors_ko": ["제1저자", "류법모"],
  "url": ""
}
```

Use `title` or `authors` without a language suffix when both versions are identical. Add `event_en`, `event_ko`, `pages`, `volume`, `issue`, `pdf_url` or `award` when applicable. Use an HTTPS link to the paper in `url`. Add the same ID to each relevant profile, for example `"papers": ["example-paper-2026"]`.

두 언어에 같은 제목이나 저자 명단을 사용하면 `title` 또는 `authors`로 한 번만 작성해도 됩니다. 논문 링크는 `url`에 입력하세요. 구성원 프로필에 논문을 표시하려면 같은 `id`를 해당 구성원의 `papers`에 추가하세요.

## News, projects and photos · 소식, 연구 과제, 사진

- News uses `YYYY-MM` and sorts newest first. Use a target like `publications/2026`, `publications/chatbot` or `projects/bootcamp` to link to a year, paper or project. 소식은 최신순으로 표시됩니다. `target`에 연결할 페이지와 연도 또는 항목의 ID를 적으세요.
- Copy an existing project and change its ID, period, title, description, partner and link. 연구 과제는 기존 항목을 복사해 ID, 기간, 제목, 설명, 협력 기관과 링크를 수정하세요.
- Upload approved photos to [images/gallery](images/gallery). Add an entry such as `{"file":"seminar.webp","caption_en":"Lab seminar","caption_ko":"연구실 세미나"}` to [gallery.json](data/gallery.json). 사진을 올린 뒤 파일명과 설명을 추가하세요. 사진이 없으면 `[]`로 두세요.

## Preview and checks · 미리 보기 및 검사

Run these commands from the repository root. The site has no build step or package dependencies. 저장소 최상위 폴더에서 실행하세요. 별도의 빌드나 패키지 설치는 필요하지 않습니다.

```sh
node --test
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/) to load the JSON and JavaScript modules over HTTP. Use Node.js 20 or newer for the content checks. 브라우저에서 위 링크를 열어 확인하세요. 파일을 직접 열면 데이터가 로드되지 않을 수 있습니다.

GitHub Pages uses **Settings → Pages → Deploy from a branch → main → / (root)**. Keep `.nojekyll` in the root directory. The site uses relative asset paths and hash links.

## Sources · 출처

- [BUFS](https://www.bufs.ac.kr/) university mark and [campus photograph via The Eum Wiki](https://wiki.theeum.com/wiki/부산외국어대학교)
- [Conference papers](https://sites.google.com/site/pummoryu/publication/domesticconference), [journal articles](https://sites.google.com/site/pummoryu/publication/domesticjournal) and [projects](https://sites.google.com/site/pummoryu/projects)
- Local font subsets of Lato, Lora and Noto CJK. See the [font licenses](fonts).
