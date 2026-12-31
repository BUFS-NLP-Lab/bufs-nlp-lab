# Editing guide · 홈페이지 수정 가이드

[Back to the repository guide · 저장소 안내](../README.md)

## Update the site on GitHub · 홈페이지 수정하기

| Content | 항목 | File · 파일 | Example · 예시 |
| --- | --- | --- | --- |
| Homepage and links | 연구실 소개 및 링크 | [site.json](../data/site.json) | [Fields](#site) |
| Professor | 지도교수 | [professor.json](../data/professor.json) | [Fields](#professor) |
| Contact | 연락처 | [contact.json](../data/contact.json) | [Fields](#contact) |
| Campus photo and logos | 배경 및 로고 | [images](../images) | [Files](#images) |
| Current members | 현 구성원 | [members.json](../data/members.json) | [JSON](#members) |
| Alumni | 졸업생 | [alumni.json](../data/alumni.json) | [JSON](#alumni) |
| Publications | 논문 | [Publications by year · 연도별 논문](../data/publications) | [JSON](#publications) |
| Projects | 연구 과제 | [projects.json](../data/projects.json) | [JSON](#projects) |
| Homepage news | 연구실 소식 | [news.json](../data/news.json) | [JSON](#news) |
| Gallery | 갤러리 | [gallery.json](../data/gallery.json) | [JSON](#gallery) |
| Site design | 디자인 | [Styles](../assets/css) | [CSS](#styles) |

1. Open the file and click the pencil. Edit the text inside the quotes. Match each `_en` field with its `_ko` translation. Keep the field names and punctuation intact.
2. For a new list entry, copy an example inside the outer `[ ]`. Put a comma between entries and leave the last entry without a trailing comma. For the homepage, professor and contact files, edit the existing fields directly.
3. Select **Commit changes**. Changes to `main` go live automatically. Check English and Korean after deployment. For review, use a new branch and open a pull request.

1. 파일을 열고 연필 아이콘을 누르세요. 따옴표 안의 내용을 수정하세요. `_en`은 영어, `_ko`는 한국어입니다. 필드명과 문장 바깥의 기호는 그대로 유지하세요.
2. 목록에 새 항목을 추가할 때는 바깥쪽 `[ ]` 안에 예시를 붙여 넣으세요. 항목 사이에만 쉼표를 넣으세요. 연구실 소개, 지도교수, 연락처 파일은 기존 값을 직접 바꾸면 됩니다.
3. **Commit changes**를 선택하세요. `main`에 반영하면 홈페이지가 자동으로 업데이트됩니다. 배포 후 한국어와 영어 화면을 확인하세요. 사전 검토가 필요하면 새 브랜치에서 풀 리퀘스트를 여세요.

Only publish approved information and photos. The full commit history is public. 공개에 동의한 정보와 사진만 올리세요. 이전 커밋도 공개됩니다.

<a id="site"></a>

## Homepage and links · 연구실 소개 및 링크

[Edit site.json](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/site.json) · [View the homepage](https://bufs-nlp-lab.github.io/bufs-nlp-lab/)

| Change · 수정할 내용 | Fields · 필드 |
| --- | --- |
| Homepage description and search text · 첫 화면 소개와 검색 문구 | `intro_en`, `intro_ko` |
| Main heading · 첫 화면 제목 | `heading_en`, `heading_ko` |
| Lab name in the header, tab and footer · 상단, 탭, 하단 연구실명 | `title_en`, `title_ko` |
| University name, website and footer location · 학교명, 홈페이지, 하단 위치 | `university_en`, `university_ko`, `university_url`, `location_en`, `location_ko` |
| Projects introduction · 연구 과제 소개 | `projects_intro_en`, `projects_intro_ko` |
| Publication archives · 논문 목록 링크 | `journal_archive_url`, `conference_archive_url` |

The navigation bar uses the short English name in both languages. The full Korean name appears in the Korean tab title and footer. The initial title and description for clients without JavaScript are in [index.html](../index.html).

상단 메뉴에는 영문 약칭이 표시되며 한국어 화면의 탭 제목과 하단에는 국문 이름이 표시됩니다. 자바스크립트가 실행되지 않을 때 쓰이는 기본 제목과 설명은 [index.html](../index.html)에 있습니다.

<a id="professor"></a>

## Professor · 지도교수

[Edit professor.json](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/professor.json) · [Portraits](../images/members)

Use the name without a title in `name_en` and `name_ko`. The profile adds `degree` and `honorific`. The same name appears on Contact and highlights matching authors in Publications. Set `photo` to the filename only. Keep the two interest lists in the same order. For each `selected_work` link use a publication year, paper ID or project ID, such as `publications/2026` or `projects/mapping`. An empty list hides the section.

`name_en`과 `name_ko`에는 성명만 입력하세요. 교수 소개에는 `degree`와 `honorific`이 추가됩니다. 연락처와 논문 저자 강조에도 같은 이름이 쓰입니다. `photo`에는 파일명만 입력하세요. 관심 연구 분야의 한영 순서를 맞추세요. `selected_work`의 링크에는 `publications/2026`, `projects/mapping`처럼 연도나 논문 및 과제 ID를 사용하세요. 빈 목록은 표시되지 않습니다.

<a id="contact"></a>

## Contact · 연락처

[Edit contact.json](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/contact.json)

Change `email` once for both Professor and Contact. Use `name [at] example.org`. The site creates the email link. Use the international number in `phone_en` for the call link and the domestic format in `phone_ko`. Enter each address line as a separate string. The university name is added automatically from [site.json](../data/site.json). Use `office_en` and `office_ko` for the room, `map_url` for the campus map and `inquiries_en` and `inquiries_ko` for the inquiry text.

`email`에 `name [at] example.org` 형식으로 입력하면 교수 소개와 연락처에 함께 반영됩니다. 전화 연결에는 국제번호인 `phone_en`을 사용하며 `phone_ko`에는 국내 표기를 입력하세요. 주소는 한 줄씩 나누어 입력하세요. 학교명은 [site.json](../data/site.json)에서 자동으로 가져옵니다. 연구실 호수는 `office_en`과 `office_ko`, 캠퍼스 지도는 `map_url`, 문의 안내는 `inquiries_en`과 `inquiries_ko`에서 바꾸세요.

<a id="images"></a>

## Campus photo and logos · 배경 및 로고

Replace the image under the same filename to keep the existing links. 파일명과 형식을 유지하고 이미지만 교체하면 기존 링크가 유지됩니다.

| Image · 이미지 | File · 파일 |
| --- | --- |
| Campus banner · 학교 배경 | [campus.webp](../images/campus.webp) |
| Header and footer · 상단 및 하단 로고 | [bufs-mark.png](../images/bufs-mark.png) |
| Browser tab · 브라우저 탭 아이콘 | [bufs-icon.png](../images/bufs-icon.png) (114 × 114) |

<a id="members"></a>

## Current members · 현 구성원

[members.json](../data/members.json)

```json
{
  "name_en": "Your name",
  "name_ko": "한글 이름",
  "position_en": "Undergraduate Intern",
  "position_ko": "학부 인턴",
  "interests_en": [
    "Natural language processing",
    "Machine translation"
  ],
  "interests_ko": [
    "자연어처리",
    "기계 번역"
  ],
  "photo": "",
  "email": ""
}
```

Groups follow the order of the first member in each role. Use `Ph.D. Student` / `박사과정` or `Undergraduate Intern` / `학부 인턴` to join an existing group. Add one topic per line to `interests_en` and its translation in the same position in `interests_ko`. Leave both lists empty (`[]`) to hide the section. Use `interests` alone for topics that read the same in both languages.

각 그룹의 첫 구성원이 파일에 등장하는 순서대로 그룹이 표시됩니다. 기존 그룹에 추가할 때는 영문과 국문 직위를 모두 기존 표기와 맞추세요. `interests_en`과 `interests_ko`에 관심 연구 분야를 같은 순서로 한 줄에 하나씩 적으세요. 두 목록을 모두 `[]`로 두면 이 항목은 표시되지 않습니다. 영문과 국문이 같으면 `interests`만 사용해도 됩니다.

Profiles with the same position appear together. Each entry shows the member’s name and interests in the selected language. The directory omits biographies and paper lists. Papers remain on the [Publications page](https://bufs-nlp-lab.github.io/bufs-nlp-lab/#publications).

직위가 같은 구성원은 한 그룹으로 표시됩니다. 선택한 언어로 이름과 관심 연구 분야가 표시됩니다. 구성원 목록에서는 연구 소개와 논문 목록을 생략하며 논문은 [논문 페이지](https://bufs-nlp-lab.github.io/bufs-nlp-lab/#publications)에서 확인할 수 있습니다.

Photos and email addresses are optional. A profile without a photo shows initials over the BUFS campus image. Upload an approved portrait to [images/members](../images/members) and enter its filename in `photo`. Only add an address approved for public display, using the format `name [at] example.org`. The repository is public.

사진과 이메일은 선택 사항입니다. 사진이 없으면 부산외대 캠퍼스 이미지를 배경으로 영문 이름의 이니셜을 표시합니다. 공개 동의를 받은 사진을 [images/members](../images/members)에 올리고 `photo`에 파일명을 적으세요. 저장소는 공개되어 있으므로 공개에 동의한 이메일만 `name [at] example.org` 형식으로 입력하세요.

<a id="alumni"></a>

## Alumni · 졸업생

[alumni.json](../data/alumni.json)

```json
{
  "name_en": "Your name",
  "name_ko": "한글 이름",
  "position_en": "Graduate, Class of 2026",
  "position_ko": "2026년 졸업",
  "interests_en": [
    "Natural language processing",
    "Machine translation"
  ],
  "interests_ko": [
    "자연어처리",
    "기계 번역"
  ],
  "research_en": "",
  "research_ko": "",
  "photo": "",
  "papers": []
}
```

Move the existing profile from `members.json` to `alumni.json` in the same change. Update the position and retain the member’s research details and paper IDs.

졸업한 구성원의 프로필을 `members.json`에서 `alumni.json`으로 옮기고 두 파일을 함께 반영하세요. 직위는 졸업 정보로 바꾸고 연구 소개와 논문 목록은 유지하세요.

<a id="publications"></a>

## Publications · 논문

Open the file for the publication year, for example [2026.json](../data/publications/2026.json). Add the paper inside its array. For the first paper of a new year, create `data/publications/YYYY.json` with an array containing the paper. Add the year as a number in [years.json](../data/publications/years.json), once. The paper’s `year` must match the filename. Keep the paper ID unchanged when moving an entry.

논문 발표 연도에 해당하는 파일에 항목을 추가하세요. 새 연도라면 `data/publications/YYYY.json`을 만들고 첫 논문을 배열에 넣으세요. [years.json](../data/publications/years.json)에 해당 연도를 숫자로 한 번만 추가하세요. 논문의 `year`와 파일의 연도가 같아야 합니다. 논문을 옮길 때는 기존 ID를 유지하세요.

[Publications by year · 연도별 논문](../data/publications)

```json
{
  "id": "example-paper-2026",
  "year": 2026,
  "type": "conference",
  "venue": "HCLT",
  "title_en": "English title",
  "title_ko": "한국어 제목",
  "authors_en": [
    "First Author",
    "Pum-Mo Ryu"
  ],
  "authors_ko": [
    "제1저자",
    "류법모"
  ],
  "event_en": "Conference name",
  "event_ko": "학술대회명",
  "date_en": "October 2026",
  "date_ko": "2026년 10월",
  "pages": "",
  "url": "",
  "summary_en": "",
  "summary_ko": ""
}
```

Use `venue_ko` for a Korean venue label if it differs from `venue`. 학술지나 학술대회 명칭의 한국어 표기가 다르면 `venue_ko`에 입력하세요.

Use a unique, stable `id` beginning with a lowercase letter and containing only lowercase letters, numbers and hyphens. The site groups papers by year and keeps the file order within each year. Choose `conference` or `journal`. For a journal, add `volume` and `issue` when available.

영문 소문자로 시작하고 소문자, 숫자, 하이픈만 포함하는 고유한 `id`를 사용하세요. 논문은 연도별로 분류되며 같은 연도 안에서는 파일에 적힌 순서대로 표시됩니다. 학술대회 논문은 `conference`, 학술지 논문은 `journal`로 지정하세요. 학술지의 권과 호는 `volume`과 `issue`에 적으세요.

If both languages share a title or author list, use `title` or `authors` once. Add the paper link in `url`, a direct PDF link in `pdf_url`, and `"award": true` for an Outstanding Paper Award.

제목이나 저자 명단이 두 언어에서 같으면 `title` 또는 `authors`로 한 번만 작성하세요. 논문 링크는 `url`, PDF 링크는 `pdf_url`에 입력하세요. 우수논문상 수상작에는 `"award": true`를 추가하세요.

<a id="projects"></a>

## Projects · 연구 과제

[projects.json](../data/projects.json)

```json
{
  "id": "example-project",
  "period": "2026.03 – 2026.12",
  "title_en": "Project title",
  "title_ko": "연구 과제명",
  "description_en": "Describe the project.",
  "description_ko": "과제 내용을 소개하세요.",
  "partner_en": "Partner organization",
  "partner_ko": "협력 기관",
  "url": "",
  "url_type": "project"
}
```

Use the same ID rules as for papers. Use `"url_type": "news"` if the link goes to university news. Leave the URL empty if there is no public link.

논문과 같은 규칙으로 과제 ID를 작성하세요. 학교 소식으로 연결되면 `"url_type": "news"`로 설정하세요. 공개 링크가 없으면 `url`을 비워 두세요.

<a id="news"></a>

## Homepage news · 연구실 소식

[news.json](../data/news.json)

```json
{
  "date": "2026-10",
  "title_en": "Two papers at HCLT 2026",
  "title_ko": "HCLT 2026 논문 2편 발표",
  "text_en": "explore Korean handwriting recognition.",
  "text_ko": "— 한국어 필기체 인식 연구를 소개했습니다.",
  "target": "publications/2026"
}
```

Use `YYYY-MM`. The newest entry appears first. The site places the title and text on the same line. Use `target` for a year, paper ID or project ID, such as `publications/2026`, `publications/chatbot` or `projects/bootcamp`. Leave it empty for plain text.

날짜는 `YYYY-MM` 형식이며 최신순으로 표시됩니다. 제목과 본문은 이어서 표시됩니다. `target`에는 연도별 논문 목록이나 개별 논문, 과제의 경로를 입력하세요. 링크가 필요 없으면 비워 두세요.

<a id="gallery"></a>

## Gallery · 갤러리

[gallery.json](../data/gallery.json)

```json
{
  "file": "seminar.webp",
  "caption_en": "Lab seminar",
  "caption_ko": "연구실 세미나"
}
```

Upload approved photos to [images/gallery](../images/gallery) and enter the exact filename in `file`. Photos and portraits support JPG, PNG, WebP and AVIF. Use letters A–Z, numbers, hyphens and underscores in the filename before the extension.

공개 동의를 받은 사진을 [images/gallery](../images/gallery)에 올리고 `file`에 확장자를 포함한 파일명을 정확히 적으세요. 갤러리와 프로필에는 JPG, PNG, WebP, AVIF 형식을 사용할 수 있습니다. 확장자 앞에는 영문자, 숫자, 하이픈, 밑줄만 사용하세요.

<a id="styles"></a>

## Site design · 디자인

Edit the relevant file in [assets/css](../assets/css). Keep the stylesheet order in [index.html](../index.html) so the same rules take precedence. Page templates are in [assets/js/pages](../assets/js/pages). Shared names, links and the homepage introduction are in [site.json](../data/site.json).

[assets/css](../assets/css)에서 수정할 항목에 맞는 파일을 선택하세요. 기존 스타일 적용 순서를 유지하려면 [index.html](../index.html)에서 스타일시트 순서를 바꾸지 마세요. 페이지별 화면 구성은 [assets/js/pages](../assets/js/pages), 공통 명칭과 링크, 연구실 소개는 [site.json](../data/site.json)에 있습니다.

| Files · 파일 | Scope · 항목 |
| --- | --- |
| [base.css](../assets/css/base.css), [theme.css](../assets/css/theme.css) | Fonts, palette and campus banner · 글꼴, 색상, 캠퍼스 배경 |
| [navigation.css](../assets/css/navigation.css), [layout.css](../assets/css/layout.css) | Menus, page layout and search · 메뉴, 화면 구성, 검색 |
| [people.css](../assets/css/people.css), [media.css](../assets/css/media.css) | Profiles and photos · 구성원과 사진 |
| [publications.css](../assets/css/publications.css) | Years, filters and counts · 논문 연도, 필터, 편수 |
| [responsive.css](../assets/css/responsive.css), [bilingual.css](../assets/css/bilingual.css) | Small screens and language switching · 반응형 화면과 언어 전환 |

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
- [BUFS square icon](https://enter.bufs.ac.kr/data/logo/favorite_mobile.png) for browser tabs · [탭 아이콘](../images/bufs-icon.png)
- [Conference papers](https://sites.google.com/site/pummoryu/publication/domesticconference), [journal articles](https://sites.google.com/site/pummoryu/publication/domesticjournal) and [projects](https://sites.google.com/site/pummoryu/projects)
- Local font subsets of Lato, Lora and Noto CJK. See the [font licenses](../assets/fonts).
