const fs=require('fs'),vm=require('vm'),D=require('path').join(__dirname,'../../../poker')+'/';
globalThis.self=globalThis;globalThis.importScripts=(...f)=>f.forEach(x=>vm.runInThisContext(fs.readFileSync(D+x.split('?')[0],'utf8')));let out;globalThis.postMessage=m=>out=m;importScripts('worker.js');
const call=(fn,a)=>{self.onmessage({data:{id:1,fn,a}});if(out.err)throw Error(out.err);return out.r};
let mx=0;for(const t of ['call','nit','mani','reg'])for(const mode of ['best','rand']){let net=0,n=300,dec=0,bad=0,sq=0;for(let i=0;i<n;i++){let v=call('pstart',{f:i%2?'cash':'mtt',t}),g=0;while(!v.over){if(++g>20)throw Error('loop');const A=v.c.A;if(A.some(a=>!isFinite(a.ev))||v.st<0||v.vst<-.1)throw Error('bad '+JSON.stringify(v));const T=Date.now();const a=mode==='best'?A.reduce((x,y)=>y.ev>x.ev?y:x):A[Math.random()*A.length|0];dec++;v=call('pact',{k:a.k,amt:a.amt});mx=Math.max(mx,Date.now()-T)}
 // bao toan chip
 net+=v.over.net;sq+=v.over.net**2;if(v.over.net>105||v.over.net<-105)bad++}console.log(t,mode,'net/van',(net/n).toFixed(2),'+-',Math.sqrt(sq/n/n).toFixed(2),'qd/van',(dec/n).toFixed(1),'bad',bad)}
console.log('ms',mx);
const c=s=>s.match(/../g).map(PK.parseCard);const z=call('analyze',{hero:c('AdAh'),board:c('Qc8s4d9h2s'),pct:35,type:'nit',b:30,pot:40,st:70,line:'call',ip:true});console.log(z.eq.toFixed(2),z.need.toFixed(2),z.A.map(a=>a.k+' '+a.ev.toFixed(1)).join(' | '),z.mix);
