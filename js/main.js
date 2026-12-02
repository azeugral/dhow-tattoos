(function () {
  var d = document, WA = '5534999119060';
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero: da pele à obra inteira, com a ficha de museu ----------
     Cada obra abre num close (o rosto da peça) e afasta até inteira em ~1,3 s.
     Ciclo de 5 s. Só transform/opacity. */
  var hero = d.getElementById('inicio');
  var OBRAS_H = [
    { n: 'p17', f: [.55, .42], z: 3.0, alt: 'Costas inteiras fechadas com a palavra Morte', a: ['Morte', 'Preto e cinza e letras'], b: ['Costas inteiras', 'Fechamento'] },
    { n: 'l08', f: [.6, .62], z: 3.0, alt: 'Letras Sempre foi Deus tatuadas na mão', a: ['Sempre foi Deus', 'Letras customizadas'], b: ['Mão', 'Criadas na hora'] },
    { n: 'p52', f: [.32, .34], z: 3.2, alt: 'Jesus Cristo em oração tatuado no braço', a: ['Jesus Cristo', 'Realismo preto e cinza'], b: ['Braço', 'Tema religioso'] },
    { n: 'p61', f: [.36, .3], z: 3.2, alt: 'Palhaço tatuado no antebraço', a: ['Palhaço', 'Realismo preto e cinza'], b: ['Antebraço', 'Fechamento'] },
    { n: 'l32', f: [.72, .78], z: 3.0, alt: 'Iluminado por Deus tatuado no peito', a: ['Iluminado por Deus', 'Lettering'], b: ['Peito', 'Início de fechamento'] },
    { n: 'p20', f: [.47, .5], z: 3.0, alt: 'Olho e Santa Ceia tatuados nas costas', a: ['Olho e Santa Ceia', 'Preto e cinza'], b: ['Costas', 'Projeto exclusivo'] },
    { n: 'p37', f: [.56, .64], z: 3.0, alt: 'Freddy Krueger tatuado no braço', a: ['Freddy Krueger', 'Realismo preto e cinza'], b: ['Braço', 'Terror'] },
    { n: 'l17', f: [.6, .78], z: 3.0, alt: 'Sobrenome em letra gótica tatuado nas costas', a: ['Sobrenome', 'Letra gótica'], b: ['Costas', 'Lettering'] }
  ];
  var CICLO = 5000, ZOOM = 1300, EASE = 'cubic-bezier(.2,.75,.1,1)';
  var jan = d.getElementById('qJanela'), fR = d.getElementById('fichaA'), fP = d.getElementById('fichaB');
  OBRAS_H.forEach(function (o) { var im = new Image(); im.src = 'img/h/' + o.n + '.webp'; o.im = im; });
  function ficha(el, v) {
    el.classList.add('troca');
    setTimeout(function () { el.querySelector('.f-t').textContent = v[0]; el.querySelector('.f-s').textContent = v[1]; el.classList.remove('troca'); }, 300);
  }
  function abrir(i, primeira) {
    var o = OBRAS_H[i], im = jan.querySelector('img:last-child');
    if (!primeira) {
      im = d.createElement('img'); im.src = o.im.src; im.alt = o.alt; im.width = 1179; im.height = 1474;
      jan.appendChild(im);
      var velhas = [].slice.call(jan.querySelectorAll('img')).slice(0, -1);
      setTimeout(function () { velhas.forEach(function (v) { v.remove(); }); }, 450);
      ficha(fR, o.a); ficha(fP, o.b);
    }
    im.style.transformOrigin = (o.f[0] * 100) + '% ' + (o.f[1] * 100) + '%';
    im.animate([{ transform: 'scale(' + o.z + ')', opacity: 0 }, { opacity: 1, offset: .16 }, { transform: 'scale(1)', opacity: 1 }],
      { duration: ZOOM, easing: EASE, fill: 'both' });
    im.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.03)' }], { duration: CICLO - ZOOM, delay: ZOOM, easing: 'linear', fill: 'forwards' });
  }
  if (!reduz) {
    var atual = 0, vis = true;
    new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(jan);
    abrir(0, true);
    setInterval(function () { if (!vis || d.hidden) return; atual = (atual + 1) % OBRAS_H.length; abrir(atual); }, CICLO);
  }
  requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('pronto'); }, 30); });

  /* ---------- topo e gaveta ---------- */
  var topo = d.getElementById('topo'), gav = d.getElementById('gaveta'), burger = d.getElementById('burger');
  function rolar() { topo.classList.toggle('solido', scrollY > 30); }
  addEventListener('scroll', rolar, { passive: true }); rolar();
  function gaveta(a) { gav.hidden = !a; burger.setAttribute('aria-expanded', a); burger.setAttribute('aria-label', a ? 'Fechar menu' : 'Abrir menu'); d.body.style.overflow = a ? 'hidden' : ''; }
  burger.addEventListener('click', function () { gaveta(gav.hidden); });
  gav.addEventListener('click', function (e) { if (e.target.closest('a')) gaveta(false); });

  /* ---------- entrada ao rolar ---------- */
  var io = new IntersectionObserver(function (es) {
    var meio = innerWidth / 2; es.forEach(function (e) { if (!e.isIntersecting) return; var r = e.boundingClientRect, dist = Math.abs(r.left + r.width / 2 - meio) / meio; e.target.style.transitionDelay = Math.round(Math.min(1, dist) * 240) + 'ms'; e.target.classList.add('vis'); io.unobserve(e.target); });
  }, { rootMargin: '0px 0px -6% 0px' });
  function observar() { d.querySelectorAll('.rev:not(.vis),.item:not(.vis)').forEach(function (el) { io.observe(el); }); }

  /* ---------- cicatrizadas ---------- */
  var CIC = [['c13','Jesus no ombro'],['c21','Guiado por Deus na mão'],['c20','Jesus na perna'],['c07','Retratos e letras no peito'],['c08','Braço religioso'],['c03','Antebraço em pele morena'],['c11','Letras no pescoço'],['c15','Letras no antebraço']];
  var cic = d.getElementById('cic');
  CIC.forEach(function (c) { var f = d.createElement('figure'); f.className = 'rev'; f.innerHTML = '<div class="fr"><img src="img/c/' + c[0] + '.webp" alt="' + c[1] + ', tatuagem cicatrizada" width="720" height="900"></div><figcaption>' + c[1] + '</figcaption>'; cic.appendChild(f); });

  /* ---------- portfólio ---------- */
  var grade = d.getElementById('grade'), mais = d.getElementById('mais'), filtro = 'todos';
  var passoN = matchMedia('(max-width:640px)').matches ? 12 : 24, limite = passoN;
  OBRAS.forEach(function (p, i) {
    var f = d.createElement('figure'); f.className = 'item'; f.tabIndex = 0; f.dataset.i = i;
    f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Ampliar: ' + p.t);
    f.innerHTML = '<div class="fr"><img src="img/p/' + p.c + '.webp" alt="' + p.t + ', tatuagem de Dhow Tattoos" width="720" height="900"></div>';
    grade.appendChild(f);
  });
  var itens = [].slice.call(grade.children);
  function visiveis() { return itens.filter(function (el) { return filtro === 'todos' || OBRAS[el.dataset.i].f === filtro; }); }
  function aplicar() {
    var v = visiveis();
    itens.forEach(function (el) { el.classList.add('sai'); });
    v.forEach(function (el, k) { if (k < limite) el.classList.remove('sai'); });
    mais.hidden = v.length <= limite;
    observar();
  }
  aplicar();
  mais.addEventListener('click', function () { limite += passoN; aplicar(); });
  d.querySelectorAll('.filtros button').forEach(function (b) {
    b.addEventListener('click', function () {
      d.querySelectorAll('.filtros button').forEach(function (x) { x.classList.toggle('on', x === b); });
      filtro = b.dataset.f; limite = passoN; aplicar();
    });
  });

  /* lightbox */
  var lb = d.getElementById('lb'), lbImg = d.getElementById('lbImg'), lbCap = d.getElementById('lbCap'), at = 0, lista = [];
  function abrirLb(i) { lista = visiveis().map(function (el) { return +el.dataset.i; }); at = Math.max(0, lista.indexOf(i)); mostrar(); lb.hidden = false; d.body.style.overflow = 'hidden'; }
  function mostrar() { var p = OBRAS[lista[at]]; lbImg.src = 'img/g/' + p.c + '.webp'; lbImg.alt = p.t + ', tatuagem de Dhow Tattoos'; lbCap.textContent = p.t; }
  function passo(n) { at = (at + n + lista.length) % lista.length; mostrar(); }
  function fechar() { lb.hidden = true; d.body.style.overflow = ''; }
  grade.addEventListener('click', function (e) { var f = e.target.closest('.item'); if (f) abrirLb(+f.dataset.i); });
  grade.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { var f = e.target.closest('.item'); if (f) { e.preventDefault(); abrirLb(+f.dataset.i); } } });
  d.getElementById('lbX').onclick = fechar;
  d.getElementById('lbP').onclick = function () { passo(-1); };
  d.getElementById('lbS').onclick = function () { passo(1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) fechar(); });
  addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') fechar(); if (e.key === 'ArrowLeft') passo(-1); if (e.key === 'ArrowRight') passo(1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 45) passo(dx < 0 ? 1 : -1); tx = null; });

  /* "Quero uma assim": preenche a ideia e leva ao formulário */
  var form = d.getElementById('form'), erro = d.getElementById('erro'), ideia = d.getElementById('ideia');
  d.getElementById('lbQuero').addEventListener('click', function () {
    var p = OBRAS[lista[at]];
    ideia.value = 'Quero uma tatuagem parecida com "' + p.t + '", que vi no seu portfólio. ';
    var mapa = { fech: 'Fechamento', rel: 'Religiosa', let: 'Letras / frase', ret: 'Realismo preto e cinza' };
    var r = form.querySelector('input[name=estilo][value="' + mapa[p.f] + '"]'); if (r) r.checked = true;
    fechar();
    form.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { form.nome.focus({ preventScroll: true }); }, 700);
  });

  /* ---------- pedido pelo WhatsApp ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form), nome = (f.get('nome') || '').trim();
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    var l = ['Olá, Dhow! Sou *' + nome + '* e quero um orçamento.', '',
      '*Estilo:* ' + f.get('estilo'),
      '*Cobertura/reforma:* ' + f.get('cob'),
      '*Local:* ' + ((f.get('local') || '').trim() || 'a definir'),
      '*Tamanho:* ' + f.get('tamanho'),
      '*Disponibilidade:* ' + f.get('quando')];
    var txt = (f.get('ideia') || '').trim();
    if (txt) l.push('', '*Ideia:* ' + txt);
    l.push('', '(pedido enviado pelo site)');
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(l.join('\n')), '_blank', 'noopener');
  });
})();
