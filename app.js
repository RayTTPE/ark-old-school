'use strict';
const menu=document.querySelector('#menu'), nav=document.querySelector('#nav');
function setMenu(open){menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus();}});
document.addEventListener('pointerdown',e=>{if(menu.getAttribute('aria-expanded')==='true'&&!menu.contains(e.target)&&!nav.contains(e.target))setMenu(false);});
const toast=document.querySelector('#toast');
let toastTimer;
function notify(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);}
document.querySelectorAll('.copy').forEach(btn=>btn.addEventListener('click',async()=>{
 const str=btn.dataset.copy;
 try {if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(str)}else{const t=document.createElement('textarea');t.value=str;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();if(!document.execCommand('copy'))throw new Error();t.remove();}notify('คัดลอกแล้ว: '+str)}
 catch{notify('คัดลอกไม่สำเร็จ กรุณาเลือกข้อความแล้วคัดลอกเอง')}
}));
const tabs=Array.from(document.querySelectorAll('[data-zone]'));const safePanel=document.querySelector('#safe-desc');
const zoneCopy={
 inside:{state:'อยู่ในเขตป้องกัน',title:'ใช้พื้นที่ร่วมกันได้',body:'เมืองช่วยป้องกันการโจมตีระหว่างผู้เล่นและสิ่งปลูกสร้างที่อยู่ในระบบป้องกัน พร้อมป้องกันความหิว ความร้อน และความหนาว กรุณาเคารพพื้นที่ ไม่ใช้เมืองเป็นที่หลบการต่อสู้หรือซุ่มโจมตี'},
 outside:{state:'ช่วงคุ้มครองเมื่อออกจากเขต',title:'ออกจากเมืองแล้ว มีเวลาตั้งตัว',body:'เมื่อออกจาก Safe Zone การป้องกันการโจมตี ความหิว ความร้อน และความหนาวยังทำงานต่ออีก 300 วินาที (5 นาที) เมื่อหมดเวลา สภาพแวดล้อมและการเล่น PvP จะกลับสู่ปกติตามสิทธิ์ของผู้เล่น'}
};
function pickTab(tab){tabs.forEach(t=>{t.setAttribute('aria-selected',String(t===tab));t.tabIndex=t===tab?0:-1;});const item=zoneCopy[tab.dataset.zone];safePanel.setAttribute('aria-labelledby',tab.id);safePanel.querySelector('.status-label').textContent=item.state;safePanel.querySelector('h3').textContent=item.title;safePanel.querySelector('p').textContent=item.body;}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>pickTab(t));t.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight'||e.key==='ArrowLeft')next=tabs[1-i];else if(e.key==='Home')next=tabs[0];else if(e.key==='End')next=tabs[tabs.length-1];if(next){e.preventDefault();pickTab(next);next.focus();}});});pickTab(tabs[0]);
const search=document.querySelector('#command-search'),items=Array.from(document.querySelectorAll('.command-item')),empty=document.querySelector('#empty');
search.addEventListener('input',()=>{const q=search.value.trim().toLowerCase();let n=0;items.forEach(item=>{const shown=(item.textContent+' '+item.dataset.key).toLowerCase().includes(q);item.hidden=!shown;if(shown)n++});empty.hidden=n>0;});
if('IntersectionObserver' in window){let current='home';const links=Array.from(nav.querySelectorAll('a'));const setActive=id=>{current=id;links.forEach(a=>{const on=a.hash==='#'+id;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})};setActive(current);const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){const id=e.target.id;if(links.some(a=>a.hash==='#'+id))setActive(id);}}, {rootMargin:'-20% 0px -66% 0px',threshold:0});document.querySelectorAll('main section[id]').forEach(sec=>io.observe(sec));}
