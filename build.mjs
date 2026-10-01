import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root=path.dirname(fileURLToPath(import.meta.url));
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const script=read('app.js'),locales=read('locales.js'),english=read('english.js'),css=read('style.css'),html=read('index.html');
function makeContext(language){
 const element=()=>({innerHTML:'',attributes:{},addEventListener(){},scrollIntoView(){},focus(){},setAttribute(k,v){this.attributes[k]=v;}});
 const nodes=Object.fromEntries(['main','chapter','skip-link','tagline','site-footer','language-nav'].map(id=>[id,element()]));
 const logo={alt:''},brand={...element(),href:'',querySelector:()=>logo},description={content:''};
 const context=vm.createContext({
  document:{documentElement:{lang:language},title:'',getElementById:id=>nodes[id],querySelector:s=>s==='.brand'?brand:description},
  location:{hash:''},window:{addEventListener(){}}
 });
 vm.runInContext(english,context);
 vm.runInContext(locales,context);
 vm.runInContext(script,context);
 return {context,nodes,brand,logo,description};
}
for(const defaultLang of ['ko','zh-CN','en']){
 const {context,nodes,logo}=makeContext(defaultLang);
 assert.equal(context.document.documentElement.lang,defaultLang);
 for(const language of ['zh','en','ko','en','zh','ko']){
  for(const key of ['seongsan','gujwa','halla','invalid']){
   context.location.hash='#'+language+'/menu/'+key;
   vm.runInContext('route()',context);
   const content=nodes.main.innerHTML;
   for(const section of ['opening','menu-story','ingredient-stories','plate-map','hands','tasting','recipe'])assert.ok(content.includes('class="'+section+'"'));
   assert.equal((content.match(/aria-current="page"/g)||[]).length,1);
   assert.equal((content.match(/<li>/g)||[]).length,4);
   assert.equal((content.match(/class="ingredient-story"/g)||[]).length,3);
   assert.ok(!/인텐션|Higgsfield|생성/.test(content));
   const actualKey=key==='invalid'?'seongsan':key;
   assert.ok(nodes['language-nav'].innerHTML.includes('#ko/menu/'+actualKey));
   assert.ok(nodes['language-nav'].innerHTML.includes('#zh/menu/'+actualKey));
   assert.equal(context.document.documentElement.lang,language==='zh'?'zh-CN':language);
   assert.ok(nodes['language-nav'].innerHTML.includes('#en/menu/'+actualKey));
   if(language!=='ko'){
    const missed=content.match(/[가-힣]+/g);
    assert.equal(missed,null,'Untranslated Korean: '+JSON.stringify(missed));
    assert.ok(nodes['tagline'].innerHTML.includes(language==='en'?'Jeju':'济州'));
    assert.ok(!/[가-힣]/.test(logo.alt));
    assert.ok(!/halla-recipe|recipe-download|180°C|25 minutes|25分钟|3 eggs|3个鸡蛋/.test(content));
   }else{
    assert.ok(content.includes('한라의 숲'));
    assert.ok(nodes['tagline'].innerHTML.includes('제주'));
   }
   if(actualKey==='seongsan')for(const asset of ['jeju.jpg','buckwheat.jpg','tea-field.png','seongsan.jpg'])assert.ok(content.includes('src="assets/'+asset+'"'));
  }
 }
 context.location.hash='#menu/gujwa';
 vm.runInContext('route()',context);
 assert.equal(context.document.documentElement.lang,defaultLang,'Legacy links preserve entry language');
}
assert.ok(html.includes('name="viewport" content="width=device-width,initial-scale=1"'));
assert.ok(css.includes('@media(max-width:700px)'));
assert.ok(css.includes('.menu-nav a{min-height:44px}'));
assert.ok(!/생성|Higgsfield/.test(html));
const mime={'.png':'image/png','.jpg':'image/jpeg','.pdf':'application/pdf','.ttf':'font/ttf','.woff':'font/woff'};
const cache=new Map();
const embed=text=>text.replace(/assets\/[A-Za-z0-9._-]+/g,asset=>{
 if(!cache.has(asset)){
  const data=fs.readFileSync(path.join(root,asset));
  assert.ok(data.length,'Empty asset: '+asset);
  cache.set(asset,'data:'+mime[path.extname(asset)]+';base64,'+data.toString('base64'));
 }
 return cache.get(asset);
});
for(const lang of ['ko','zh','en']){
 const {context,nodes}=makeContext(lang==='zh'?'zh-CN':lang);
 let template=lang!=='ko'?vm.runInContext('translatePage('+JSON.stringify(html)+',undefined,'+JSON.stringify(lang)+')',context):html;
 template=template.replace('<html lang="ko">','<html lang="'+(lang==='zh'?'zh-CN':lang)+'">');
 template=template.replace('<main id="main" tabindex="-1"></main>',()=>'<main id="main" tabindex="-1">'+nodes.main.innerHTML+'</main>');
 template=template.replace(/<nav id="language-nav"[^>]*>[\s\S]*?<\/nav>/,()=>'<nav id="language-nav" aria-label="'+(lang==='zh'?'选择语言':lang==='en'?'Choose language':'언어 선택')+'">'+nodes['language-nav'].innerHTML+'</nav>');
 template=template.replace(/<title>[^<]*<\/title>/,()=>'<title>'+context.document.title+'</title>');
 if(lang!=='ko')fs.writeFileSync(path.join(root,lang+'.html'),template);
 if(process.argv.includes('--web'))continue;
 const output=embed(template)
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+embed(css)+'</style>')
  .replace('<script src="english.js" defer></script>','')
  .replace('<script src="locales.js" defer></script>','')
  .replace('<script src="app.js" defer></script>','')
  .replace('</body>',()=>'<script>'+embed(english)+'\n'+embed(locales)+'\n'+embed(script)+'</script></body>');
 assert.ok(!output.includes('assets/'));
 fs.writeFileSync(path.resolve(root,lang==='ko'?'../tamra-table-preview.html':'../tamra-table-'+lang+'-preview.html'),output);
 if(lang==='ko'&&process.argv.includes('--canva')){
  const staticLayout=output.replace(/<script>[\s\S]*?<\/script>/g,'');
  assert.ok(Buffer.byteLength(staticLayout)<10000000,'Canva import must remain under 10 MB');
  fs.writeFileSync(path.resolve(root,'../tamna-canva-layout.html'),staticLayout);
 }
}
console.log('PASS: Korean/Chinese/English routes, language switches, translated copy, four class steps, recipe exposure removal and web entry pages.');

