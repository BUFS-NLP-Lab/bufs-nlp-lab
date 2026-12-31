import { links } from './site.js';

export const ext=(url,label)=>'<a href="'+url.replaceAll("&","&amp;")+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
export const email='<a href="'+links.email+'">pmryu [at] bufs.ac.kr</a>';
export const go=(hash,name)=>'<a href="#'+hash+'">'+name+'</a>';

// Both translations participate in the same CSS grid track. Only one is
// visible and interactive. No text, including user input, is measured in pixels.
export function pair(en,ko){
 if(en===ko)return en;
 return '<span class="pair"><span lang="en">'+en+'</span><span lang="ko">'+ko+'</span></span>';
}

export function emptyPanel(en,ko){
 return '<div class="page wrap empty-panel"><p>'+pair(en,ko)+'</p></div>';
}
