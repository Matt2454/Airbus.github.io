document.addEventListener('DOMContentLoaded',function(){
  // menu toggle for small screens
  var btn=document.getElementById('menuToggle');
  var nav=document.getElementById('mainNav');
  btn.addEventListener('click',function(){
    var expanded=this.getAttribute('aria-expanded')==='true';
    this.setAttribute('aria-expanded',!expanded);
    nav.classList.toggle('open');
  });

  // Inject latest Airbus newsroom items (paraphrased summaries and links)
  var news = [
    {title: 'Airbus and Thai Airways extend FHS component support agreement to A321neo fleet', date: '2026-02-04', excerpt: 'Airbus extends component support coverage for Thai Airways’ A321neo fleet to enhance operational readiness and reliability.', url: 'https://www.airbus.com/en/newsroom/press-releases/2026-02-airbus-and-thai-airways-extend-fhs-component-support-agreement-to-a321neo-fleet', thumb: 'assets/Thai Airways newsletter_1.png'},
    {title: 'Tigerair Taiwan orders four Airbus A321neo', date: '2026-02-04', excerpt: 'Tigerair Taiwan places a firm order for four A321neo aircraft to grow regional capacity and efficiency.', url: 'https://www.airbus.com/en/newsroom/press-releases/2026-02-tigerair-taiwan-orders-four-airbus-a321neo', thumb: 'assets/Tigerair A321_1.png'},
    {title: 'Airbus, Singapore achieve world-first on A330 MRTT auto-refuelling full certification', date: '2026-02-04', excerpt: 'Airbus and Singapore secure full certification for automated aerial refuelling on the A330 MRTT, a milestone for air-to-air refuelling technology.', url: 'https://www.airbus.com/en/newsroom/press-releases/2026-02-airbus-singapore-achieve-world-first-on-a330-mrtt-auto-refuelling-full-certification', thumb: 'assets/A330 MRTT_1.png'},
    {title: 'The French Navy to become first operator of Airbus\' Aliaca vertical uncrewed aerial system', date: '2026-02-03', excerpt: 'The French Navy selects Airbus Aliaca VUAS, representing the first operational deployment of this vertical uncrewed aerial capability.', url: 'https://www.airbus.com/en/newsroom/press-releases/2026-02-the-french-navy-to-become-first-operator-of-airbus-aliaca-vertical-uncrewed-aerial-system', thumb: 'assets/Airbus Aliaca_1.png'},
    {title: 'Singapore to establish world\'s first airport testbed for next-generation propulsion technologies', date: '2026-02-02', excerpt: 'A new airport testbed in Singapore will accelerate testing of next-generation propulsion and sustainable aviation technologies in partnership with industry.', url: 'https://www.airbus.com/en/newsroom/press-releases/2026-02-singapore-to-establish-worlds-first-airport-testbed-for-next-generation-propulsion-technologies', thumb: 'assets/next gen propulsion system Airbus_1.png'},
    {title: 'Decarbonising air travel in Asia-Pacific with SAF', date: '2026-02-02', excerpt: 'A feature on how sustainable aviation fuel (SAF) adoption across Asia-Pacific supports emission reductions and airline decarbonisation strategies.', url: 'https://www.airbus.com/en/newsroom/stories/2026-02-decarbonising-air-travel-in-asia-pacific-with-saf', thumb: 'assets/SAF Airbus_1.png'}
  ];

  var grid = document.getElementById('newsGrid');
  news.forEach(function(n){
    var card = document.createElement('article'); card.className = 'news-card';
    if(n.thumb){
      var img = document.createElement('div'); img.style.backgroundImage = 'url("'+n.thumb+'")'; img.style.height = '120px'; img.style.backgroundSize = 'cover'; img.style.backgroundPosition = 'center'; img.style.borderRadius = '6px'; img.style.marginBottom = '8px'; card.appendChild(img);
    }
    var h4 = document.createElement('h4'); h4.textContent = sentenceCase(n.title); card.appendChild(h4);
    var p = document.createElement('p'); p.className = 'meta'; p.textContent = n.date; card.appendChild(p);
    var ex = document.createElement('p'); ex.textContent = sentenceCase(n.excerpt); card.appendChild(ex);
    if(n.url){
      var link = document.createElement('a'); link.href = n.url; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = 'Read original'; link.style.display = 'inline-block'; link.style.marginTop = '8px'; link.style.color = 'var(--brand)'; link.style.fontWeight = '600'; card.appendChild(link);
    }
    grid.appendChild(card);
  });

  // ensure elements marked with data-sentence follow sentence-case rules
  document.querySelectorAll('[data-sentence]').forEach(function(el){el.textContent=sentenceCase(el.textContent)});

  function sentenceCase(s){
    if(!s) return s;
    s=s.toLowerCase();
    return s.charAt(0).toUpperCase()+s.slice(1);
  }
  // close nav when a link is clicked (mobile)
  document.querySelectorAll('#mainNav a').forEach(function(a){
    a.addEventListener('click',function(){
      if(window.innerWidth<=800){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}
    });
  });

  // Smooth scrolling for internal anchors and close mobile nav when used
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      var href = this.getAttribute('href');
      if(!href || href === '#') return; // ignore empty hashes
      var target = document.querySelector(href);
      if(target){
        e.preventDefault();
        var header = document.querySelector('.site-header');
        var offset = (header && header.offsetHeight) ? header.offsetHeight + 12 : 12;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
        try{ history.replaceState(null, '', href); }catch(err){}
        if(window.innerWidth<=800){ nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }
      }
    });
  });

  // Image error fallback: replace broken img srcs with a reliable placeholder
  document.querySelectorAll('img').forEach(function(img){
    img.addEventListener('error',function(){
      this.src = 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?q=80&w=1400&auto=format&fit=crop';
      this.classList.add('reveal');
    });
  });

  // reveal on scroll for elements with .reveal
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); } });
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  // Scroll-to-top button behavior (if present)
  var scrollBtn = document.getElementById('scrollTop');
  if(scrollBtn){
    window.addEventListener('scroll', function(){
      if(window.pageYOffset > 320) scrollBtn.classList.add('show'); else scrollBtn.classList.remove('show');
    });
    scrollBtn.addEventListener('click', function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  }

  // Form validation & submission for careers inquiry form
  var inquiryForm = document.querySelector('form');
  if(inquiryForm){
    inquiryForm.addEventListener('submit', function(e){
      e.preventDefault();
      var inputs = this.querySelectorAll('input[required], textarea[required], select[required]');
      var isValid = true;
      var emailInput = this.querySelector('input[type="email"]');
      
      inputs.forEach(function(input){
        if(!input.value.trim()){
          input.style.borderColor = '#dc2626';
          isValid = false;
        } else {
          input.style.borderColor = '#e6e9ef';
        }
      });
      
      // Email validation
      if(emailInput && !isValidEmail(emailInput.value)){
        emailInput.style.borderColor = '#dc2626';
        isValid = false;
      }
      
      if(isValid){
        showFormMessage(this, 'Thank you! We\'ll review your inquiry and get back to you soon.', 'success');
        this.reset();
        setTimeout(function(){ inquiryForm.style.display = 'none'; }, 2000);
      } else {
        showFormMessage(this, 'Please fill in all required fields with valid information.', 'error');
      }
    });
  }

  function isValidEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFormMessage(formEl, message, type){
    var existing = formEl.parentElement.querySelector('.form-message');
    if(existing) existing.remove();
    var msgDiv = document.createElement('div');
    msgDiv.className = 'form-message ' + type;
    msgDiv.textContent = message;
    msgDiv.setAttribute('role', 'alert');
    formEl.parentElement.insertBefore(msgDiv, formEl);
    if(type === 'error') msgDiv.focus();
  }

  // Keyboard navigation for search
  if(searchInput){
    searchInput.addEventListener('keydown', function(e){
      if(e.key === 'Escape') this.value = '';
    });
  }
});
