montar('produto');
const p = produto(new URLSearchParams(location.search).get('bot'));
if (!p) {
  document.title = 'Bot não encontrado | Atomic Versões';
  $('#produto').innerHTML = `<section class="faixa w"><h1>Esse bot não está no catálogo.</h1><p class="intro">Veja os que estão disponíveis:</p><div class="catalogo">${PRODUTOS.map(cardProduto).join('')}</div></section>`;
  $('#flutua').remove();
} else {
  document.title = `${p.nome} | Atomic Versões`;
  $('meta[name=description]').content = p.descricao;
  const pedir = `index.html?bot=${encodeURIComponent(p.id)}#pedido`;
  $('#flutua').href = pedir;
  const prints = p.capturas.length
    ? `<div class="capturas">${p.capturas.map((c, i) => `<img src="${esc(c)}" loading="lazy" alt="Captura ${i + 1} do bot ${esc(p.nome)}">`).join('')}</div>`
    : `<div class="aviso"><p>As capturas deste bot ainda não foram publicadas. Quer ver o menu antes de comprar? Peça no WhatsApp.</p><a class="btn" href="${zap(`Olá! Queria ver prints d${p.artigo} ${p.nome} antes de comprar.`)}" ${FORA}>Pedir prints</a></div>`;
  $('#produto').innerHTML = `<div class="w" style="--c:${esc(p.cor)}">
    <p class="trilha"><a href="index.html#versoes">Versões</a> / ${esc(p.nome)}</p>
    <section class="ficha-bot" id="ficha">
      <div class="quadro"><img src="${esc(p.arte)}" width="608" height="548" alt="${esc(p.arteAlt)}"></div>
      <div><h1>${esc(p.nome)}</h1><p class="intro">${esc(p.descricao)}</p>
        <p class="preco">${esc(preco(p))} ${aluguel()}</p>
        <div class="acoes"><a class="btn ouro" href="${pedir}">Solicitar ZIP</a><a class="btn" href="${zap(`Olá! Tenho uma dúvida sobre ${p.artigo} ${p.nome}: `)}" ${FORA}>Tirar dúvida</a></div>
        <dl class="tecnica"><div><dt>Versão</dt><dd>v${esc(p.versao)}</dd></div><div><dt>Arquivo</dt><dd class="mono">${esc(p.arquivo)}</dd></div><div><dt>Roda em</dt><dd>${esc(p.compatibilidade)}</dd></div><div><dt>Suporte</dt><dd>${esc(LOJA.suporte)}</dd></div></dl>
      </div>
    </section>
    <section class="bloco surge"><h2>Funcionalidades</h2><ul class="funcoes">${p.funcoes.map(f => `<li>${icone('certo')}${esc(f)}</li>`).join('')}</ul></section>
    <section class="bloco surge"><h2>Capturas de tela</h2>${prints}</section>
    <section class="bloco duas"><div class="surge"><h2>Requisitos</h2><ul class="certos">${p.requisitos.map(r => `<li>${icone('certo')}${esc(r)}</li>`).join('')}</ul></div>
      <div class="surge"><h2>Instalação</h2><ol class="passos-guia">${GUIAS[0].passos.map(t => `<li>${esc(t)}</li>`).join('')}</ol><p><a href="ajuda.html#configurar">Ver como configurar e atualizar</a></p></div></section>
    <section class="bloco duas surge"><h2>Perguntas frequentes</h2><div>${listaPerguntas(PERGUNTAS)}</div></section>
    <section class="bloco"><h2>Veja também</h2><div class="catalogo dois">${PRODUTOS.filter(x => x !== p).map(cardProduto).join('')}</div></section></div>`;
  flutuante(['#ficha .acoes']);
}
// Nesta página, "Solicitar ZIP" dos cards leva o bot no endereço
$$('[data-bot]').forEach(a => { const x = PRODUTOS.find(y => y.nome === a.dataset.bot); if (x) a.href = `index.html?bot=${x.id}#pedido`; });
animar();
