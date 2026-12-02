'use strict';
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
 document.documentElement.classList.add('motion-ready');
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
const buttons=document.querySelectorAll('[data-filter]');
buttons.forEach(button=>button.addEventListener('click',()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('[data-category]').forEach(row=>{row.hidden=button.dataset.filter!=='all'&&row.dataset.category!==button.dataset.filter})}));
document.getElementById('demo-button').addEventListener('click',()=>{document.getElementById('demo-result').textContent='Ejemplo de registro: '+document.getElementById('hair').value+' / '+document.getElementById('goal').value+'. Simulación local sin persistencia ni recomendación clínica.'});

const sceneButtons=[...document.querySelectorAll('[data-scene]')],sceneItems=[...document.querySelectorAll('.scene')];
function activateScene(index){sceneItems.forEach((item,i)=>{item.classList.toggle('active',i===index);item.hidden=i!==index});sceneButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));}
sceneButtons.forEach((b,i)=>{b.addEventListener('click',()=>activateScene(i));b.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:-1)+sceneButtons.length)%sceneButtons.length;sceneButtons[n].focus();activateScene(n)}})});
const stage=document.getElementById('scene-stage');
if(stage&&matchMedia('(min-width: 900px) and (prefers-reduced-motion: no-preference)').matches){let queued=false;const update=()=>{queued=false;const rect=stage.getBoundingClientRect();if(rect.bottom>0&&rect.top<innerHeight){const shift=Math.max(-9,Math.min(9,(innerHeight/2-rect.top-rect.height/2)*.025));stage.style.setProperty('--shift',shift+'px');stage.style.setProperty('--zoom','1.045')}};addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});update();}
