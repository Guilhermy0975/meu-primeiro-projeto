/* Formulário de pedido: monta a mensagem e abre o WhatsApp. Nada é enviado a servidor. */
function iniciarPedido() {
  const form = $('#form'), celular = matchMedia('(max-width:760px)');
  const opcoes = (nome, tipo, lista) => `<div class="ops">${lista.map(o => `<label><input type="${tipo}" name="${nome}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div>`;
  const nomes = PRODUTOS.map(p => p.nome);
  form.innerHTML = `<div class="conta" id="conta"><span></span><i></i></div>
    <fieldset class="passo"><legend>Qual bot você quer?</legend>${opcoes('bot', 'radio', [...nomes, 'Combo', 'Personalizado'])}</fieldset>
    <fieldset class="passo" data-so="Combo" hidden><legend>Quais versões entram no combo?</legend>${opcoes('versoes', 'checkbox', nomes)}</fieldset>
    <fieldset class="passo" data-so="Personalizado" hidden><legend>Quais irmãs vão junto?</legend>${opcoes('irmas', 'checkbox', ['Atomic', 'Nova', 'Ítria', 'Níquel'])}</fieldset>
    <fieldset class="passo"><legend>O que não pode faltar?</legend><input type="text" name="funcoes" maxlength="300" aria-label="O que não pode faltar" placeholder="Ex.: boas-vindas, figurinhas, meu nome no menu"></fieldset>
    <fieldset class="passo"><legend>Onde vai rodar?</legend>${opcoes('onde', 'radio', ['Celular (Termux)', 'VPS', 'Não sei'])}</fieldset>
    <fieldset class="passo"><legend>Pra quando?</legend>${opcoes('prazo', 'radio', ['Sem pressa', 'Esta semana', 'Tenho uma data'])}<input type="text" name="data" id="data" maxlength="40" aria-label="Qual data?" placeholder="Qual data?" hidden></fieldset>
    <div class="passo"><span class="rot">Sua mensagem</span><p class="previa" id="previa"></p><a class="btn zap" id="enviar" ${FORA}>Abrir pedido no WhatsApp</a><p class="nota">Enviar o pedido não gera cobrança.</p></div>
    <div class="andar"><button class="btn" type="button" id="volta">Voltar</button><button class="btn ouro" type="button" id="segue">Próximo</button></div>`;
  let atual = $('.passo', form), espera = 0;
  const passos = () => $$('.passo', form).filter(p => !p.hidden);
  function mostrar(focar) {
    const l = passos(), n = l.indexOf(atual), fim = n === l.length - 1;
    $$('.passo', form).forEach(p => p.classList.toggle('atual', p === atual));
    $('#conta span').textContent = fim ? 'Tudo pronto' : `Passo ${n + 1} de ${l.length - 1}`;
    $('#conta').style.setProperty('--p', (n + 1) / l.length * 100 + '%');
    $('#volta').hidden = n === 0; $('#segue').hidden = fim;
    if (focar && celular.matches) { const t = $('legend,.rot', atual); t.tabIndex = -1; t.focus({ preventScroll: true }); }
  }
  function andar(d, focar = true) {
    clearTimeout(espera);
    const l = passos();
    atual = l[Math.min(Math.max(l.indexOf(atual) + d, 0), l.length - 1)];
    mostrar(focar);
  }
  function atualizar() {
    const d = new FormData(form), v = n => (d.get(n) || '').trim(), bot = v('bot'), p = PRODUTOS.find(x => x.nome === bot);
    $$('[data-so]', form).forEach(f => { f.hidden = f.dataset.so !== bot; });
    const temData = v('prazo') === 'Tenho uma data';
    $('#data').hidden = !temData;
    const versoes = d.getAll('versoes').join(', '), irmas = d.getAll('irmas').join(', ');
    const texto = [p ? `Olá! Quero ${p.artigo} ${bot}.` : bot === 'Combo' ? 'Olá! Quero um combo de versões.' : 'Olá! Quero um ZIP personalizado.',
      bot === 'Combo' && 'Versões: ' + (versoes || 'a combinar'),
      bot === 'Personalizado' && irmas && 'Irmãs: ' + irmas,
      'Não pode faltar: ' + (v('funcoes') || 'a combinar'),
      'Vai rodar em: ' + (v('onde') || 'a combinar'),
      'Prazo: ' + (temData ? v('data') || 'tenho uma data' : v('prazo') || 'a combinar')].filter(Boolean).join('\n');
    $('#previa').textContent = texto;
    $('#enviar').href = zap(texto);
    mostrar();
  }
  function marcar(nome) {
    const i = $$('[name=bot]', form).find(x => x.value === nome);
    if (!i) return;
    i.checked = true; atual = $('.passo', form); atualizar(); andar(1, false);
  }
  form.classList.add('passos');
  form.addEventListener('input', atualizar);
  form.addEventListener('submit', e => { e.preventDefault(); if (celular.matches && !$('#segue').hidden) andar(1); else $('#enviar').click(); });
  $('#segue').onclick = () => andar(1);
  $('#volta').onclick = () => andar(-1);
  form.addEventListener('click', e => { // no celular, escolha única avança sozinha
    if (!celular.matches || e.target.type !== 'radio' || !e.detail || e.target.value === 'Tenho uma data') return;
    clearTimeout(espera); espera = setTimeout(() => andar(1), 400);
  });
  document.addEventListener('click', e => { const a = e.target.closest('[data-bot]'); if (a) marcar(a.dataset.bot); });
  atualizar();
  const pedido = new URLSearchParams(location.search).get('bot');
  if (pedido && produto(pedido)) marcar(produto(pedido).nome);
}
