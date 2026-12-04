(()=>{
  const button=document.querySelector('.menu-toggle');
  const nav=document.querySelector('#primary-nav');
  if(button && nav){
    const close=()=>{nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');};
    button.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(isOpen));button.setAttribute('aria-label',isOpen?'Close navigation':'Open navigation');});
    nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',close));
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  }
  const year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();
})();
