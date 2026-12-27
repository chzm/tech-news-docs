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
