const root=document.documentElement,langButton=document.getElementById('lang'),zh=()=>root.lang==='zh',onLang=[];
function speak(l){root.lang=l;langButton.textContent=zh()?'English':'中文';document.title=document.body.dataset[l]||document.title;try{localStorage.setItem('ripple-lang',l)}catch{}for(const f of onLang)f()}
speak(root.lang==='zh'?'zh':'en');langButton.onclick=()=>speak(zh()?'en':'zh');
{const m=document.querySelector('.menu');document.addEventListener('click',e=>{if(!m.contains(e.target))m.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;m.firstElementChild.focus()}})}
/* Copying also works in older browsers and without permission. */
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;left:-999px;top:0';document.body.append(a);a.select();a.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}}
