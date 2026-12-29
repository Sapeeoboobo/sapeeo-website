(()=>{
const css=document.createElement('style');
css.textContent='.gallery img,.service img{cursor:zoom-in}#lb{border:0;padding:0;margin:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;background:#120600f5}#lb img{width:100%;height:100%;object-fit:contain;padding:56px 12px}#lb button{position:absolute;background:#d9b184;color:#3b1d10;border:0;border-radius:50%;width:44px;height:44px;font-size:24px;cursor:pointer}#lb .x{top:8px;right:8px}#lb .p{left:8px;bottom:8px}#lb .n{right:8px;bottom:8px}';
document.head.append(css);
const d=document.createElement('dialog');d.id='lb';
d.innerHTML='<img alt=""><button class="x" aria-label="Close">×</button><button class="p" aria-label="Previous">‹</button><button class="n" aria-label="Next">›</button>';
document.body.append(d);
let list=[],i=0;const pic=d.querySelector('img');
const show=k=>{i=(k+list.length)%list.length;pic.src=list[i].src;pic.alt=list[i].alt};
document.addEventListener('click',e=>{if(!e.target.matches('.gallery img,.service img'))return;list=[...document.querySelectorAll('.gallery img,.service img')].filter(x=>x.closest('.gallery')===e.target.closest('.gallery'));show(list.indexOf(e.target));d.showModal()});
d.onclick=e=>{const c=e.target.className;if(c==='p')show(i-1);else if(c==='n')show(i+1);else if(e.target!==pic)d.close()};
d.onkeydown=e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)};
})();
