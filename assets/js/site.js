// Each bilingual pair is [English, Korean]. Keep the source links with their records.
export const title = ['BUFS NLP Lab','부산외대 자연어처리 연구실'];
export const uni = ['Busan University of Foreign Studies','부산외국어대학교'];
export const prof = ['Prof. Pum-Mo Ryu','류법모 교수'];
export const profInterests = ['Information retrieval, Natural language processing', '정보검색, 자연어처리'];
export const intro = ['Our AI research focuses on natural language processing (NLP) and large language models (LLMs).','우리 연구실은 자연어처리(NLP)와 대규모 언어 모델(LLM)을 중심으로 인공지능(AI)을 연구합니다.'];
// Keep parenthesized terms with their Korean particles, even in a narrow column.
export const lead=[intro[0],intro[1].replace(/\S+\([A-Z]+\)[가-힣]+/g,'<span class="term">$&</span>')];
export const links = {
  profile:'https://sites.google.com/site/pummoryu',
  scholar:'https://scholar.google.com/citations?hl=en&user=PIvbDLAAAAAJ',
  faculty:'https://www.bufs.ac.kr/bbs/my/ajax.view.skin.php?bo_table=bufs_professor&wr_id=138',
  school:'https://www.bufs.ac.kr/',
  map:'https://oiaglobal.bufs.ac.kr/map',
  papers:'https://sites.google.com/site/pummoryu/publication/domesticconference',
  email:'mailto:pmryu'+String.fromCharCode(64)+'bufs.ac.kr'
};
export const pages = {
 home:['Home','홈'],professor:['Professor','지도교수'],members:['Members','현 구성원'],alumni:['Alumni','졸업생'],
 publications:['Publications','논문'],projects:['Projects','연구 과제'],gallery:['Gallery','갤러리'],contact:['Contact','연락처']
};
export const people=['professor','members','alumni'];
export const authors={r:['Pum-Mo Ryu','류법모']};
