
const params=new URLSearchParams(location.search);
let current=SERVICES[params.get('service')]?params.get('service'):(document.body.classList.contains('pricing-page')?'web':'space');
const fmt=n=>n.toLocaleString('en-US');
const tabs=document.querySelector('.tabs');
function renderPrices(key){
 current=key; const s=SERVICES[key];
 tabs.innerHTML=Object.entries(SERVICES).map(([k,v])=>'<button role="tab" type="button" id="tab-'+k+'" data-key="'+k+'" aria-controls="plans" aria-selected="'+(k===key)+'" tabindex="'+(k===key?'0':'-1')+'">'+v.name+'</button>').join('');
 document.getElementById('price-note').textContent=s.note;
 document.getElementById('plans').setAttribute('aria-labelledby','tab-'+key);
 document.getElementById('plans').innerHTML=s.plans.map((p,i)=>'<article class="plan '+(p.featured?'featured':'')+'"><div class="plan-top"><span class="tier">'+p.tier+'方案</span></div><h3>'+p.name+'</h3><p class="for">'+p.desc+'</p><div class="amount"><small>NT$</small>'+fmt(p.price)+(p.from?'<span class="from">起</span>':'')+'</div><div class="unit">'+p.unit+'</div><ul>'+p.items.map(x=>'<li>'+x+'</li>').join('')+'</ul><a class="btn '+(p.featured?'':'outline')+'" data-service="'+key+'" data-plan="'+i+'" href="index.html?service='+key+'&plan='+i+'#inquiry">詢問這個方案 <span>↗</span></a></article>').join('');
 document.getElementById('addons').innerHTML=s.addons.map(a=>'<div><span>'+a[0]+'</span><b>'+(/^\d/.test(a[1])?'NT$ ':'')+a[1]+'</b></div>').join('');
}
if(tabs){
 renderPrices(current);
 tabs.addEventListener('click',e=>{const b=e.target.closest('[data-key]');if(b)renderPrices(b.dataset.key)});
 tabs.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const keys=Object.keys(SERVICES);let i=keys.indexOf(current);i=(i+(e.key==='ArrowRight'?1:keys.length-1))%keys.length;renderPrices(keys[i]);document.getElementById('tab-'+current).focus()});
}
function choose(key,plan){
 const box=document.querySelector('#quote-form input[data-key="'+key+'"]');
 if(box){box.checked=true;if(plan!==null&&plan!==undefined){const p=SERVICES[key].plans[Number(plan)];if(p){const d=document.getElementById('details');const line='想詢問：'+SERVICES[key].name+'－'+p.name+'。';if(!d.value.includes(line))d.value=(line+'\n'+d.value).trim();}}}
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-plan]');
 if(a&&document.getElementById('quote-form')){e.preventDefault();choose(a.dataset.service,a.dataset.plan);document.getElementById('inquiry').scrollIntoView();}
});
document.addEventListener('change',e=>{if(e.target.name==='服務類型')togglePhotoDetails();});
document.addEventListener('click',e=>{if(e.target.closest('a[data-plan]'))setTimeout(togglePhotoDetails,0);});
if(SERVICES[params.get('service')]&&document.getElementById('quote-form'))choose(params.get('service'),params.get('plan'));
function togglePhotoDetails(){const d=document.getElementById('photo-details');if(d&&[...document.querySelectorAll('#quote-form input[name="服務類型"]:checked')].some(x=>['空間攝影','活動攝影','短影音'].includes(x.value)))d.open=true;}
togglePhotoDetails();
const menu=document.querySelector('.menu');
menu.addEventListener('click',()=>{const n=document.getElementById('menu');const open=n.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{document.getElementById('menu').classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const form=document.getElementById('quote-form');
let submitting=false;
window.addEventListener('pageshow',()=>{submitting=false;const b=document.querySelector('#quote-form button[type=submit]');if(b)b.disabled=false;const s=document.getElementById('status');if(s)s.textContent='';});
if(form)form.addEventListener('submit',e=>{
 e.preventDefault();
 const status=document.getElementById('status');
 if(submitting)return;
 const missing=[...form.querySelectorAll('input[required],select[required],textarea[required]')].find(el=>el.type==='checkbox'?!el.checked:!el.value.trim());
 if(missing){status.textContent='請填寫必填欄位，並勾選同意蒐集資料。';missing.focus();return;}
 const selected=[...form.querySelectorAll('input[name="服務類型"]:checked')].map(x=>x.value);
 if(!selected.length){status.textContent='請至少選擇一項服務類型。';return;}
 form.querySelector('input[name="_subject"]').value='叡影攝影工作室專案詢價｜'+selected.join('、');
 submitting=true;
 status.textContent='正在送出詢價…';
 HTMLFormElement.prototype.submit.call(form);
});
