# BUFS NLP Lab · 부산외대 자연어처리 연구실

[Live site · 홈페이지](https://bufs-nlp-lab.github.io/bufs-nlp-lab/)  ·  [Editing guide with examples · 수정 방법과 예시](docs/editing.md)

## Update the website · 홈페이지 수정

| Content · 항목 | Where to edit · 수정 위치 | Example · 예시 |
| --- | --- | --- |
| Current members · 현 구성원 | [members.json](data/members.json) · [Portraits](images/members) | [Profile](docs/editing.md#members) |
| Alumni · 졸업생 | [alumni.json](data/alumni.json) | [Profile](docs/editing.md#alumni) |
| Publications · 논문 | [Browse by year](data/publications) · [Year list](data/publications/years.json) | [Paper](docs/editing.md#publications) |
| News · 연구실 소식 | [news.json](data/news.json) | [News](docs/editing.md#news) |
| Projects · 연구 과제 | [projects.json](data/projects.json) | [Project](docs/editing.md#projects) |
| Gallery · 갤러리 | [gallery.json](data/gallery.json) · [Photos](images/gallery) | [Caption](docs/editing.md#gallery) |
| Professor · 지도교수 | [Profile](assets/js/pages/professor.js) · [Interests and links](assets/js/site.js) | [Portrait](images/members/pum-mo-ryu.webp) |

Open a file, click the pencil and choose **Commit changes** when ready. GitHub Pages publishes changes to `main` automatically. For review, commit to a new branch and open a pull request.

파일을 열고 연필 아이콘을 눌러 수정한 뒤 **Commit changes**를 선택하세요. `main`에 반영하면 홈페이지가 자동으로 업데이트됩니다. 검토가 필요하면 새 브랜치에 커밋한 뒤 풀 리퀘스트를 여세요.

## Repository guide · 저장소 구성

| Folder | Purpose · 용도 |
| --- | --- |
| [data](data) | Editable bilingual records · 국문 및 영문 콘텐츠 |
| [images](images) | Campus, portraits and gallery photos · 캠퍼스, 구성원 및 갤러리 사진 |
| [assets](assets) | [Page templates](assets/js/pages), [scripts](assets/js), [styles](assets/css) and [fonts](assets/fonts) · 화면 구성과 디자인 |
| [docs](docs) | [Examples and local preview](docs/editing.md) · 작성 예시와 미리 보기 |
| [tests](tests) | Run `node --test` from the repository root · 콘텐츠 및 링크 검사 |

The site runs directly from [index.html](index.html). Keep `.nojekyll` at the root. No build or package installation is needed.
