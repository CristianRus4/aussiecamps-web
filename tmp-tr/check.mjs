// node tmp-tr/check.mjs <locale> [slug ...]  checks tmp-tr/out/<locale>/<slug>.json against tmp-tr/en/<slug>.json
import fs from "node:fs";
const dir=new URL("./",import.meta.url), [loc,...want]=process.argv.slice(2);
const slugs=want.length?want:fs.readdirSync(new URL("en/",dir)).map(f=>f.replace(".json",""));
const links=t=>[...t.matchAll(/<a data-(guide|sister)="([^"]+)">/g)].map(m=>m[1]+m[2]).sort().join();
const tags=t=>(t.match(/<\/?a\b/g)??[]).length, n=(t,w)=>t.split(w).length-1;
const west=t=>t.replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[０-９]/g,d=>String.fromCharCode(d.charCodeAt(0)-0xfee0));
const nums=t=>[...west(t).matchAll(/\d[\d.,\u00a0\u202f' ]*\d|\d/g)].map(m=>m[0].replace(/\D/g,""));
let bad=0;const say=(s,k,m)=>{bad++;console.log(`${loc}/${s} ${k}: ${m}`)};
for(const s of slugs){
 const en=JSON.parse(fs.readFileSync(new URL(`en/${s}.json`,dir))); let tr;
 try{tr=JSON.parse(fs.readFileSync(new URL(`out/${loc}/${s}.json`,dir)))}catch(e){say(s,"file",e.message);continue}
 for(const k in tr)if(!(k in en))say(s,k,"not a key of the English file");
 let same=0;
 for(const k in en){const a=en[k],b=tr[k];
  if(typeof b!=="string"||!b.trim()){say(s,k,"missing");continue}
  if(/[\u2014\u2013]/.test(b)&&!/[\u2014\u2013]/.test(a))say(s,k,"long dash");
  if(links(a)!==links(b)||tags(a)!==tags(b))say(s,k,"links differ from the English");
  for(const w of ["AussieCamps","KiwiCamping","iPhone","App Store"])if(n(a,w)!==n(b,w))say(s,k,`${w} ${n(b,w)} times, English ${n(a,w)}`);
  const joined=west(b).replace(/\D/g,""), have=new Set(nums(b));
  for(const x of nums(a))if(x.length>1&&!have.has(x)&&!joined.includes(x))say(s,k,`number ${x} missing`);
  if(a===b&&a.split(" ").length>5&&!k.startsWith("sources"))same++,say(s,k,"still English");
 }
 if([...(tr.title??"")].length>75)say(s,"title","over 75 characters");
}
console.log(bad?`${bad} problem(s)`:`${loc}: ${slugs.length} guide(s) fine`);process.exit(bad?1:0);
