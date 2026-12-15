import {quote} from './dist/math.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {JSDOM} from 'jsdom'
const job=[50,20,2,4,100,.25,.6,10,30,10,1,6,30]
const {total,gain}=quote(job)
assert.equal(total,25);assert.equal(gain,7.5)
for(const [i,n] of [[0,-1],[1,NaN],[3,0],[3,1.2],[7,100],[11,70],[12,95]])assert.throws(()=>quote(job.with(i,n)))
for(let i=0;i<1000;i++){
 const q=quote(job.with(3,i+1))
 assert.ok(q.gain/q.total>=.30-1e-12&&q.total-q.cost/.64<.01001)
}
for(const dir of ['','en/']){
 const dom=new JSDOM(fs.readFileSync('dist/'+dir+'index.html','utf8'),{url:'https://localhost/'+dir})
 const {document,localStorage,location,HTMLFormElement}=dom.window
 Object.assign(globalThis,{document,localStorage,location,HTMLFormElement})
 await import('./dist/app.mjs?lang='+dir)
 const $=id=>document.getElementById(id)
 assert.equal(document.querySelector('.offer a').href,'https://santiagoserio.gumroad.com/l/3d-printing-profit-tracker')
 assert.equal($('result').hidden,false)
 const set=arr=>{document.querySelectorAll('input').forEach((x,i)=>x.value=arr[i]);$('job').oninput()}
 set(job);assert.equal($('sum').textContent,dir?'25.00':'25,00')
 $('save').onclick();set(job.with(11,70));assert.equal($('result').hidden,true)
 $('load').onclick();assert.equal($('result').hidden,false)
}
console.log('OK')
