/* ----------------------------
  main.js — interactions & animations
-----------------------------*/

// profile links placeholders (replace with real)
document.getElementById('lnkLinkedIn').href = 'https://www.linkedin.com/in/your-linkedin';
document.getElementById('lnkGithub').href = 'https://github.com/your-github';

// set year
document.getElementById('year').textContent = new Date().getFullYear?.() || (new Date()).getFullYear();

/* ----------------- particles background ----------------- */
(function particles(){
  const canvas = document.getElementById('bgCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = innerWidth;
  let h = canvas.height = innerHeight;
  const N = Math.floor((w*h)/90000);
  const parts = [];
  for(let i=0;i<N;i++){
    parts.push({x:Math.random()*w, y:Math.random()*h, r: Math.random()*1.8+0.4, vx:(Math.random()-0.5)/1.5, vy:(Math.random()-0.5)/1.5, a: Math.random()*0.6+0.06});
  }
  function resize(){ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }
  addEventListener('resize', resize);
  function draw(){
    ctx.clearRect(0,0,w,h);
    parts.forEach(p=>{
      p.x += p.vx; p.y += p.vy;
      if(p.x<0) p.x=w; if(p.x>w) p.x=0;
      if(p.y<0) p.y=h; if(p.y>h) p.y=0;
      ctx.beginPath();
      ctx.fillStyle = `rgba(0,255,136,${p.a})`;
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ----------------- intersection reveal ----------------- */
(function reveal(){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        en.target.classList.add('inview');
        obs.unobserve(en.target);
      }
    });
  },{threshold:0.12});
  document.querySelectorAll('.card, .skill, .project, .about-left, .hero-right').forEach(el=>{
    obs.observe(el);
  });
})();

/* ----------------- tilt hover ----------------- */
(function tilt(){
  const els = document.querySelectorAll('[data-tilt]');
  els.forEach(el=>{
    el.addEventListener('mousemove', e=>{
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left)/r.width;
      const y = (e.clientY - r.top)/r.height;
      const rotY = (x-0.5)*12;
      const rotX = (0.5-y)*8;
      el.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
    });
    el.addEventListener('mouseleave', ()=> el.style.transform = '');
  });
})();

/* ----------------- theme toggle ----------------- */
const themeToggle = document.getElementById('themeToggle');
themeToggle?.addEventListener('click', ()=>{
  document.body.classList.toggle('theme-light');
  themeToggle.textContent = document.body.classList.contains('theme-light') ? 'Light' : 'Dark';
});

/* ----------------- cursor modes ----------------- */
const cursorSelect = document.getElementById('cursorSelect');
const fut = document.getElementById('futuristicCursor');
const mini = document.getElementById('minimalCursor');
let activeCursor = 'futuristic'; // default

function setCursorMode(mode){
  activeCursor = mode;
  fut.style.opacity = mini.style.opacity = 0;
  document.body.style.cursor = 'default';
  if(mode === 'futuristic'){ fut.style.opacity = 1; mini.style.opacity = 0; }
  else if(mode === 'minimal'){ mini.style.opacity = 1; fut.style.opacity = 0; document.body.style.cursor = 'none'; }
  else { fut.style.opacity = mini.style.opacity = 0; document.body.style.cursor = 'default'; }
}
setCursorMode(activeCursor);
cursorSelect?.addEventListener('change', (e)=> setCursorMode(e.target.value));

/* move cursors */
document.addEventListener('mousemove', (e)=>{
  const x = e.clientX, y = e.clientY;
  if(activeCursor === 'futuristic'){
    fut.style.left = (x - fut.offsetWidth/2) + 'px';
    fut.style.top = (y - fut.offsetHeight/2) + 'px';
  } else if(activeCursor === 'minimal'){
    mini.style.left = (x - mini.offsetWidth/2) + 'px';
    mini.style.top = (y - mini.offsetHeight/2) + 'px';
  }
});

/* ----------------- button ripple for normal mode ----------------- */
document.addEventListener('click', (e)=>{
  const target = e.target;
  if(target.closest('.btn') && cursorSelect.value === 'normal'){
    const btn = target.closest('.btn');
    const rect = btn.getBoundingClientRect();
    const span = document.createElement('span');
    span.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    span.style.width = span.style.height = size + 'px';
    span.style.left = (e.clientX - rect.left - size/2) + 'px';
    span.style.top = (e.clientY - rect.top - size/2) + 'px';
    btn.appendChild(span);
    setTimeout(()=> span.remove(), 700);
  }
});

/* ----------------- form handling (mailto fallback) ----------------- */
document.getElementById('sendBtn')?.addEventListener('click', (ev)=>{
  ev.preventDefault();
  const n = document.getElementById('cname').value.trim();
  const em = document.getElementById('cemail').value.trim();
  const msg = document.getElementById('cmsg').value.trim();
  if(!n || !em || !msg){ alert('Please fill all fields'); return; }
  const subject = encodeURIComponent('Freelance inquiry from ' + n);
  const body = encodeURIComponent(`${msg}\n\n---\n${n}\n${em}`);
  window.location.href = `mailto:suyashjain2202@gmail.com?subject=${subject}&body=${body}`;
});

/* ----------------- mobile menu toggle ----------------- */
document.getElementById('menuToggle')?.addEventListener('click', ()=>{
  const nav = document.querySelector('.nav');
  if(!nav) return;
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

/* ----------------- small accessibility: keyboard enter for nav links -> smooth scroll ----------------- */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length > 1){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});
