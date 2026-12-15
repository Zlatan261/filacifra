import {quote} from './math.mjs'
const $=id=>document.getElementById(id),en=document.documentElement.lang==='en',form=$('job'),fields=[...form.querySelectorAll('input')],key='fila1'
const tr=(es,eng)=>en?eng:es
let msg
function update(){
 $('status').textContent=''
 try{
 if(!form.checkValidity())throw RangeError()
 const {costs,cost,total,unit,fee,gain}=quote(fields.map(i=>i.valueAsNumber))
 const money=x=>new Intl.NumberFormat(en?'en-US':'es-AR',{minimumFractionDigits:2,maximumFractionDigits:2}).format(x)
 const currency=$('currency').value
 ;[...costs,fee,gain].forEach((x,i)=>{
 $('v'+i).textContent=money(x)
 $('s'+i).style.width=x/total*100+'%'
 })
 $('sum').textContent=money(total)
 $('unit').textContent=money(unit)
 $('code').textContent=currency
 $('num').textContent=fields[3].value
 msg='FilaCifra · '+tr('Presupuesto','Quote')+'\n'+fields[3].value+tr(' piezas',' parts')+' · '+currency+' '+money(unit)+tr(' c/u aprox.',' each approx.')+'\nTotal '+currency+' '+money(total)+'\n'+tr('Antes de impuestos','Before taxes')+'\n'+location.origin+location.pathname
 $('error').hidden=true
 $('result').hidden=false
 }catch{
 msg=''
 $('error').hidden=false
 $('result').hidden=true
 }
}
form.oninput=update
form.onsubmit=e=>e.preventDefault()
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(msg);$('status').textContent=tr('Copiado','Copied')}
 catch{prompt(tr('Copiá el texto','Copy text'),msg)}
}
$('print').onclick=()=>window.print()
$('reset').onclick=()=>{HTMLFormElement.prototype.reset.call(form);update()}
$('save').onclick=()=>{
 if(!msg){form.reportValidity();return}
 try{localStorage.setItem(key,JSON.stringify([$('currency').value,...fields.map(i=>i.value)]));$('status').textContent=tr('Guardado en este navegador','Saved in this browser');$('load').disabled=false}
 catch{$('status').textContent=tr('Almacenamiento bloqueado','Storage blocked')}
}
$('load').onclick=()=>{
 try{
 const [c,...v]=JSON.parse(localStorage.getItem(key))
 if(v.length!==13||![...$('currency').options].some(o=>o.value===c))throw Error()
 fields.forEach((i,j)=>i.value=v[j]);$('currency').value=c;update()
 }catch{$('status').textContent=tr('Sin datos válidos','No valid data')}
}
try{$('load').disabled=!localStorage.getItem(key)}catch{}
update()
