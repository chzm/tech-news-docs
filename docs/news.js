const el=s=>document.querySelector(s);
try{document.documentElement.dataset.mode=localStorage.newsTheme||''}catch{}
el('#theme').onclick=()=>{
 const mode=getComputedStyle(document.body).colorScheme==='dark'?'light':'dark';
 document.documentElement.dataset.mode=mode;
 try{localStorage.newsTheme=mode}catch{}
};
if(el('#data')){
 const data=JSON.parse(el('#data').textContent);
 function filter(){
 let count=0,kind=el('select').value,q=el('input').value.trim().toLowerCase();
 document.querySelectorAll('.issue').forEach(a=>{
 a.hidden=!!((kind&&a.dataset.kind!==kind)||!data[a.getAttribute('href')].toLowerCase().includes(q));
 if(!a.hidden)count++;
 });
 el('#count').textContent=count?'共 '+count+' 期':'暂无匹配文章，请试试其他关键词或周期。';
 }
 el('input').oninput=el('select').onchange=filter;
}
const theme=el('#theme');
function label(){theme.textContent=getComputedStyle(document.body).colorScheme==='dark'?'浅色模式':'深色模式'}
label();theme.addEventListener('click',label);
const stories=[...document.querySelectorAll('details')];
if(stories.length){
 const btn=document.createElement('button');theme.before(btn);
 const refresh=()=>btn.textContent=stories.every(d=>d.open)?'全部收起':'全部展开';
 btn.onclick=()=>{const open=!stories.every(d=>d.open);stories.forEach(d=>d.open=open);refresh()};
 stories.forEach(d=>d.addEventListener('toggle',refresh));refresh();
 function jump(){const d=document.getElementById(location.hash.slice(1));if(d?.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}}
 window.addEventListener('hashchange',jump);jump();
 const links=[...document.querySelectorAll('aside a[href^="#"]')];
 function mark(){let current=links.filter(a=>document.getElementById(a.hash.slice(1)).getBoundingClientRect().top<=100).pop()||links[0];links.forEach(a=>a.classList.toggle('active',a===current))}
 mark();window.addEventListener('scroll',mark,{passive:true});
}
