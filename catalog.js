'use strict';
(() => {
  const list=document.getElementById('catalog-cards');
  if(!list||!Array.isArray(window.ARK_CATALOG))return;
  const rows=window.ARK_CATALOG, isDino=rows.every(r=>typeof r.level==='number');
  const search=document.getElementById('catalog-search'), filter=document.getElementById('catalog-filter'), count=document.getElementById('catalog-count');
  const pageLabel=document.getElementById('catalog-page'),prev=document.getElementById('catalog-prev'),next=document.getElementById('catalog-next');
  const pageSize=24, fmt=new Intl.NumberFormat('th-TH'), labels={RESOURCES:'ทรัพยากร',FOOD:'อาหาร',MEDICINE:'ยา',AMMO:'กระสุน',FIREARMS:'อาวุธปืน',BOSS:'ชุดบอส'};
  const group=r=>isDino?String(r.level):r.category;
  const title=g=>isDino?'Lv.'+g:(labels[g]||g);
  const groups=[...new Set(rows.map(group))].sort((a,b)=>a.localeCompare(b));
  groups.forEach(g=>{const opt=document.createElement('option');opt.value=g;opt.textContent=title(g);filter.append(opt);});
  let page=1;
  const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
  const icon={RESOURCES:'◆',FOOD:'❖',MEDICINE:'✚',AMMO:'▰',FIREARMS:'✦',BOSS:'♜'};
  function card(row){
    const article=el('article',undefined,'catalog-entry');
    const top=el('div',undefined,'catalog-entry-top');
    const symbol=el('span',isDino?'◇':(icon[row.category]||'◆'),'catalog-symbol');symbol.setAttribute('aria-hidden','true');
    const body=el('div',undefined,'catalog-entry-body');body.append(el('span',title(group(row)),'overline'),el('h3',row.name));
    top.append(symbol,body);article.append(top);
    const price=el('div',fmt.format(row.price)+' แต้ม','catalog-price-value');article.append(price);
    if(row.quantity!==undefined)article.append(el('p',fmt.format(row.quantity)+' ชิ้น / ชุด','catalog-qty'));
    if(Array.isArray(row.parts)){
      const details=el('details',undefined,'catalog-detail'),summary=el('summary','ดูของในชุด ('+row.parts.length+' รายการ)'),ul=el('ul');
      row.parts.forEach(v=>ul.append(el('li',v.name+' × '+fmt.format(v.quantity))));
      details.append(summary,ul);article.append(details);
    }
    return article;
  }
  function render(reset=false){
    if(reset)page=1;
    const q=search.value.trim().toLocaleLowerCase(),g=filter.value;
    const selected=rows.filter(r=>(!g||group(r)===g)&&(!q||[r.name,title(group(r)),...(r.parts||[]).map(x=>x.name)].join(' ').toLocaleLowerCase().includes(q)));
    const pages=Math.max(1,Math.ceil(selected.length/pageSize));page=Math.min(page,pages);
    list.replaceChildren();
    const slice=selected.slice((page-1)*pageSize,page*pageSize);
    list.append(...slice.map(card));
    if(!slice.length)list.append(el('p','ไม่พบรายการที่ตรงกับคำค้น','catalog-empty'));
    count.textContent='แสดง '+fmt.format(selected.length)+' จาก '+fmt.format(rows.length)+' รายการ';
    pageLabel.textContent='หน้า '+page+' / '+pages;
    prev.disabled=page===1;next.disabled=page===pages;
  }
  search.addEventListener('input',()=>render(true));filter.addEventListener('change',()=>render(true));
  prev.addEventListener('click',()=>{page--;render();count.scrollIntoView({block:'nearest'});});
  next.addEventListener('click',()=>{page++;render();count.scrollIntoView({block:'nearest'});});
  render();
})();
