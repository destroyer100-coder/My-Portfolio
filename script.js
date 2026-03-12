// CURSOR
var cur=document.getElementById('cur'),ring=document.getElementById('cur-ring');
var mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px';});
(function loop(){rx+=(mx-rx)*0.1;ry+=(my-ry)*0.1;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(loop);})();
document.querySelectorAll('a,button,.badge,.stat,.proj-card').forEach(function(el){
  el.addEventListener('mouseenter',function(){ring.style.width='52px';ring.style.height='52px';});
  el.addEventListener('mouseleave',function(){ring.style.width='32px';ring.style.height='32px';});
});

// THEME
function toggleTheme(){
  var html=document.documentElement;
  var dark=html.getAttribute('data-theme')==='dark';
  html.setAttribute('data-theme',dark?'light':'dark');
  document.getElementById('themeIcon').innerHTML=dark?'&#9790;':'&#9788;';
  document.getElementById('themeLabel').textContent=dark?'Dark':'Light';
}

// REVEAL
function checkReveals(){
  document.querySelectorAll('.reveal').forEach(function(el){
    if(el.getBoundingClientRect().top < window.innerHeight-40) el.classList.add('in');
  });
}
window.addEventListener('scroll',checkReveals,{passive:true});
checkReveals();
setTimeout(checkReveals,200);
setTimeout(checkReveals,600);

// SKILL BARS
function checkSkills(){
  document.querySelectorAll('.sk-fill').forEach(function(el){
    if(!el.classList.contains('go') && el.getBoundingClientRect().top < window.innerHeight-20)
      el.classList.add('go');
  });
}
window.addEventListener('scroll',checkSkills,{passive:true});
setTimeout(checkSkills,400);

// FORM - Formspree AJAX
document.getElementById('contactForm').addEventListener('submit',function(e){
  e.preventDefault();
  var btn=document.getElementById('sendBtn');
  var name=document.getElementById('inp-name').value.trim();
  var email=document.getElementById('inp-email').value.trim();
  var msg=document.getElementById('inp-msg').value.trim();
  if(!name||!email||!msg){
    btn.textContent='Fill all fields!';
    btn.style.background='#f87171';btn.style.color='#fff';
    setTimeout(function(){btn.textContent='Send Message \u2192';btn.style.background='';btn.style.color='';},2000);
    return;
  }
  btn.textContent='Sending...';
  btn.disabled=true;
  fetch('https://formspree.io/f/mbdzgnpe',{
    method:'POST',
    headers:{'Accept':'application/json','Content-Type':'application/json'},
    body:JSON.stringify({name:name,email:email,message:msg})
  }).then(function(res){
    if(res.ok){
      btn.textContent='\u2713 Sent to Gmail!';
      btn.style.background='#4ade80';btn.style.color='#0c0c0e';
      document.getElementById('inp-name').value='';
      document.getElementById('inp-email').value='';
      document.getElementById('inp-msg').value='';
      setTimeout(function(){btn.textContent='Send Message \u2192';btn.style.background='';btn.style.color='';btn.disabled=false;},3000);
    } else {
      throw new Error('Server error');
    }
  }).catch(function(){
    btn.textContent='Error! Try again.';
    btn.style.background='#f87171';btn.style.color='#fff';
    setTimeout(function(){btn.textContent='Send Message \u2192';btn.style.background='';btn.style.color='';btn.disabled=false;},3000);
  });
});
