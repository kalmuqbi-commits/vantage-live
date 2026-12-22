/* One profile for every tool on this site. Outside Claude, a person registers a profile on their own device and connects
   one or more AIs of their own. Keys stay in their own browser and go only to the AI service they chose. This site has no server.
   It shares its saved connection with ai-plug.js, so a connection made on either works on every page. */
(function(){
 var KEYS=['tt_ai','floor_ai','vantage_ai'],LIST='tt_ais',PROF='tt_profile',DEF='claude-sonnet-5-6';
 var J=function(k){try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};
 var ok=function(v){return !!(v&&v.key&&(v.mode==='anthropic'||v.mode==='compatible'));};
 function active(){for(var i=0;i<KEYS.length;i++){try{var v=JSON.parse(sessionStorage.getItem(KEYS[i])||localStorage.getItem(KEYS[i])||'null');if(ok(v))return v;}catch(e){}}return null;}
 function setActive(cfg,remember){KEYS.forEach(function(k){try{sessionStorage.removeItem(k);localStorage.removeItem(k);}catch(e){}});if(!cfg)return;var s=JSON.stringify(cfg);KEYS.forEach(function(k){try{(remember===false?sessionStorage:localStorage).setItem(k,s);}catch(e){}});}
 function list(){var a=J(LIST);return (Array.isArray(a)?a:[]).filter(ok).slice(0,8);}
 function saveList(a){try{localStorage.setItem(LIST,JSON.stringify(a.slice(0,8)));}catch(e){}}
 function profile(){var v=J(PROF);return v&&typeof v==='object'?v:{};}
 function profLine(){var v=profile();if(!(v.who||v.goal||v.limits))return '';return 'This is for: '+(v.who||'a person')+(v.goal?'. What they want: '+v.goal:'')+(v.limits?'. Their limits: '+v.limits:'')+'. Fit the answer to them.\n';}
 function heads(cfg){return cfg.mode==='anthropic'?{'content-type':'application/json','x-api-key':cfg.key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'}:{'content-type':'application/json','authorization':'Bearer '+cfg.key};}
 function base(cfg){return cfg.mode==='anthropic'?'https://api.anthropic.com/v1':String(cfg.base||'').replace(/\/+$/,'');}
 function fail(r){return r.text().then(function(t){var m='';try{var j=JSON.parse(t);m=(j.error&&(j.error.message||j.error))||j.message||'';}catch(e){}m=String(m||'').slice(0,200);
   if(r.status===429)throw {code:'rate_limited',message:m||'The AI service is busy or your limit is reached.'};if(r.status===401||r.status===403)throw {code:'not_granted',message:'The key was refused.'+(m?' The service said: '+m:'')};
   if(r.status===413||/too long|too large|maximum context|context length/i.test(m))throw {code:'prompt_too_large',message:m};throw {code:'failed',message:m||('The AI service answered '+r.status)};});}
 function call(cfg,input,opts){opts=opts||{};if(typeof input==='string'&&!opts.raw&&input.indexOf('This is for: ')!==0)input=profLine()+input;
  var msgs=typeof input==='string'?[{role:'user',content:input}]:(input||[]).map(function(m){return {role:m.role==='assistant'?'assistant':'user',content:String(m.content)};});
  var body=cfg.mode==='anthropic'?{model:cfg.model||DEF,max_tokens:Math.max(1024,Math.min(Number(cfg.max)||8192,opts.small?1024:32000)),messages:msgs}:{model:cfg.model,messages:msgs};
  return fetch(base(cfg)+(cfg.mode==='anthropic'?'/messages':'/chat/completions'),{method:'POST',headers:heads(cfg),body:JSON.stringify(body),signal:opts.signal}).then(function(r){return r.ok?r.json():fail(r);},function(e){throw (e&&e.name==='AbortError')?{code:'cancelled',message:'Stopped.'}:{code:'failed',message:'Could not reach the AI service. Check the connection and the address.'};})
  .then(function(j){var t,cut;if(cfg.mode==='anthropic'){t=(j.content||[]).filter(function(c){return c.type==='text';}).map(function(c){return c.text;}).join('');cut=j.stop_reason==='max_tokens';if(j.stop_reason==='refusal')throw {code:'refused',message:'The AI declined that request.'};}
   else{var c0=(j.choices||[])[0]||{};t=(c0.message||{}).content;cut=c0.finish_reason==='length';}
   if(!t)throw {code:'failed',message:'The AI gave an empty answer.'};t=String(t);if(typeof opts.onText==='function'){try{opts.onText({text:t,delta:t});}catch(e){}}return {text:t,truncated:!!cut};});}
 function loose(t){t=String(t||'').replace(/```(?:json)?/gi,'');var a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<=a)throw {code:'invalid_json'};try{return JSON.parse(t.slice(a,b+1));}catch(e){try{return JSON.parse(t.slice(a,b+1).replace(/,\s*([}\]])/g,'$1'));}catch(e2){throw {code:'invalid_json'};}}}
 function models(cfg){return fetch(base(cfg)+'/models'+(cfg.mode==='anthropic'?'?limit=100':''),{headers:heads(cfg)}).then(function(r){return r.ok?r.json():fail(r);},function(){throw {code:'failed',message:'Could not reach the AI service.'};}).then(function(j){return (Array.isArray(j.data)?j.data:[]).map(function(m){return {id:String(m.id||''),name:String(m.display_name||m.id||''),max:Number(m.max_tokens)||0};}).filter(function(m){return m.id;}).slice(0,200);});}
 var native=!!(window.claude&&typeof window.claude.use==='function'),cfg=native?null:active();
 if(!native){
  var sample=function(input,opts){var c=active();return c?call(c,input,opts):Promise.reject({code:'not_granted',message:'No AI is connected.'});};
  sample.json=function(input,opts){return sample(input,opts).then(function(r){return loose(r.text);});};
  sample.limits=function(){return Promise.resolve({images:false,webSearch:false});};
  var downloads={save:function(o){return new Promise(function(res,rej){try{var b=new Blob([o&&o.data!=null?o.data:''],{type:(o&&o.type)||'application/octet-stream'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=String((o&&o.filename)||'file.txt').replace(/[\\/:*?"<>|]+/g,'-');document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},4000);res(true);}catch(e){rej(e);}});}};
  var nudge=function(){var b=document.getElementById('ttbar');if(!b)return;var t=b.firstChild;if(t)t.textContent='That needs an AI, and none is connected yet. Connect your own and it works here straight away.';b.style.outline='3px solid';try{b.scrollIntoView({block:'start',behavior:'smooth'});}catch(e){}setTimeout(function(){b.style.outline='';},2600);};
  window.claude={use:function(n){if(n==='sample'&&!active()){nudge();return Promise.resolve(null);}return Promise.resolve(n==='sample'?sample:n==='downloads'?downloads:null);}};window.__ownAI=true;
 }
 var here=(document.currentScript&&document.currentScript.src||'').replace(/ai-profile\.js.*$/,'');
 window.TTAI=window.TTAI||{};var T=window.TTAI;T.inClaude=native;T.connected=function(){return !!active();};T.active=active;T.list=list;T.profile=profile;T.models=models;T.profileUrl=here+'profile/';
 T.setProfile=function(p){var v={name:String(p.name||'').slice(0,60),who:String(p.who||'').slice(0,160),goal:String(p.goal||'').slice(0,200),limits:String(p.limits||'').slice(0,200),at:Date.now()};try{localStorage.setItem(PROF,JSON.stringify(v));}catch(e){}return v;};
 T.test=function(c){return call(c,'Reply with the single word: ready',{raw:true,small:true}).then(function(r){return r.text.trim().slice(0,40);});};
 T.add=function(c){var e={id:'a'+Date.now().toString(36),name:String(c.name||'').slice(0,40)||(c.mode==='anthropic'?'Claude':'My AI'),mode:c.mode==='anthropic'?'anthropic':'compatible',key:String(c.key||'').trim(),model:String(c.model||'').trim()||(c.mode==='anthropic'?DEF:''),base:String(c.base||'').trim(),max:Number(c.max)||0};if(!ok(e))return null;var a=list().filter(function(x){return !(x.mode===e.mode&&x.base===e.base&&x.model===e.model&&x.key===e.key);});a.unshift(e);saveList(a);setActive(e);return e;};
 T.use=function(id){var e=list().filter(function(x){return x.id===id;})[0];if(e)setActive(e);return !!e;};
 T.remove=function(id){var a=list(),e=a.filter(function(x){return x.id===id;})[0],cur=active();saveList(a.filter(function(x){return x.id!==id;}));if(e&&cur&&cur.key===e.key&&cur.model===e.model)setActive(list()[0]||null);};
 T.disconnect=function(){setActive(null);};T.forgetAll=function(){setActive(null);try{localStorage.removeItem(LIST);localStorage.removeItem(PROF);}catch(e){}};
 if(native||/\/profile\/(index\.html)?$/.test(location.pathname))return;
 var put=function(){if(document.getElementById('ttbar'))return;var c=active(),b=document.createElement('div');b.id='ttbar';b.setAttribute('role','region');b.setAttribute('aria-label','Your AI');b.style.cssText='font:15px/1.4 system-ui,sans-serif;padding:10px 16px;border-bottom:1.5px solid;display:flex;gap:10px;align-items:center;flex-wrap:wrap;position:relative;z-index:5;background:Canvas;color:CanvasText';
  var t=document.createElement('span');t.style.flex='1 1 200px';t.textContent=c?('Your AI is connected: '+(c.name||c.model||'your AI')+'. Where this page says Claude, it means the AI you connected. Web search is not available here.'):'The thinking parts of this page need an AI. Connect your own once and every tool on this site uses it.';
  var a=document.createElement('a');a.href=T.profileUrl;a.textContent=c?'Change':'Connect your AI';a.style.cssText='display:inline-flex;align-items:center;min-height:46px;padding:0 18px;border-radius:999px;border:1.5px solid;color:inherit;font:700 15px system-ui;text-decoration:none';b.appendChild(t);b.appendChild(a);
  if(c){var x=document.createElement('button');x.type='button';x.textContent='Hide';x.style.cssText='min-height:46px;padding:0 14px;border-radius:999px;border:1.5px solid;background:transparent;color:inherit;font:15px system-ui;cursor:pointer';x.onclick=function(){b.remove();try{sessionStorage.setItem('tt_barhid','1');}catch(e){}};var hid=false;try{hid=sessionStorage.getItem('tt_barhid')==='1';}catch(e){}if(hid)return;b.appendChild(x);}
  document.body.insertBefore(b,document.body.firstChild);};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put();
})();
