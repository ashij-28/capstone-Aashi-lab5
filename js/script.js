"use strict";
/* Pennywise: script.js */
const K="pennywise.v1",$=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const inr=n=>{n=Math.round((+n||0)*100)/100;return(n<0?"−":"")+"₹"+Math.abs(n).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2})};
const iso=d=>{const x=d||new Date();return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0")};
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d)};
function demo(){return{tx:[
{id:1,t:"income",c:"Allowance",a:8000,d:"Monthly allowance",dt:ago(3)},{id:2,t:"income",c:"Freelance",a:3500,d:"Poster design",dt:ago(6)},
{id:3,t:"expense",c:"Food",a:1800,d:"Canteen and snacks",dt:ago(2)},{id:4,t:"expense",c:"Transportation",a:900,d:"Metro card",dt:ago(4)},
{id:5,t:"expense",c:"Entertainment",a:650,d:"Streaming",dt:ago(5)},{id:6,t:"expense",c:"Education",a:1200,d:"Books",dt:ago(7)}],
ob:10000,bud:{Food:3000,Entertainment:1000,Transportation:1500},goals:[{id:1,n:"New laptop",tg:40000,sv:12000,dt:""}],xp:0,streak:0,last:"",done:{},chat:[],perm:false,nid:10}}
let S,notice="";
(function(){let raw=null;try{raw=localStorage.getItem(K)}catch(e){}
if(raw===null){S=demo();return}
try{const p=JSON.parse(raw);if(!p||!Array.isArray(p.tx)||!Array.isArray(p.goals))throw 0;
p.tx=p.tx.filter(x=>x&&isFinite(x.a)&&x.a>0&&(x.t==="income"||x.t==="expense")&&/^\d{4}-\d{2}-\d{2}$/.test(x.dt));
p.goals=p.goals.filter(g=>g&&isFinite(g.tg)&&isFinite(g.sv));
p.ob=isFinite(p.ob)?+p.ob:0;p.bud=p.bud&&typeof p.bud==="object"?p.bud:{};p.xp=+p.xp||0;p.streak=+p.streak||0;p.last=p.last||"";p.done=p.done||{};p.chat=Array.isArray(p.chat)?p.chat:[];
p.nid=Math.max(+p.nid||10,...p.tx.map(x=>x.id+1),...p.goals.map(g=>g.id+1));S=p}
catch(e){try{localStorage.setItem(K+".corrupt",raw)}catch(_){}S=Object.assign(demo(),{tx:[],goals:[],ob:0,bud:{}});notice="Saved data could not be read, so Pennywise started empty. A backup copy was kept in your browser."}})();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
let editId=null,page="track",lesson=null,step=0,pick=null,flt={q:"",c:""},busy=false,err="";
let month=iso().slice(0,7);
const r2=n=>Math.round(n*100)/100;
const monthLabel=()=>new Date(month+"-01T00:00").toLocaleString("en-IN",{month:"long",year:"numeric"});
const sum=(t,m)=>r2(S.tx.filter(x=>x.t===t&&(!m||x.dt.slice(0,7)===m)).reduce((a,x)=>a+x.a,0));
const inc=()=>sum("income",month),exp=()=>sum("expense",month);
const bal=()=>r2(S.ob+sum("income")-sum("expense"));
const sav=()=>r2(S.goals.reduce((a,g)=>a+g.sv,0));
const avail=()=>r2(bal()-sav());
const catSpend=c=>r2(S.tx.filter(x=>x.t==="expense"&&x.c===c&&x.dt.slice(0,7)===month).reduce((a,x)=>a+x.a,0));
const mascot=()=>'<div class="llama" aria-hidden="true"><svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="28" fill="#D7ECE5"/><path d="M19 20l2-10 4 8M37 20l-2-10-4 8" fill="#B7D16A" stroke="#063F46" stroke-width="2" stroke-linejoin="round"/><rect x="16" y="16" width="24" height="28" rx="12" fill="#F4F3E9" stroke="#063F46" stroke-width="2"/><circle cx="23" cy="28" r="2" fill="#063F46"/><circle cx="33" cy="28" r="2" fill="#063F46"/><path d="M25 36q3 3 6 0" fill="none" stroke="#063F46" stroke-width="2" stroke-linecap="round"/></svg></div>';
const lc=(arrs,cols,N,cur,rf)=>{const all=arrs.flat().concat(rf||[]),mn=Math.min(...all),mx=Math.max(...all),X=i=>10+i*280/(N-1),Y=v=>110-(v-mn)/((mx-mn)||1)*100;return`<svg viewBox="0 0 300 120" width="100%" role="img" aria-label="Simulated value chart">${arrs.map((a,k)=>`<polyline fill="none" stroke="${cols[k]}" stroke-width="2" points="${a.map((v,i)=>X(i)+","+Y(v)).join(" ")}"/>`).join("")}${cur!=null?`<circle cx="${X(cur)}" cy="${Y(arrs[0][cur])}" r="4" fill="${cols[0]}"/>`:""}</svg>`};
const st=(l,v,c)=>`<div class="card"><div class="sm mu">${l}</div><div class="big ${c||""}">${v}</div></div>`;
const mod=(t,b)=>`<div class="modal"><div class="sheet" role="dialog" aria-modal="true" aria-label="${t}"><div class="row" style="border:0"><h2 style="margin:0">${t}</h2><button data-a="ovclose" aria-label="Close">✕</button></div>${b}</div></div>`;
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,i=b.dataset.i,T=SM.tr;
if(a==="simtab"){simTab=i;sipNote=false;render()}else if(a==="sipfund"){sipF=i;render()}
else if(a==="sipstart"){const v=+$("#sipa").value;if(!(v>=100))return alert("Enter a weekly amount of at least ₹100.");SM.sip={f:sipF,a:r2(v),q:+$("#sipq").value||7,day:1,view:1};sipNote=false;saveSM();render()}
else if(a==="sipreset"){if(confirm("End this experiment and start over?")){SM.sip=null;saveSM();render()}}
else if(a==="trsel"){sel=i;showDet=true;trmsg=null;render();window.scrollTo(0,0)}
else if(a==="trnext"){if(T.day<39){T.day++;saveSM();render()}}
else if(a==="trbuy"||a==="trsell"){const q=+$("#trq").value,p=PS[sel][T.day],h=T.hold[sel]||{q:0,avg:0};
if(!Number.isInteger(q)||q<1)trmsg=[0,"Enter a whole quantity of 1 or more."];
else if(a==="trbuy"){const c=r2(q*p);if(c>T.cash)trmsg=[0,"Not enough virtual cash: this costs "+inr(c)+" and you have "+inr(T.cash)+"."];else{T.cash=r2(T.cash-c);const n=h.q+q;T.hold[sel]={q:n,avg:r2((h.avg*h.q+c)/n)};T.hist.unshift({dt:iso(),day:T.day,s:"Buy",k:sel,q,p});trmsg=[1,"Bought "+q+" "+sel+" for "+inr(c)+". Cash fell by that amount, and the shares are now valued at today’s price."]}}
else{if(q>h.q)trmsg=[0,"You only hold "+h.q+" "+sel+"."];else{const c=r2(q*p);T.cash=r2(T.cash+c);T.hold[sel]={q:h.q-q,avg:h.avg};T.hist.unshift({dt:iso(),day:T.day,s:"Sell",k:sel,q,p});trmsg=[1,"Sold "+q+" "+sel+" for "+inr(c)+"."]}}
if(trmsg&&trmsg[0])dlg=null;saveSM();render()}
else if(a==="trreset"){if(confirm("Reset the trading simulation to ₹1,00,000 virtual cash?")){SM.tr=defSM().tr;trmsg=null;showDet=false;saveSM();render()}}});
function topbar(){const T={track:"Personal Finance Tracker",sims:"Sims",learn:"Learning",coach:"AI Agent: Coming Soon"};
$("#top").innerHTML=`<div style="display:flex;gap:10px;align-items:center"><h1>${T[page]}</h1></div><div class="f" style="flex:none">${page==="learn"?`<span class="pill lime">${S.xp} XP</span><span class="pill">${S.streak}-day streak</span>`:""}</div>`;
const N=[["track",'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 7l12-4v4"/><circle cx="16.5" cy="13.5" r="1"/></svg>',"Tracker"],["sims",'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>',"Sims"],["learn",'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3"/><path d="M20 4v14h-7"/></svg>',"Learning"],["coach",'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/></svg>',"AI Agent"]];
$("#nav").innerHTML=`<div class="logo">Pennywise</div>`+N.map(n=>`<button class="${page===n[0]?"on":""}" data-p="${n[0]}"><span>${n[1]}</span>${n[2]}</button>`).join("")+`<button class="desk" data-a="reset" style="margin-top:auto">Reset demo data</button>`}
function render(keep){topbar();const el=$("#pg");const f=document.activeElement&&document.activeElement.id;
el.innerHTML=page==="sims"?sims():page==="learn"?learn():page==="coach"?aiSoon():track();
fillCats();const c=$("#chat");if(c)c.scrollTop=c.scrollHeight;if(keep&&f){const x=document.getElementById(f);if(x){x.focus();try{x.setSelectionRange(99,99)}catch(e){}}}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-a],[data-p]");

if(!b)return;if(b.dataset.p){page=b.dataset.p;lesson=null;err="";render();window.scrollTo(0,0);return}
const a=b.dataset.a,i=b.dataset.i;if(a==="reset"){if(confirm("Reset all data to the demo defaults? This cannot be undone.")){S=demo();save();SM=defSM();saveSM();render()}}});
function aiSoon(){return`<div style="text-align:center;padding:32px 10px"><div style="display:flex;justify-content:center;margin-bottom:12px">${mascot()}</div><span class="pill" style="color:var(--lime)">Coming soon</span><h2 style="font-size:22px;margin:12px 0 6px">Mr. LLAMA AI Agent</h2><p class="mu" style="max-width:460px;margin:0 auto 14px">A personal financial learning assistant is on the way. It will not be available in this prototype.</p><div style="max-width:380px;margin:0 auto;text-align:left">${["Understand budgeting","Learn about saving","Understand banking concepts","Explore investment terminology","Get lesson recommendations","Make sense of personal finance concepts"].map(x=>`<div class="row">${x}</div>`).join("")}</div></div>`}
document.addEventListener("DOMContentLoaded",()=>render());
