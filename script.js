(function() {
  // ========== PRELOADER ==========
  const preloader = document.getElementById('preloader');
  const mainContent = document.getElementById('mainContent');
  
  window.addEventListener('load', function() {
    setTimeout(function() {
      if (preloader) {
        preloader.classList.add('hide');
        setTimeout(function() {
          preloader.style.display = 'none';
          if (mainContent) {
            mainContent.style.display = 'block';
          }
        }, 600);
      }
    }, 1500);
  });

  // === ELEMEN DOM ===
  const giftWrapper = document.getElementById('giftWrapper');
  const photoContainer = document.getElementById('photoContainer');
  const letterContainer = document.getElementById('letterContainer');
  const resetBtn = document.getElementById('resetButton');
  const closeLetterBtn = document.getElementById('closeLetterBtn');

  let isOpened = false;
  
  function openGift() {
    if (isOpened) return;

    giftWrapper.classList.add('open-animation');
    
    setTimeout(() => {
      giftWrapper.style.display = 'none';
      photoContainer.classList.remove('hidden-photo');
      setTimeout(() => {
        if (letterContainer) {
          letterContainer.classList.remove('hidden-letter');
          letterContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
      isOpened = true;
      
      burstConfetti();
      playPopSound();
    }, 380);
  }

  function burstConfetti() {
    for (let i = 0; i < 80; i++) {
      const confetti = document.createElement('div');
      const size = 4 + Math.random() * 12;
      confetti.style.position = 'fixed';
      confetti.style.width = `${size}px`;
      confetti.style.height = `${size}px`;
      confetti.style.backgroundColor = `hsl(${15 + Math.random() * 45}, 80%, 65%)`;
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      confetti.style.left = `calc(50% + ${(Math.random() - 0.5) * 280}px)`;
      confetti.style.top = `calc(70% + ${(Math.random() - 0.5) * 120}px)`;
      confetti.style.zIndex = '999';
      confetti.style.pointerEvents = 'none';
      confetti.style.opacity = '0.9';
      document.body.appendChild(confetti);
      
      const animation = confetti.animate([
        { transform: 'translateY(0) scale(1) rotate(0deg)', opacity: 0.9 },
        { transform: `translateY(${-180 + Math.random() * -60}px) translateX(${(Math.random() - 0.5) * 140}px) scale(${0.1 + Math.random() * 0.6}) rotate(${Math.random() * 360}deg)`, opacity: 0 }
      ], {
        duration: 900 + Math.random() * 600,
        easing: 'cubic-bezier(0.2, 0.9, 0.4, 1)',
        fill: 'forwards'
      });
      
      animation.onfinish = () => confetti.remove();
    }
    
    for (let i = 0; i < 50; i++) {
      const glitter = document.createElement('div');
      glitter.style.position = 'fixed';
      glitter.style.width = '3px';
      glitter.style.height = '3px';
      glitter.style.backgroundColor = '#ffddbb';
      glitter.style.borderRadius = '50%';
      glitter.style.left = `calc(50% + ${(Math.random() - 0.5) * 200}px)`;
      glitter.style.top = `calc(70% + ${(Math.random() - 0.5) * 100}px)`;
      glitter.style.zIndex = '998';
      glitter.style.pointerEvents = 'none';
      document.body.appendChild(glitter);
      
      glitter.animate([
        { transform: 'translateY(0)', opacity: 1 },
        { transform: `translateY(${-100 + Math.random() * -80}px) translateX(${(Math.random() - 0.5) * 80}px)`, opacity: 0 }
      ], {
        duration: 600,
        easing: 'ease-out'
      }).onfinish = () => glitter.remove();
    }
  }

  function playPopSound() {
    const popEffect = document.createElement('div');
    popEffect.style.position = 'fixed';
    popEffect.style.top = '50%';
    popEffect.style.left = '50%';
    popEffect.style.width = '100px';
    popEffect.style.height = '100px';
    popEffect.style.borderRadius = '50%';
    popEffect.style.backgroundColor = 'rgba(255,200,180,0.6)';
    popEffect.style.transform = 'translate(-50%, -50%) scale(0)';
    popEffect.style.pointerEvents = 'none';
    popEffect.style.zIndex = '1000';
    document.body.appendChild(popEffect);
    
    popEffect.animate([
      { transform: 'translate(-50%, -50%) scale(0)', opacity: 0.8 },
      { transform: 'translate(-50%, -50%) scale(2.5)', opacity: 0 }
    ], {
      duration: 400,
      easing: 'ease-out'
    }).onfinish = () => popEffect.remove();
  }

  function resetGift() {
    if (!isOpened) return;
    
    giftWrapper.style.display = 'block';
    giftWrapper.classList.remove('open-animation');
    giftWrapper.style.opacity = '';
    giftWrapper.style.transform = '';
    giftWrapper.style.visibility = '';
    
    photoContainer.classList.add('hidden-photo');
    
    if (letterContainer) {
      letterContainer.classList.add('hidden-letter');
    }
    
    isOpened = false;
    
    void giftWrapper.offsetWidth;
    giftWrapper.style.animation = 'none';
    setTimeout(() => {
      giftWrapper.style.animation = '';
    }, 10);
  }

  if (closeLetterBtn) {
    closeLetterBtn.addEventListener('click', () => {
      if (letterContainer) {
        letterContainer.classList.add('hidden-letter');
      }
    });
  }

  if (giftWrapper) {
    giftWrapper.addEventListener('click', (e) => {
      e.stopPropagation();
      openGift();
    });
  }
  
  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resetGift();
    });
  }

  // ========== MEMBUAT BALON & GLITTER ==========
  const bgContainer = document.getElementById('floatingBg');
  
  function createFloatingElements() {
    bgContainer.innerHTML = '';
    
    const balonCount = window.innerWidth < 700 ? 12 : 20;
    const glitterCount = window.innerWidth < 700 ? 35 : 60;
    
    for (let i = 0; i < balonCount; i++) {
      const balon = document.createElement('div');
      balon.classList.add('balloon');
      const sizeW = 30 + Math.random() * 45;
      const sizeH = sizeW * 1.25;
      balon.style.width = `${sizeW}px`;
      balon.style.height = `${sizeH}px`;
      balon.style.left = `${Math.random() * 100}%`;
      balon.style.animationDuration = `${7 + Math.random() * 12}s`;
      balon.style.animationDelay = `${Math.random() * 10}s`;
      balon.style.opacity = 0.3 + Math.random() * 0.4;
      bgContainer.appendChild(balon);
    }
    
    for (let i = 0; i < glitterCount; i++) {
      const glitter = document.createElement('div');
      glitter.classList.add('glitter');
      const size = 3 + Math.random() * 7;
      glitter.style.width = `${size}px`;
      glitter.style.height = `${size}px`;
      glitter.style.left = `${Math.random() * 100}%`;
      glitter.style.animationDuration = `${6 + Math.random() * 14}s`;
      glitter.style.animationDelay = `${Math.random() * 12}s`;
      glitter.style.background = `radial-gradient(circle, #ffe0c0, #ffbba0)`;
      glitter.style.opacity = 0.4 + Math.random() * 0.6;
      bgContainer.appendChild(glitter);
    }
    
    for (let i = 0; i < glitterCount / 2; i++) {
      const star = document.createElement('div');
      star.classList.add('glitter');
      star.style.width = '3px';
      star.style.height = '3px';
      star.style.background = '#ffddbb';
      star.style.boxShadow = '0 0 3px #f3a683';
      star.style.left = `${Math.random() * 100}%`;
      star.style.animationDuration = `${5 + Math.random() * 10}s`;
      star.style.animationDelay = `${Math.random() * 12}s`;
      bgContainer.appendChild(star);
    }
  }
  
  createFloatingElements();
  window.addEventListener('resize', () => {
    createFloatingElements();
  });
})();