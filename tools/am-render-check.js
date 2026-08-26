/* Diligent Add Maths — KaTeX render checker. Run from tools/:  node am-render-check.js */
const DiligentRand={int(a,b){return Math.floor(Math.random()*(b-a+1))+a;},choice(a){return a[Math.floor(Math.random()*a.length)];},sample(a,n){const c=a.slice(),o=[];while(o.length<n&&c.length)o.push(c.splice(Math.floor(Math.random()*c.length),1)[0]);return o;},intExcept(a,b,not){not=Array.isArray(not)?not:[not];let v,g=0;do{v=this.int(a,b);}while(not.includes(v)&&g++<200);return v;},shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;},divisors(n){const d=[];for(let i=1;i<=Math.abs(n);i++)if(n%i===0)d.push(i);return d;},fmt(x,dp){if(Number.isInteger(x))return String(x);return String(Number(x.toFixed(dp==null?4:dp)));},round(x,dp){const f=Math.pow(10,dp==null?2:dp);return Math.round(x*f)/f;},mc(c,ds){const seen=new Set([c]),o=[c];for(const d of ds){if(o.length>=4)break;if(d!=null&&!seen.has(d)){seen.add(d);o.push(d);}}const sh=this.shuffle(o);return{options:sh,answer:sh.indexOf(c)};}};
const fs=require('fs'),path=require('path'),vm=require('vm');
const katexPath=path.join(__dirname,'..','assets','vendor','katex','katex.min.js');
let katex;try{const code=fs.readFileSync(katexPath,'utf8');const m={exports:{}};new Function('module','exports',code)(m,m.exports);katex=m.exports;}catch(e){console.log('Could not load bundled KaTeX: '+e.message);process.exit(0);}
const R=DiligentRand;const dir=path.join(__dirname,'..','content');
const ids=process.argv.slice(2);
const files=(ids.length?ids.map(i=>i+'.js'):fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&f!=='index.js'));
const ctx={window:{},self:{},DiligentRand:R,console};ctx.window.DILIGENT_CONTENT={};ctx.self=ctx.window;vm.createContext(ctx);
for(const f of files){try{vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});}catch(e){console.log('LOAD ERR '+f+': '+e.message);}}
const C=ctx.window.DILIGENT_CONTENT;let errs=0,checked=0;
function segs(s){const o=[];if(!s)return o;s=s.replace(/\$\$([\s\S]+?)\$\$/g,(m,g)=>{o.push(['d',g]);return' ';});s=s.replace(/\$([^$]+?)\$/g,(m,g)=>{o.push(['i',g]);return' ';});if(s.indexOf('$')>=0)o.push(['U',s]);return o;}
function chk(str,where){for(const[mode,tex]of segs(str)){checked++;if(mode==='U'){console.log('  ✗ UNBALANCED $ in '+where);errs++;continue;}try{katex.renderToString(tex,{throwOnError:true,displayMode:mode==='d'});}catch(e){console.log('  ✗ '+where+': '+e.message.split('\n')[0]);errs++;}}}
for(const id of Object.keys(C)){const t=C[id],e0=errs;chk(t.overview,id+'/ov');
 (t.notes||[]).forEach((n,i)=>{chk(n.heading,id+'/n'+i);chk(n.html,id+'/n'+i);});
 (t.examples||[]).forEach((ex,i)=>{chk(ex.problem,id+'/ex'+i);(ex.steps||[]).forEach(s=>chk(s,id+'/ex'+i));});
 const banks=[];if(t.practice)for(const k of['easy','medium','hard','extension'])if(t.practice[k])banks.push(...t.practice[k]);if(t.pastpaper)banks.push(...t.pastpaper);
 for(const q of banks)for(let i=0;i<25;i++){let o;try{o=q.gen?q.gen(R):q;}catch(e){break;}if(!o)break;chk(o.prompt,id+'/'+q.id);chk(o.solution,id+'/'+q.id);if(o.options)o.options.forEach(op=>chk(op,id+'/'+q.id));}
 console.log((errs===e0?'✓ ':'✗ ')+id);}
console.log('\n'+checked+' math spans checked, '+errs+' render errors.');
process.exit(errs?1:0);
