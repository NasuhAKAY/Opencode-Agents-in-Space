#!/usr/bin/env node
const http=require('http'),fs=require('fs'),path=require('path'),{execSync}=require('child_process');
const argv=process.argv.slice(2),arg=(k,d)=>{const i=argv.indexOf('--'+k);return i<0?d:argv[i+1]};
const LANGS=Object.keys(require('./public/i18n.js'));
const lang=arg('lang','en'),port=+arg('port',4777),demo=argv.includes('--demo');
if(!LANGS.includes(lang)){console.error('--lang: '+LANGS.join(', '));process.exit(1)}
const sh=c=>{try{return execSync(c,{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch{return''}};
const base=(arg('url')||(demo?'':(sh('opencode service status').match(/https?:\/\/[^\s"]+/)||[])[0])||'http://127.0.0.1:4096').replace(/\/$/,'');
const pass=arg('password')||process.env.OPENCODE_PASSWORD||process.env.OPENCODE_SERVER_PASSWORD||(demo?'':sh('opencode service get password'));
const headers={authorization:'Basic '+Buffer.from('opencode:'+pass).toString('base64')};
const S={lang,demo,live:false,agents:{},log:[],hours:Array(24).fill(0),heat:{},approvals:{},calls:0};
const agent=id=>S.agents[id]||(S.agents[id]={id,name:'agent',model:'',tokens:0,input:0,cache:0,cost:0,state:'idle',parent:null,title:id,updated:Date.now()});
const log=(a,text)=>{S.log.unshift({time:Date.now(),name:a.name,text});S.log.length=Math.min(S.log.length,40)};
const beat=a=>{const h=S.heat[a.id]||(S.heat[a.id]={});const s=Math.floor(Date.now()/3e5);h[s]=(h[s]||0)+1};
function session(x){
  const a=agent(x.id),t=x.tokens||{},c=t.cache||{};
  const total=(t.input||0)+(t.output||0)+(t.reasoning||0)+(c.read||0)+(c.write||0);
  if(a.seen&&total>a.tokens)S.hours[new Date().getHours()]+=total-a.tokens;
  Object.assign(a,{seen:1,name:x.agent||a.name,model:(x.model&&(x.model.id||x.model.modelID))||a.model,parent:x.parentID||null,title:x.title||a.title,tokens:total,input:(t.input||0)+(c.read||0),cache:c.read||0,cost:x.cost||0,updated:(x.time&&x.time.updated)||a.updated});
}
const debug=argv.includes('--debug'),dbg=(k,v)=>{if(debug)fs.appendFileSync('debug.log',k+' '+JSON.stringify(v).slice(0,600)+'\n')};
const seen=new Set(),names={};
function tool(a,key,name,input){
  if(!input||!Object.keys(input).length||seen.has(a.id+key))return;
  seen.add(a.id+key);S.calls++;beat(a);
  log(a,[name||names[key]||'tool',input.filePath||input.path||input.command||input.pattern||''].join(' → '));
}
function walk(a,x){
  if(!x||typeof x!=='object')return;
  if(x.type==='tool')return tool(a,x.callID||x.id,x.name||x.tool,(x.state&&x.state.input)||x.input);
  Object.values(x).forEach(v=>walk(a,v));
}
// olay akışı kaçırsa bile araç çağrıları mesajlardan okunur
async function history(){
  const recent=Object.values(S.agents).filter(a=>a.seen&&Date.now()-a.updated<9e5).slice(0,8);
  for(const a of recent)try{const m=await get('/api/session/'+a.id+'/message');dbg('message',m);walk(a,m)}catch(e){console.error(e.message)}
  setTimeout(history,2000);
}
function onEvent(e){
  dbg('event',e);
  const d=e.data||e.properties||{},id=d.sessionID||(d.info&&d.info.id),type=e.type||'';
  if(!id)return;
  const a=agent(id);a.updated=Date.now();beat(a);
  if(/permission.*asked/.test(type)){S.approvals[d.id||id]=1;a.state='waiting'}
  else if(/permission.*replied/.test(type)){delete S.approvals[d.requestID||d.id||id];a.state='working'}
  else if(/execution\.failed/.test(type))a.state='error';
  else if(/execution\.(succeeded|interrupted)/.test(type))a.state='done';
  else if(/execution\.started|\.delta/.test(type))a.state='working';
  else if(/tool\./.test(type)){
    const key=d.callID||d.id;a.state='working';
    if(d.name||d.tool)names[key]=d.name||d.tool;
    if(/called/.test(type))tool(a,key,names[key],d.input);
  }
}
async function get(p){const r=await fetch(base+p,{headers});if(!r.ok)throw Error(r.status+' '+p);const j=await r.json();return j.data||j}
async function poll(){try{const l=await get('/api/session');(Array.isArray(l)?l:[]).forEach(session)}catch(e){console.error(e.message)}setTimeout(poll,3000)}
async function listen(){
  try{
    const r=await fetch(base+'/api/event',{headers});if(!r.ok)throw Error('event '+r.status);
    S.live=true;let buf='';const dec=new TextDecoder();
    for await(const chunk of r.body){
      buf+=dec.decode(chunk,{stream:true});const lines=buf.split('\n');buf=lines.pop();
      for(const l of lines)if(l.startsWith('data:'))try{onEvent(JSON.parse(l.slice(5)))}catch{}
    }
  }catch(e){console.error(e.message)}
  S.live=false;setTimeout(listen,1000);
}
function fake(){
  const names=['build','gelistirici','inceleyici','explore'];
  names.forEach((n,i)=>session({id:n,agent:n,model:{id:'demo-model'},parentID:i?'build':null,title:'Demo',cost:.2,tokens:{input:2e5*(i+1),cache:{read:1e5}}}));
  S.live=true;
  setInterval(()=>{const n=names[Math.random()*4|0],a=agent(n);
    const t=['tool.called','tool.called','execution.succeeded','execution.started'][Math.random()*4|0];
    onEvent({type:'session.'+t,data:{sessionID:n,id:String(Math.random()),tool:'read',input:{path:'src/app.cs'}}});
    a.tokens+=4000;S.hours[new Date().getHours()]+=4000},1200);
}
const clients=new Set();
setInterval(()=>{const m='data: '+JSON.stringify(S)+'\n\n';clients.forEach(c=>c.write(m))},1000);
const root=path.join(__dirname,'public'),mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.wasm':'application/wasm','.jpg':'image/jpeg','.png':'image/png','.glb':'model/gltf-binary'};
http.createServer((q,s)=>{
  if(q.url==='/events'){s.writeHead(200,{'content-type':'text/event-stream','cache-control':'no-cache'});clients.add(s);q.on('close',()=>clients.delete(s));return}
  let f;try{f=path.join(root,path.normalize(decodeURIComponent(q.url.split('?')[0])))}catch{s.writeHead(400);return s.end()}
  if(f===path.join(root,path.sep))f=path.join(root,'index.html');
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){s.writeHead(404);return s.end()}
  s.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s);
}).listen(port,'127.0.0.1',()=>{console.log(`http://127.0.0.1:${port}  (lang=${lang}${demo?', demo':', OpenCode: '+base})`);demo?fake():(listen(),poll(),setTimeout(history,1500))});
