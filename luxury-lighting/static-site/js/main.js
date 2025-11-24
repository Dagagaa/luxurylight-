// --- existing code ---
document.getElementById('year').textContent = new Date().getFullYear();

function scrollToSection(id){
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
}

const galleryImgs = document.querySelectorAll('[data-large], .gallery img');
const lightbox = document.getElementById('lightbox');
const lbImg = lightbox.querySelector('img');
galleryImgs.forEach(img=>{
  img.addEventListener('click', ()=>{
    lbImg.src = img.src;
    lightbox.style.display='flex';
  });
});
function closeLightbox(e){
  if(e.target === lightbox || e.target === lbImg) {
    lightbox.style.display='none'; 
    lbImg.src='';
  }
}

function handleForm(e){
  e.preventDefault();
  const status = document.getElementById('formStatus');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name||!email||!message){
    status.textContent = 'Please complete required fields';
    return false;
  }
  status.textContent = 'Sending...';
  setTimeout(()=>{
    status.textContent = 'Thanks — we will reply within 2 business days.';
    e.target.reset();
  },800);
  return false;
}

document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape'){ 
    lightbox.style.display='none'; 
    lbImg.src=''; 
  }
});

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (ev)=>{
    ev.preventDefault();
    const id = a.getAttribute('href').substring(1);

    // --- tab-like behavior: show only this section ---
    const allSections = document.querySelectorAll('section');
    allSections.forEach(sec=>{
      if(sec.id === id) {
        sec.style.display = 'block';
      } else {
        sec.style.display = 'none';
      }
    });

    // optional: scroll to top
    window.scrollTo({top:0, behavior:'smooth'});
  });
});

if('loading' in HTMLImageElement.prototype){
  document.querySelectorAll('img').forEach(img=>{
    img.loading='lazy'
  });
}
