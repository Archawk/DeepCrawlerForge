#!/usr/bin/env node
'use strict';
/* DeepCrawlerForge — original work by Archawk. Copyright (C) 2026 Archawk. GPL-3.0-or-later with the project's section 7 terms.
   The light step: the same program with less text. The public page is printed without the comments and the spacing of its scripts; the page as it
   stood before this step is its source.
     node light-page-v1.js --html <source page> --out <page> --source "<where the source page is>" [--modules <folder with acorn>] [--report <json>]
   Every script is read by a JavaScript parser (acorn). Each token is written as it stands, letter by letter, and between two tokens stands nothing, a
   space or a line end: a space where they would grow together, a line end where the language may end a statement at it. Nothing is renamed or rewritten,
   nothing is left out. Data blocks (application/json) lose the spacing between their tokens in the same way. What stands outside the scripts stays as it
   is, but for one comment at the top of the page: the licence, where the source is, and the SHA-256 of the source page.
   The proof is part of the making: the written script is read again, and its tokens have to be those of the source one by one, kind and text, and its
   tree the same node by node; the script elements, their order, their attributes and all that stands between them have to be the same. Otherwise
   nothing is written. The same source page gives the same page, byte for byte. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const arg=(n,d=null)=>{const i=process.argv.indexOf('--'+n);return i>0?process.argv[i+1]:d;},sha=t=>crypto.createHash('sha256').update(t).digest('hex');
/* ---- the tokens of a script, in order, with the text of each ---- */
function tokens(acorn,text,name,keep){const L=[];try{const tree=acorn.parse(text,{ecmaVersion:'latest',sourceType:'script',allowHashBang:true,onToken:t=>{if(t.type.label!=='eof')L.push({k:t.type.label,w:!!t.type.keyword,s:t.start,e:t.end});}});if(keep)L.tree=tree;}catch(e){throw new Error(`${name}: ${e.message}`);}return L;}
/* after these no statement can end, before those none can begin: a line end there says nothing. (`++` and `--` are neither: a line end before them ends a statement) */
const GOES_ON_BEFORE=/^(?:[;,)\]}.:?=*%&|^<>+\-(\[`\/]|\?\.|=>|&&|\|\||\?\?|(?:in|instanceof|of)$)/,OPEN=/^(?:[;,({\[.:?=*%&|^<>!~\/]|\?\.|=>|\$\{|[-+*\/%&|^<>=!?]+=?|\.\.\.)$/;
const WORD_END=/[\w$\u0080-\uffff]$/,WORD_BEGIN=/^[\w$\\#@\u0080-\uffff]/;
function between(text,a,b,ta,tb,lines){const gap=text.slice(a.e,b.s);if(!gap)return '';const inc=tb==='++'||tb==='--',open=ta!=='++'&&ta!=='--'&&a.k!=='regexp'&&a.k!=='string'&&a.k!=='template'&&a.k!=='`'&&OPEN.test(ta);
  if(a.k==='template'||b.k==='template')return gap;   /* inside a text with places there is no gap; if there were one it would stay */
  if(/[\n\r\u2028\u2029]/.test(gap)&&(lines||!open&&(inc||b.k==='regexp'||b.k==='string'||!GOES_ON_BEFORE.test(tb))))return '\n';
  if(WORD_END.test(ta)&&WORD_BEGIN.test(tb))return ' ';if(a.k==='num'&&tb[0]==='.')return ' ';if(/[+]$/.test(ta)&&tb[0]==='+'||/[-]$/.test(ta)&&tb[0]==='-')return ' ';
  if(/[\/<]$/.test(ta)&&(tb[0]==='/'||tb[0]==='*'))return ' ';if(ta==='!'&&tb==='--'||ta==='--'&&tb[0]==='>')return ' ';return '';}
function print(text,T,R,lines){let out='';for(let i=0;i<T.length;i++)out+=(i?between(text,T[i-1],T[i],R[i-1],R[i],lines):'')+R[i];return out;}
/* one script, printed and proven. A line end can end a statement in more ways than the two lists above know; where the text without it is read in another way, the script is printed once more with every line end that stood between two tokens */
function light(acorn,text,name){const T=tokens(acorn,text,name,true),R=T.map(t=>text.slice(t.s,t.e)),made={T,R,out:print(text,T,R,false),lines:false};
  try{same(acorn,made,name);}catch(_){made.out=print(text,T,R,true);made.lines=true;same(acorn,made,name);}return made;}
/* ---- the same tree? (the same tokens could still be read in another way, where a line end is gone that ended a statement) ---- */
const PLACE=new Set(['start','end','loc','range','sourceFile']);
function sameTree(a,b,name){const Q=[[a,b]];let n=0;while(Q.length){const [x,y]=Q.pop();if(x===y)continue;if(!x||!y||typeof x!=='object'||typeof y!=='object'){if(Number.isNaN(x)&&Number.isNaN(y))continue;throw new Error(`${name}: the light text is read in another way`);}
  if(x instanceof RegExp||y instanceof RegExp||typeof x==='bigint'){if(String(x)!==String(y))throw new Error(`${name}: another expression`);continue;}
  if(x.type!==undefined)n++;const K=Object.keys(x).filter(k=>!PLACE.has(k)),L=Object.keys(y).filter(k=>!PLACE.has(k));if(x.type!==y.type||K.length!==L.length)throw new Error(`${name}: the light text is read in another way (${x.type} | ${y.type}, at ${x.start})`);for(const k of K)Q.push([x[k],y[k]]);}return n;}
/* ---- the same tokens? ---- */
function same(acorn,made,name){const U=tokens(acorn,made.out,name+' (light)',true);made.nodes=sameTree(made.T.tree,U.tree,name);if(U.length!==made.T.length)throw new Error(`${name}: ${made.T.length} tokens became ${U.length}`);
  for(let i=0;i<U.length;i++)if(U[i].k!==made.T[i].k||made.out.slice(U[i].s,U[i].e)!==made.R[i])throw new Error(`${name}: token ${i} is not the same: ${made.R[i].slice(0,40)} | ${made.out.slice(U[i].s,U[i].e).slice(0,40)}`);
  return U.length;}
/* a data block: the spacing outside its strings goes */
function data(text,name){const out=text.replace(/"(?:[^"\\]|\\.)*"|[ \t\r\n]+/g,x=>x[0]==='"'?x:'');if(JSON.stringify(JSON.parse(out))!==JSON.stringify(JSON.parse(text)))throw new Error(name+': the data changed');return out;}
/* does the element end at its end tag? A browser that has read `<!--` and then `<script` inside a script takes the next `</script>` for a part of it, until a `-->` comes; that one could have stood in a comment which is gone */
function ends(t){let s=0;for(const m of t.matchAll(/<!--|-->|<\/?script(?=[\s\/>])/gi)){const x=m[0].toLowerCase();if(x==='<!--')s=s||1;else if(x==='-->')s=0;else if(x==='<script'){if(s===1)s=2;}else if(s===2)s=1;}return s!==2;}
/* ---- the page ---- */
const SCRIPT=/<script((?:\s[^>]*)?)>([\s\S]*?)<\/script>/gi;
function make(acorn,html){const rows=[],kept=[];let out='',at=0,n=0,total=0,nodes=0;for(const m of html.matchAll(SCRIPT)){const id=(/\bid="([^"]*)"/.exec(m[1])||[])[1]||`script ${n}`,type=(/\btype="([^"]*)"/.exec(m[1])||[])[1]||'',body=m[2];n++;let t=body;
    if(!type||/javascript/.test(type)){const L=light(acorn,body,id);total+=L.T.length;nodes+=L.nodes;if(L.lines)kept.push(id);t='\n'+L.out+'\n';}else if(/json$/.test(type))t=data(body,id);
    if(/<\/script/i.test(t)||!ends(t))throw new Error(id+': the light text would not end where its element ends');
    out+=html.slice(at,m.index)+`<script${m[1]}>`+t+'</script>';at=m.index+m[0].length;rows.push({id,type:type||null,before:body.length,after:t.length});}
  return {out:out+html.slice(at),rows,tokens:total,nodes,kept};}
/* what must be the same around the scripts */
const frame=h=>h.replace(SCRIPT,(m,a)=>`<script${a}></script>`);
/* the line at the top of the page, behind the page's own comment on the copyright if there is one */
const HEAD=/<head(?:\s[^>]*)?>\n?(?:<!--[\s\S]*?-->\n?)?/i;
function line(of,where){if(!where||/--|[<>]/.test(where))throw new Error('say where the source page is (--source), without -- and angle brackets');
  return `<!-- DeepCrawlerForge — original work by Archawk. Copyright (C) 2026 Archawk. GPL-3.0-or-later with the project's section 7 terms. The scripts of this page are printed without their comments and spacing. Source, with all comments: ${where} (SHA-256 ${of}); light-page-v1.js makes this page out of it. -->\n`;}
function page(html,{acorn,where}){const m=HEAD.exec(html);if(!m)throw new Error('the page has no head');const r=make(acorn,html);if(frame(r.out)!==frame(html))throw new Error('something outside the scripts changed');
  const of=sha(html),at=m.index+m[0].length,text=line(of,where),light=r.out.slice(0,at)+text+r.out.slice(at);if(light.slice(0,at)!==html.slice(0,at)||light.replace(text,()=>'')!==r.out)throw new Error('the line at the top is not the only thing added');
  return {html:light,rows:r.rows,summary:{sourceSha256:of,sha256:sha(light),bytes:[Buffer.byteLength(html),Buffer.byteLength(light)],scripts:r.rows.length,tokens:r.tokens,nodes:r.nodes,...(r.kept.length?{lineEndsKept:r.kept}:{}),parser:'acorn '+acorn.version}};}
if(require.main===module){const HTML=arg('html'),OUT=arg('out'),MODULES=arg('modules',process.env.DCF_STRIP_MODULES||null),REPORT=arg('report');
  if(!HTML||!OUT){console.error('usage: --html <source page> --out <page> --source "<where the source page is>" [--modules <folder with acorn>] [--report <json>]');process.exit(2);}
  const acorn=require(MODULES?path.join(path.resolve(MODULES),'acorn'):'acorn'),r=page(fs.readFileSync(HTML,'utf8'),{acorn,where:arg('source')});fs.writeFileSync(OUT,r.html);
  const rep={schema:'dcf-light-page-v1',status:'PASS',...r.summary};if(REPORT)fs.writeFileSync(REPORT,JSON.stringify({...rep,rows:r.rows},null,1)+'\n');console.log(JSON.stringify(rep));}
module.exports={tokens,print,light,same,sameTree,data,ends,make,frame,line,page};
