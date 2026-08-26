/* Diligent Add Maths — logic verifier. Run from tools/:  node am-verify.js */
const DiligentRand={int(a,b){return Math.floor(Math.random()*(b-a+1))+a;},choice(a){return a[Math.floor(Math.random()*a.length)];},sample(a,n){const c=a.slice(),o=[];while(o.length<n&&c.length)o.push(c.splice(Math.floor(Math.random()*c.length),1)[0]);return o;},intExcept(a,b,not){not=Array.isArray(not)?not:[not];let v,g=0;do{v=this.int(a,b);}while(not.includes(v)&&g++<200);return v;},shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;},divisors(n){const d=[];for(let i=1;i<=Math.abs(n);i++)if(n%i===0)d.push(i);return d;},fmt(x,dp){if(Number.isInteger(x))return String(x);return String(Number(x.toFixed(dp==null?4:dp)));},round(x,dp){const f=Math.pow(10,dp==null?2:dp);return Math.round(x*f)/f;},mc(c,ds){const seen=new Set([c]),o=[c];for(const d of ds){if(o.length>=4)break;if(d!=null&&!seen.has(d)){seen.add(d);o.push(d);}}const sh=this.shuffle(o);return{options:sh,answer:sh.indexOf(c)};}};
const fs=require('fs'),path=require('path'),vm=require('vm');
const R=DiligentRand,N=400;
const dir=path.join(__dirname,'..','content');
const ids=process.argv.slice(2);
const files=(ids.length?ids.map(i=>i+'.js'):fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&f!=='index.js'));
const ctx={window:{},self:{},DiligentRand:R,console};ctx.window.DILIGENT_CONTENT={};ctx.self=ctx.window;vm.createContext(ctx);
for(const f of files){try{vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});}catch(e){console.log('LOAD ERR '+f+': '+e.message);}}
const C=ctx.window.DILIGENT_CONTENT;let errs=0,totalQ=0;
for(const id of Object.keys(C)){const t=C[id];const e0=errs;const banks=[];
 if(t.practice)for(const k of['easy','medium','hard','extension'])if(t.practice[k])banks.push(...t.practice[k]);
 if(t.pastpaper)banks.push(...t.pastpaper);
 for(const q of banks){totalQ++;for(let i=0;i<N;i++){let o;try{o=q.gen?q.gen(R):q;}catch(e){console.log('  ✗ '+id+'/'+q.id+' THREW '+e.message);errs++;break;}
  if(!o||!o.prompt||!o.solution){console.log('  ✗ '+id+'/'+q.id+' missing prompt/solution');errs++;break;}
  if(/undefined|NaN/.test(o.prompt+o.solution)){console.log('  ✗ '+id+'/'+q.id+' has undefined/NaN');errs++;break;}
  if(o.type==='mcq'){if(!Array.isArray(o.options)||o.options.length<2||!(o.answer>=0&&o.answer<o.options.length)||new Set(o.options).size!==o.options.length){console.log('  ✗ '+id+'/'+q.id+' bad mcq');errs++;break;}}
  else if(o.type==='numeric'){if(typeof o.answer!=='number'||!isFinite(o.answer)){console.log('  ✗ '+id+'/'+q.id+' bad numeric');errs++;break;}}
  else if(o.type==='short'){if(o.answer==null){console.log('  ✗ '+id+'/'+q.id+' bad short');errs++;break;}}
  else{console.log('  ✗ '+id+'/'+q.id+' unknown type');errs++;break;}}}
 console.log((errs===e0?'✓ ':'✗ ')+id);}
console.log('\n'+Object.keys(C).length+' topics, '+totalQ+' generators, '+errs+' errors.');
process.exit(errs?1:0);
