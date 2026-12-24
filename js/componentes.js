/* Peças usadas em todas as páginas: ícones, cabeçalho, rodapé, cards e perguntas. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const zap = texto => `https://wa.me/${LOJA.whatsapp}${texto ? '?text=' + encodeURIComponent(texto) : ''}`;
const FORA = 'target="_blank" rel="noopener"';

const TRACOS = {
  codigo: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6M13.5 4l-3 16"/>',
  livro: '<path d="M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 2h14v-4M9 8h6"/>',
  suporte: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1zM17 20c0 1.5-2 2-4 2"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  certo: '<path d="m4 12.5 5 5L20 6.5"/>',
  aparelho: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10.5 18.5h3"/>'
};
const icone = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRACOS[n]}</svg>`;
const ATOMO = '<svg class="simbolo" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><ellipse cx="32" cy="32" rx="11" ry="29"/><ellipse cx="32" cy="32" rx="11" ry="29" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="11" ry="29" transform="rotate(120 32 32)"/><circle cx="32" cy="32" r="4.5" fill="currentColor" stroke="none"/></svg>';

const produto = id => PRODUTOS.find(p => p.id === id);
const preco = p => { const v = PRECOS[p.id] || PRECOS.basePronta; return v || 'Sob consulta'; };
const aluguel = () => PRECOS.aluguel ? `<small>ou alugue por ${esc(PRECOS.aluguel)}</small>` : '';
const linkProduto = p => `produto.html?bot=${encodeURIComponent(p.id)}`;

function cabecalho(pagina) {
  const casa = pagina === 'inicio' ? '' : 'index.html';
  const itens = [['inicio', 'Início', 'index.html'], ['versoes', 'Versões', casa + '#versoes'], ['pacotes', 'Pacotes', casa + '#pacotes'], ['ajuda', 'Dúvidas', 'ajuda.html']];
  return `<div class="w topo">
    <a class="marca" href="index.html" aria-label="Atomic Versões, página inicial">${ATOMO}<span>ATOMIC<b>VERSÕES</b></span></a>
    <nav id="nav" aria-label="Principal">${itens.map(([id, t, l]) => `<a href="${l}"${id === pagina || (id === 'versoes' && pagina === 'produto') ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<a href="${LOJA.canal}" ${FORA}>Canal</a></nav>
    <a class="btn ouro pedir" href="${casa}#pedido">Solicitar ZIP</a>
    <button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div>`;
}
function rodape() {
  return `<div class="w pe"><div class="marca">${ATOMO}<span>ATOMIC<b>VERSÕES</b></span></div>
    <p>Uma loja da Guizh Bots. Sem vínculo com o WhatsApp ou a Meta.</p>
    <p class="links"><a href="ajuda.html">Ajuda</a><a href="${zap()}" ${FORA}>WhatsApp</a><a href="${LOJA.canal}" ${FORA}>Canal</a></p></div>`;
}
const cardProduto = p => `<article class="bot surge" style="--c:${esc(p.cor)}${p.foco ? ';--foco:' + esc(p.foco) : ''}">
  <a class="bot-arte" href="${linkProduto(p)}" tabindex="-1" aria-hidden="true"><img src="${esc(p.arte)}" width="608" height="548" loading="lazy" alt=""></a>
  <div class="bot-texto">
    <h3>${esc(p.nome)}${p.novo ? ' <span class="novo">Novo</span>' : ''}</h3>
    <p>${esc(p.resumo)}</p>
    <ul class="certos">${p.destaques.map(d => `<li>${icone('certo')}${esc(d)}</li>`).join('')}</ul>
    <p class="tec">${icone('aparelho')}v${esc(p.versao)}<i></i>${esc(p.compatibilidade)}</p>
    <p class="preco">${esc(preco(p))} ${aluguel()}</p>
    <div class="acoes"><a class="btn ouro" href="index.html#pedido" data-bot="${esc(p.nome)}">Solicitar ZIP</a><a class="btn" href="${linkProduto(p)}" aria-label="Ver detalhes de ${esc(p.nome)}">Ver detalhes</a></div>
  </div></article>`;
const listaPerguntas = (l, abre = true) => l.map(([p, r], i) => `<details${abre && !i ? ' open' : ''}><summary>${esc(p)}</summary><p>${esc(r)}</p></details>`).join('');

/* Monta a página e liga menu, entrada ao rolar e botão flutuante */
function montar(pagina) {
  $('#cabecalho').innerHTML = cabecalho(pagina);
  $('#rodape').innerHTML = rodape();
  const nav = $('#nav'), bt = $('.menu');
  const abrir = a => { nav.classList.toggle('aberto', a); bt.setAttribute('aria-expanded', a); bt.textContent = a ? 'Fechar' : 'Menu'; };
  bt.onclick = () => abrir(!nav.classList.contains('aberto'));
  nav.onclick = e => { if (e.target.closest('a')) abrir(false); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });
}
function animar() {
  const itens = $$('.surge');
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('anima');
  const o = new IntersectionObserver(v => v.forEach(i => { if (i.isIntersecting) { o.unobserve(i.target); i.target.classList.add('visto'); } }), { threshold: .1 });
  itens.forEach(i => o.observe(i));
}
function flutuante(alvos) {
  const f = $('#flutua');
  if (!f) return;
  const tela = new Set(), o = new IntersectionObserver(v => {
    v.forEach(i => tela[i.isIntersecting ? 'add' : 'delete'](i.target));
    f.classList.toggle('some', tela.size > 0);
  }, { rootMargin: '-70px 0px -10% 0px' });
  alvos.map(s => $(s)).filter(Boolean).forEach(s => o.observe(s));
}
