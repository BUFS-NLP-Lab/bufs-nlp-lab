# BUFS NLP Lab · 부산외대 자연어처리 연구실

[Live site · 홈페이지](https://bufs-nlp-lab.github.io/bufs-nlp-lab/)  ·  [Editing guide with examples · 수정 방법과 예시](docs/editing.md)

## Update the website · 홈페이지 수정

All routine text updates are in [data](data). Use the edit links below to open GitHub’s editor. Photo files are in [images](images).

일반적인 내용은 [data](data)에서 수정할 수 있습니다. 아래 수정 링크를 누르면 GitHub 편집기가 열립니다. 사진은 [images](images)에 있습니다.

| Content · 항목 | File · 파일 | Edit · 수정 | Guide · 안내 |
| --- | --- | --- | --- |
| Homepage, lab name and links · 연구실 소개와 링크 | [site.json](data/site.json) | [Edit · 수정](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/site.json) | [Home](docs/editing.md#site) |
| Professor · 지도교수 | [professor.json](data/professor.json) | [Edit · 수정](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/professor.json) | [Profile](docs/editing.md#professor) |
| Contact and shared email · 연락처 및 공용 이메일 | [contact.json](data/contact.json) | [Edit · 수정](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/contact.json) | [Contact](docs/editing.md#contact) |
| Current members · 현 구성원 | [members.json](data/members.json) | [Edit · 수정](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/members.json) | [Profile](docs/editing.md#members) |
| Alumni · 졸업생 | [alumni.json](data/alumni.json) | [Edit · 수정](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/alumni.json) | [Profile](docs/editing.md#alumni) |
| Publications · 논문 | [By year · 연도별](data/publications) | [Year list · 연도 목록](data/publications/years.json) | [Paper](docs/editing.md#publications) |
| News · 연구실 소식 | [news.json](data/news.json) | [Edit · 수정](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/news.json) | [News](docs/editing.md#news) |
| Projects · 연구 과제 | [projects.json](data/projects.json) | [Edit · 수정](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/projects.json) | [Project](docs/editing.md#projects) |
| Gallery · 갤러리 | [gallery.json](data/gallery.json) | [Edit · 수정](https://github.com/BUFS-NLP-Lab/bufs-nlp-lab/edit/main/data/gallery.json) | [Caption](docs/editing.md#gallery) |

[Portraits · 프로필 사진](images/members) · [Gallery photos · 갤러리 사진](images/gallery) · [Campus image and logos · 배경과 로고](docs/editing.md#images)

Edit both language fields and choose **Commit changes**. GitHub Pages publishes updates to `main` automatically. To request review first, commit to a new branch and open a pull request.

영문과 국문을 함께 수정한 뒤 **Commit changes**를 선택하세요. `main`에 반영하면 홈페이지가 자동으로 업데이트됩니다. 검토가 필요하면 새 브랜치에 커밋한 뒤 풀 리퀘스트를 여세요.

## Repository guide · 저장소 구성

| Folder | Purpose · 용도 |
| --- | --- |
| [data](data) | Editable bilingual records · 국문 및 영문 콘텐츠 |
| [images](images) | Campus, portraits and gallery photos · 캠퍼스, 구성원 및 갤러리 사진 |
| [assets](assets) | [Page templates](assets/js/pages), [scripts](assets/js), [styles](assets/css) and [fonts](assets/fonts) · 화면 구성과 디자인 |
| [docs](docs) | [Examples and local preview](docs/editing.md) · 작성 예시와 미리 보기 |
| [tests](tests) | Run `node --test` from the repository root · 콘텐츠 및 링크 검사 |

The site runs directly from [index.html](index.html). Keep `.nojekyll` at the root. No build or package installation is needed.
