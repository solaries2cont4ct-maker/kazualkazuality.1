/* Zoom das obras com passador: setas na tela, teclado e deslizar no celular */
(function () {
  const obras = [...document.querySelectorAll('#trabalhos .work')];
  const visor = document.getElementById('visor');
  const img = visor.querySelector('img');
  const legenda = visor.querySelector('.lightbox-caption');
  const contador = visor.querySelector('.visor-contador');
  const links = obras.map(o => o.querySelector('.work-image'));
  let atual = -1;

  function mostrar() {
    atual = links.findIndex(a => a.getAttribute('href') === location.hash);
    visor.classList.toggle('ativo', atual >= 0);
    if (atual < 0) return;
    const original = links[atual].querySelector('img');
    img.src = original.getAttribute('src');
    img.alt = original.alt;
    legenda.innerHTML = obras[atual].querySelector('figcaption').innerHTML;
    contador.textContent = (atual + 1) + ' / ' + obras.length;
  }

  function passar(passo) {
    if (atual < 0) return;
    const i = (atual + passo + obras.length) % obras.length;
    history.replaceState(null, '', links[i].getAttribute('href'));
    mostrar();
  }

  visor.querySelector('.visor-ant').addEventListener('click', () => passar(-1));
  visor.querySelector('.visor-prox').addEventListener('click', () => passar(1));
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') passar(-1);
    if (e.key === 'ArrowRight') passar(1);
  });

  let inicio = null;
  visor.addEventListener('touchstart', e => {
    inicio = e.touches.length === 1 ? e.touches[0].clientX : null;
  }, { passive: true });
  visor.addEventListener('touchend', e => {
    if (inicio === null) return;
    const d = e.changedTouches[0].clientX - inicio;
    if (Math.abs(d) > 50) passar(d < 0 ? 1 : -1);
  });

  window.addEventListener('hashchange', mostrar);
  mostrar();
})();
