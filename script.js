// ─── TEMA CLARO / ESCURO ───────────────────────────────────
    const html = document.documentElement;

    // Salva preferência no localStorage
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    function toggleTheme() {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      updateThemeIcon(next);
    }

    function updateThemeIcon(theme) {
      document.querySelector('.theme-toggle').textContent = theme === 'dark' ? '☀' : '☾';
    }

    // ─── STATUS ONLINE/OFFLINE ────────────────────────────────
    // OPÇÃO 1: Manual — mude esta variável para false quando quiser
    // aparecer como offline. Para automatizar, veja os comentários
    // no HTML sobre Firebase Presence.
    const estaOnline = true;

    const badge = document.getElementById('status-badge');
    const statusText = document.getElementById('status-text');

    if (estaOnline) {
      badge.classList.add('online');
      statusText.textContent = 'Online';
    } else {
      badge.classList.add('offline');
      statusText.textContent = 'Offline';
    }