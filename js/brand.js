/* Shared CSBS – 5th Sem brand identity component. */
const CSBS_BRAND={
 name:'CSBS – 5th Sem',
 short:'CSBS',
 semester:'5th Sem',
 semesterUpper:'5TH SEM',
 fullName:'Computer Science & Business Systems',
 designation:'Semester V',
 descriptor:'Academic Workspace',
 assets:{
  horizontal:'assets/brand/wordmark-horizontal.svg',
  stacked:'assets/brand/wordmark-stacked.svg',
  compact:'assets/brand/brand-compact.svg',
  favicon:'assets/brand/favicon.svg',
  og:'assets/brand/og-image.png'
 }
};

function renderBrand(variant='horizontal'){
 if(variant==='stacked'){
  return `<div class="csbs-brand csbs-brand-stacked" aria-label="${CSBS_BRAND.name}">
   <span class="csbs-word-main">${CSBS_BRAND.short}</span>
   <span class="csbs-word-sub">${CSBS_BRAND.semesterUpper}</span>
   <span class="csbs-brand-line" aria-hidden="true"></span>
  </div>`;
 }
 if(variant==='compact'){
  return `<span class="csbs-brand csbs-brand-compact" aria-label="${CSBS_BRAND.name}"><b>${CSBS_BRAND.short}</b><small>${CSBS_BRAND.semester}</small></span>`;
 }
 if(variant==='text'){
  return `<span class="csbs-brand csbs-brand-text">${CSBS_BRAND.short} <span class="csbs-grad">– ${CSBS_BRAND.semester}</span></span>`;
 }
 return `<div class="csbs-brand csbs-brand-horizontal" aria-label="${CSBS_BRAND.name}">
  <span class="csbs-word-main">${CSBS_BRAND.short}</span> <span class="csbs-grad">– ${CSBS_BRAND.semester}</span>
 </div>`;
}
