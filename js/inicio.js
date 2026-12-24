montar('inicio');
$('#catalogo').innerHTML = PRODUTOS.map(cardProduto).join('');
$('#producao').innerHTML = EM_PRODUCAO.map(p => `<div><h3>${esc(p.nome)}</h3><p>${esc(p.texto)}</p></div>`).join('');
$('#planos').innerHTML = PACOTES.map(p => {
  const v = PRECOS[p.id];
  const destino = p.zap ? `href="${zap(p.zap)}" ${FORA}` : p.pedido ? `href="#pedido" data-bot="${esc(p.pedido)}"` : `href="${esc(p.link)}"${p.modo ? ` data-modo="${esc(p.modo)}"` : ''}`;
  return `<article class="plano surge${p.destaque ? ' forte' : ''}"><h3>${esc(p.nome)}</h3><p>${esc(p.texto)}</p>
    <p class="preco">${v ? (p.aPartir ? '<small>A partir de</small> ' : '') + esc(v) : 'Sob consulta'}</p>
    <dl>${Object.entries(p.linhas).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
    <a class="btn${p.destaque ? ' ouro' : ''}" ${destino}>${esc(p.botao)}</a></article>`;
}).join('');
$('#fatos').innerHTML = [['codigo', 'Código aberto'], ['livro', 'Tutorial incluso'], ['suporte', LOJA.suporte + ' de suporte']].map(([i, t]) => `<li>${icone(i)}${esc(t)}</li>`).join('');
$('#perguntas').innerHTML = listaPerguntas(PERGUNTAS.slice(0, 4));
$('#canal-link').href = LOJA.canal;
iniciarPedido();

// Irmãs: silhueta que se revela em cores
const comMouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
$$('.irma').forEach(c => {
  if (comMouse) { c.onmouseenter = () => c.classList.add('viva'); c.onmouseleave = () => c.classList.remove('viva'); return; }
  c.onclick = () => c.classList.toggle('viva');
  new IntersectionObserver((v, o) => { if (v[0].isIntersecting) { o.disconnect(); setTimeout(() => c.classList.add('viva'), 500); } }, { threshold: .8 }).observe(c);
});

// Partículas do banner: poucas, 30 quadros por segundo e só enquanto o banner está na tela
(() => {
  const tela = $('#particulas'), x = tela.getContext('2d');
  if (!x || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let L, A, P = [], ativo = false, antes = 0;
  const nova = y => ({ x: Math.random() * L, y: y ?? Math.random() * A, r: .8 + Math.random() * 1.8, v: 8 + Math.random() * 20, f: Math.random() * 6 });
  const medir = () => { L = tela.width = tela.clientWidth; A = tela.height = tela.clientHeight; P = Array.from({ length: Math.min(38, L / 26 | 0) }, () => nova()); };
  function quadro(t) {
    if (!ativo || document.hidden) { ativo = false; return; }
    requestAnimationFrame(quadro);
    const dt = (t - antes) / 1000;
    if (dt < .032) return;
    antes = t; x.clearRect(0, 0, L, A); x.fillStyle = '#FFCB45';
    P.forEach((p, i) => {
      p.y -= p.v * Math.min(dt, .1); p.x += Math.sin(t / 1600 + p.f) * .25;
      if (p.y < -4) P[i] = nova(A + 4);
      x.globalAlpha = .25 + .5 * Math.abs(Math.sin(t / 900 + p.f));
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.3); x.fill();
    });
  }
  let naTela = false;
  const ligar = () => { if (naTela && !ativo && !document.hidden) { ativo = true; antes = performance.now(); requestAnimationFrame(quadro); } };
  new ResizeObserver(medir).observe(tela);
  new IntersectionObserver(v => { naTela = v[0].isIntersecting; if (naTela) ligar(); else ativo = false; }).observe(tela);
  document.addEventListener('visibilitychange', ligar);
})();
animar();
flutuante(['#topo', '#pedido']);
// O conteúdo é montado depois do carregamento, então refaz o salto para a seção do endereço
if (location.hash.length > 1) { const s = document.getElementById(location.hash.slice(1)); if (s) requestAnimationFrame(() => s.scrollIntoView()); }
