(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Tracking opsional: aktif hanya jika dataLayer (mis. GTM) dipasang secara resmi.
document.addEventListener('click',e=>{const t=e.target.closest('[data-track]');if(t&&t.dataset.track&&window.dataLayer)window.dataLayer.push({event:'td_click',label:t.dataset.track});});
const hd=$('.site-header'),nav=$('#nav'),bg=$('.burger');
addEventListener('scroll',()=>hd.classList.toggle('stuck',scrollY>10),{passive:true});

// Hamburger menu toggle with smooth slide down & smooth scroll
if(bg && nav){
  bg.addEventListener('click',e=>{
    e.stopPropagation();
    const isOpen = nav.classList.toggle('open');
    bg.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  $$('#nav a').forEach(a=>{
    a.addEventListener('click',e=>{
      const href = a.getAttribute('href');
      if(href && href.startsWith('#') && href.length > 1){
        const target = $(href);
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth',block:'start'});
          history.pushState(null,'',href);
        }
      }
      nav.classList.remove('open');
      bg.setAttribute('aria-expanded','false');
    });
  });

  document.addEventListener('click',e=>{
    if(nav.classList.contains('open') && !nav.contains(e.target) && !bg.contains(e.target)){
      nav.classList.remove('open');
      bg.setAttribute('aria-expanded','false');
    }
  });
}

const links=$$('#nav a[href^="#"]');
const navMap={gallery:'events',about:'home'};
const so=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const id=navMap[en.target.id]||en.target.id;links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+id));}}),{rootMargin:'-35% 0px -55% 0px'});
$$('main section[id]').forEach(s=>so.observe(s));
const ro=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');ro.unobserve(en.target);}}),{threshold:.12});
$$('.reveal').forEach(r=>ro.observe(r));
// Carousel
const car=$('#carousel');
if(car){const vp=$('.viewport',car),tr=$('.track',car),sl=$$('.slide',car),dots=$('.dots',car);
 let i=0,timer,resume,sx=null;
 const spv=()=>parseFloat(getComputedStyle(car).getPropertyValue('--spv'))||1;
 const max=()=>Math.max(0,Math.ceil(sl.length-spv()));
 const build=()=>{dots.innerHTML='';for(let k=0;k<=max();k++){const b=document.createElement('button');b.setAttribute('role','tab');b.setAttribute('aria-label','Halaman '+(k+1));b.onclick=()=>{go(k);manual();};dots.appendChild(b);}};
 const go=n=>{i=n>max()?0:n<0?max():n;tr.style.transform=`translateX(${-i*sl[0].offsetWidth}px)`;$$('button',dots).forEach((d,k)=>d.setAttribute('aria-selected',k===i));};
 const stop=()=>clearInterval(timer);
 const play=()=>{stop();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>go(i+1),5000);};
 const manual=()=>{stop();clearTimeout(resume);resume=setTimeout(play,10000);};
 $('.prev',car).onclick=()=>{go(i-1);manual();};$('.next',car).onclick=()=>{go(i+1);manual();};
 car.addEventListener('mouseenter',stop);car.addEventListener('mouseleave',play);car.addEventListener('focusin',stop);car.addEventListener('focusout',play);
 vp.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;stop();},{passive:true});
 vp.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(i+(d<0?1:-1));sx=null;manual();});
 let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();go(Math.min(i,max()));},120);});
 build();go(0);play();}
// Lightbox (supports gallery .g-item and grouped .lb-trigger items for holes, stays, range, facilities)
const lb=$('#lightbox');
if(lb){const media=$('.lb-media',lb),cap=$('figcaption',lb);let activeList=[],k=0,last=null;
 const show=n=>{if(!activeList.length)return;k=(n+activeList.length)%activeList.length;const it=activeList[k];media.innerHTML='';media.appendChild(($('img',it)||$('.ph',it)).cloneNode(true));cap.textContent=it.dataset.caption||'';};
 const open=(list,n)=>{activeList=list;last=document.activeElement;show(n);lb.hidden=false;document.body.style.overflow='hidden';$('.lb-close',lb).focus();};
 const close=()=>{lb.hidden=true;document.body.style.overflow='';last&&last.focus();};
 const gItems=$$('.g-item:not(.g-news)');
 gItems.forEach((b,n)=>b.addEventListener('click',()=>open(gItems,n)));
 $$('.lb-trigger').forEach(b=>b.addEventListener('click',()=>{
   const grp=b.dataset.lbGroup||'default';
   const list=$$(`.lb-trigger[data-lb-group="${grp}"]`).filter(el=>!el.closest('.is-hidden'));
   const idx=Math.max(0,list.indexOf(b));
   open(list,idx);
 }));
 $('.lb-close',lb).onclick=close;$('.prev',lb).onclick=()=>show(k-1);$('.next',lb).onclick=()=>show(k+1);
 lb.addEventListener('click',e=>{if(e.target===lb)close();});
 addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1);});}

// News Reader Modal (Explore Our Experiences — media coverage articles)
const nm=$('#news-modal');
if(nm){
  const nItems=$$('.g-item.g-news');
  const nMedia=$('.nm-media',nm), nMeta=$('.nm-meta',nm), nTitle=$('.nm-title',nm), nSum=$('.nm-summary',nm), nCred=$('.nm-credit',nm), nBtn=$('.nm-btn',nm);
  let nk=0, nLast=null;
  const showNews=n=>{
    if(!nItems.length)return;
    nk=(n+nItems.length)%nItems.length;
    const it=nItems[nk];
    nMedia.innerHTML='';
    const imgEl=$('img',it)||$('.ph',it);
    if(imgEl)nMedia.appendChild(imgEl.cloneNode(true));
    nMeta.textContent=it.dataset.newsMeta||'';
    nTitle.textContent=it.dataset.newsTitle||it.dataset.caption||'';
    nSum.textContent=it.dataset.newsSummary||'';
    nCred.textContent=it.dataset.newsCredit||'';
    if(it.dataset.newsUrl){
      nBtn.href=it.dataset.newsUrl;
      nBtn.textContent=(it.dataset.newsCta||'Read Full Article')+' \u2197';
      nBtn.hidden=false;
    }else{
      nBtn.hidden=true;
    }
  };
  const openNews=n=>{nLast=document.activeElement;showNews(n);nm.hidden=false;document.body.style.overflow='hidden';$('.nm-close',nm).focus();};
  const closeNews=()=>{nm.hidden=true;document.body.style.overflow='';nLast&&nLast.focus();};
  nItems.forEach((b,n)=>b.addEventListener('click',()=>openNews(n)));
  $('.nm-close',nm).onclick=closeNews;
  $('.nm-prev',nm).onclick=()=>showNews(nk-1);
  $('.nm-next',nm).onclick=()=>showNews(nk+1);
  nm.addEventListener('click',e=>{if(e.target===nm)closeNews();});
  addEventListener('keydown',e=>{if(nm.hidden)return;if(e.key==='Escape')closeNews();if(e.key==='ArrowLeft')showNews(nk-1);if(e.key==='ArrowRight')showNews(nk+1);});
}

// Editorial filter tabs (18-Hole Front/Back/All & Stays Hotel/Bungalow/Resort)
$$('[data-tab-group]').forEach(bar=>{
  const key=bar.dataset.tabGroup;
  const grid=$(`[data-filter-grid="${key}"]`);
  if(!grid)return;
  const tabs=$$('.ed-tab',bar);
  const cards=$$('[data-cat]',grid);
  tabs.forEach(tab=>tab.addEventListener('click',()=>{
    const f=tab.dataset.filter;
    tabs.forEach(t=>{const on=t===tab;t.classList.toggle('active',on);t.setAttribute('aria-selected',on?'true':'false');});
    cards.forEach(c=>{const show=f==='all'||c.dataset.cat===f;c.classList.toggle('is-hidden',!show);});
  }));
});
// Inquiry form: validasi lalu langsung kirim ke WhatsApp (+62 811-3503-121) & simpan ke server
const f=$('#inquiry');
if(f){const st=$('.status',f);f.addEventListener('submit',async e=>{e.preventDefault();st.className='status';
 const isId=(document.documentElement.lang||'en').toLowerCase()==='id';
 const fd=new FormData(f);
 const name=String(fd.get('name')||'').trim();
 const company=String(fd.get('company')||'').trim();
 const contact=String(fd.get('contact')||'').trim();
 const topic=String(fd.get('topic')||'').trim();
 const message=String(fd.get('message')||'').trim();
 if(name.length<2){st.textContent=isId?'Isi nama lengkap Anda.':'Please enter your full name.';st.classList.add('err');return;}
 if(contact.length<6){st.textContent=isId?'Isi nomor WhatsApp atau email yang valid.':'Please enter a valid WhatsApp number or email.';st.classList.add('err');return;}
 if(message.length<5){st.textContent=isId?'Tulis pesan atau detail kebutuhan Anda.':'Please enter your inquiry details.';st.classList.add('err');return;}
 const waNum=(f.dataset.wa||'628113503121').replace(/\D/g,'');
 const lines=isId
   ? ['Halo Tim Sales Taman Dayu, saya ingin mengirim inquiry:',`• Nama: ${name}`,company?`• Perusahaan: ${company}`:null,`• Kontak: ${contact}`,`• Layanan: ${topic}`,`• Pesan: ${message}`]
   : ['Hello Taman Dayu Sales Team, I would like to send an inquiry:',`• Name: ${name}`,company?`• Company: ${company}`:null,`• Contact: ${contact}`,`• Service: ${topic}`,`• Message: ${message}`];
 const waUrl=`https://wa.me/${waNum}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
 window.open(waUrl,'_blank','noopener,noreferrer');
 st.textContent=isId?'Mengarahkan ke WhatsApp (+62 811-3503-121)…':'Opening WhatsApp (+62 811-3503-121)…';
 st.classList.add('ok');
 const btn=$('button[type=submit]',f);btn.disabled=true;
 try{await fetch(f.action,{method:'POST',headers:{'Accept':'application/json'},body:fd});window.dataLayer&&window.dataLayer.push({event:'td_inquiry_success'});}catch(x){}
 f.reset();
 const sel=$('select[name=topic]',f);if(sel){const cb=$('.cselect-btn',f);if(cb&&sel.options[0])cb.textContent=sel.options[0].text;}
 btn.disabled=false;});}
// Hero photo slideshow — full-bleed auto-rotate every 4.5 s
(()=>{
  const heroEl=$('.hero');
  if(!heroEl)return;
  const slides=$$('.hero-slide',heroEl);
  const dots  =$$('.hero-dot',heroEl);
  const currEl=$('.counter-curr',heroEl);
  if(!slides.length)return;
  let cur=0,timer;

  const go=n=>{
    slides[cur].classList.remove('active');
    if(dots[cur]){
      dots[cur].classList.remove('active');
      dots[cur].setAttribute('aria-selected','false');
    }
    cur=(n+slides.length)%slides.length;
    slides[cur].classList.add('active');
    if(dots[cur]){
      dots[cur].classList.add('active');
      dots[cur].setAttribute('aria-selected','true');
    }
    if(currEl){
      currEl.textContent=String(cur+1).padStart(2,'0');
    }
  };

  const play=()=>{
    clearInterval(timer);
    timer=setInterval(()=>go(cur+1),4500);
  };

  // Manual dot navigation
  dots.forEach((d,i)=>d.addEventListener('click',()=>{
    go(i);
    play();
  }));

  // Touch swipe on mobile
  let sx=null;
  heroEl.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;},{passive:true});
  heroEl.addEventListener('touchend',e=>{
    if(sx===null)return;
    const d=e.changedTouches[0].clientX-sx;
    if(Math.abs(d)>40){
      go(cur+(d<0?1:-1));
      play();
    }
    sx=null;
  });

  play();
})();
// Modal video (konten dimuat hanya saat dibuka, dibuang saat ditutup)
const vm=$('#vmodal');
if(vm){const box=$('.vbox',vm);let last=null;
 const close=()=>{vm.hidden=true;box.innerHTML='';document.body.style.overflow='';last&&last.focus();};
 $$('[data-video-src]').forEach(b=>b.addEventListener('click',()=>{last=b;let el;
  if(b.dataset.videoType==='yt'){el=document.createElement('iframe');el.src=b.dataset.videoSrc;el.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';el.allowFullscreen=true;el.title='Video Taman Dayu';}
  else{el=document.createElement('video');el.src=b.dataset.videoSrc;el.controls=true;el.autoplay=true;el.playsInline=true;}
  box.appendChild(el);vm.hidden=false;document.body.style.overflow='hidden';$('.vclose',vm).focus();}));
 $('.vclose',vm).onclick=close;vm.addEventListener('click',e=>{if(e.target===vm)close();});
 addEventListener('keydown',e=>{if(!vm.hidden&&e.key==='Escape')close();});}
})();

// Custom styled dropdown (replaces the plain white native list; native <select> stays in sync for form submit)
(function(){
  document.querySelectorAll('.inquiry select').forEach(function(sel){
    var wrap=document.createElement('div');wrap.className='cselect';
    var btn=document.createElement('button');btn.type='button';btn.className='cselect-btn';
    btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');
    var list=document.createElement('ul');list.className='cselect-list';list.setAttribute('role','listbox');
    function setVal(i,fire){
      sel.selectedIndex=i;btn.textContent=sel.options[i].text;
      list.querySelectorAll('li').forEach(function(li,k){li.setAttribute('aria-selected',k===i?'true':'false');});
      if(fire)sel.dispatchEvent(new Event('change',{bubbles:true}));
    }
    Array.prototype.forEach.call(sel.options,function(o,i){
      var li=document.createElement('li');li.setAttribute('role','option');li.textContent=o.text;
      li.addEventListener('click',function(e){e.stopPropagation();setVal(i,true);close();btn.focus();});
      list.appendChild(li);
    });
    function open(){wrap.classList.add('open');btn.setAttribute('aria-expanded','true');}
    function close(){wrap.classList.remove('open');btn.setAttribute('aria-expanded','false');}
    btn.addEventListener('click',function(){wrap.classList.contains('open')?close():open();});
    document.addEventListener('click',function(e){if(!wrap.contains(e.target))close();});
    wrap.addEventListener('keydown',function(e){
      if(e.key==='Escape'){close();btn.focus();}
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();var n=sel.selectedIndex+(e.key==='ArrowDown'?1:-1);if(n>=0&&n<sel.options.length)setVal(n,true);}
    });
    sel.classList.add('cselect-native');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
    sel.parentNode.insertBefore(wrap,sel.nextSibling);wrap.appendChild(btn);wrap.appendChild(list);
    setVal(sel.selectedIndex,false);
  });
})();
