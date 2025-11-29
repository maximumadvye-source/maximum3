// Backup of original js/main.js (compatibility + accordion + handlers)
// Original site used DOM handlers; React app now owns interactivity.
document.addEventListener('DOMContentLoaded',function(){
  const btn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if(btn && nav){
    btn.addEventListener('click',()=>{
      nav.style.display = (nav.style.display === 'block') ? 'none' : 'block';
    });
  }
  const form = document.querySelector('.contact-form');
  if(form){
    form.addEventListener('submit',e=>{
      e.preventDefault();
      alert('تم إرسال الرسالة (هذا نموذج تجريبي).');
      form.reset();
    });
  }
  const questions = document.querySelectorAll('.qa .q');
  questions.forEach(q=>{
    q.addEventListener('click', ()=>{
      const a = q.nextElementSibling;
      if(!a) return;
      const showing = a.style.display === 'block';
      document.querySelectorAll('.qa .a').forEach(x=>x.style.display='none');
      a.style.display = showing ? 'none' : 'block';
    });
  });
});
