// ===== الساعة =====
(function(){
  const elH = document.getElementById('hours');
  const elM = document.getElementById('minutes');
  const elS = document.getElementById('seconds');

  function pad(n){ return n.toString().padStart(2,'0'); }

  function tick(){
    const now = new Date();
    if (elH) elH.textContent = pad(now.getHours());
    if (elM) elM.textContent = pad(now.getMinutes());
    if (elS) elS.textContent = pad(now.getSeconds());

    const ms = now.getMilliseconds();
    setTimeout(tick, 1000 - ms + 5);
  }
  tick();

  // ===== تبديل الثيم =====
  const toggleBtn = document.getElementById('themeToggle');

  if (toggleBtn) {
    // لو في ثيم محفوظ
    const saved = localStorage.getItem('pref-theme'); 
    if (saved === 'light') {
      document.body.classList.add('light-mode');
      toggleBtn.textContent = 'Dark Mode';
      toggleBtn.setAttribute('aria-pressed', 'true');
    }

    toggleBtn.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light-mode');
      toggleBtn.textContent = isLight ? 'Dark Mode' : 'Light Mode';
      toggleBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      localStorage.setItem('pref-theme', isLight ? 'light' : 'dark');
    });
  }
})();
