// node source/poker/test/content.test.js — kiểm tra cấu trúc bài học và ca khó
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'../../../poker')+'/';
const{L,S}=require(D+'content.js'),app=fs.readFileSync(D+'app.js','utf8');const bad=[],ids=new Set();
for(const l of L){if(ids.has(l.id))bad.push('trùng id '+l.id);ids.add(l.id);for(const k of['g','t','s','b','e','d'])if(!l[k])bad.push(l.id+' thiếu '+k);
 if(!['mtt','cash'].includes(l.g))bad.push(l.id+' g');if(!app.includes(`'${l.d}':{`)&&!app.includes(`\n ${l.d}:{`)&&!app.includes(` ${l.d}:{g:`))bad.push(l.id+' dạng luyện lạ '+l.d);
 if(!l.q||!l.q.length)bad.push(l.id+' thiếu câu hỏi');for(const q of l.q||[])if(!q.w||!(q.c>=0&&q.c<q.a.length)||new Set(q.a).size!==q.a.length)bad.push(l.id+' câu hỏi sai')}
S.forEach((s,i)=>{const c=((s.h||'')+(s.b||'')).replace(/ /g,'').match(/../g)||[];if(c.some(x=>!/^[2-9TJQKA][cdhs]$/.test(x)))bad.push('ca '+i+' lá sai');if(new Set(c).size!==c.length)bad.push('ca '+i+' trùng lá');const n=(s.b||'').replace(/ /g,'').length/2;if(![0,3,4,5].includes(n))bad.push('ca '+i+' board');if(!s.t||!s.x||!s.w||!(s.c>=0&&s.c<s.a.length))bad.push('ca '+i+' thiếu')});
for(const x of globalThis.STAGES||[]){for(const k of x.L)if(!ids.has(k))bad.push(x.id+' bài lạ '+k);for(const k of x.S)if(!S[k])bad.push(x.id+' ca lạ '+k)}
console.log(L.length+' bài học, '+S.length+' ca khó');if(bad.length){console.error(bad.join('\n'));process.exit(1)}console.log('OK');
