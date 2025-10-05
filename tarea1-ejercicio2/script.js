
    const btn = document.getElementById('toggleBtn');
    const body = document.body;
    const titulo = document.getElementById('titulo');

    btn.addEventListener('click', () => {
      if (body.classList.contains('light')) {
        body.classList.replace('light', 'dark');
        titulo.textContent = 'Modo Oscuro';
        btn.textContent = 'Cambiar a Claro ';
      } else {
        body.classList.replace('dark', 'light');
        titulo.textContent = 'Modo Claro';
        btn.textContent = 'Cambiar a Oscuro ';
      }
    });
  