const links=[...document.querySelectorAll('nav a')];
const lab=document.getElementById('lab'),solo=document.getElementById('solo');
function change(){
 const i=Math.max(0,links.findIndex(a=>a.hash===location.hash));
 const title=links[i].textContent.replace(/^\d+\s*/,'').trim(),url='lab'+(i+1)+'/';
 links.forEach((a,j)=>{if(j===i)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(lab.getAttribute('src')!==url)lab.src=url;
 lab.title=title;solo.href=url;document.title=title+' · Replicate Lab';
}
window.addEventListener('hashchange',change);
change();
document.querySelector('nav').addEventListener('keydown',e=>{
 const i=links.indexOf(e.target);if(i<0||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 e.preventDefault();
 const j=e.key==='Home'?0:e.key==='End'?links.length-1:(i+links.length+(e.key==='ArrowRight'?1:-1))%links.length;
 links[j].focus();
});
