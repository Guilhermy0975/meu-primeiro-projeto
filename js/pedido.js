/*
  CONFIGURADOR DE PEDIDO (#pedido), em 4 etapas:
  1 Bot  2 Personagens e funções  3 Onde e quando  4 Revisão
  Monta a mensagem e abre o WhatsApp. Nada é cobrado nem enviado a servidor.
*/
const PERSONAGENS = [
  { nome: 'Atomic', cor: 'var(--atomic)', arte: 'arquivos/p-atomic.webp', y: 32, faz: 'Moderação, IA e figurinhas' },
  { nome: 'Nova', cor: 'var(--nova)', arte: 'arquivos/p-azul.webp', y: 41, faz: 'RPG, pet, clãs e tarô' },
  { nome: 'Ítria', cor: 'var(--itria)', arte: 'arquivos/p-ametista.webp', y: 14, faz: 'Cartas, títulos e biblioteca' },
  { nome: 'Níquel', cor: 'var(--niquel)', arte: 'arquivos/p-grupo.webp', y: 16, faz: 'Cassino, banco e eventos' }
];
const SUGESTOES = ['Boas-vindas', 'Moderação', 'Figurinhas', 'Downloads', 'IA', 'RPG', 'Cartas', 'Cassino', 'Meu nome no menu'];
const ONDE = [['Celular (Termux)', 'Um Android ligado e conectado'], ['VPS', 'Servidor que fica sempre ligado'], ['Não sei', 'A gente ajuda a escolher']];
const PRAZO = [['Sem pressa', 'Quando ficar pronto'], ['Esta semana', 'Vamos ver se dá tempo'], ['Tenho uma data', 'Você escolhe o dia']];
const ETAPAS = ['Bot', 'Personagens', 'Onde e quando', 'Revisão'];

function iniciarPedido() {
  const form = $('#form'), CHAVE = 'atomic-pedido';
  const cartao = (tipo, nome, valor, dentro, classe = '', cor = '') => `<label class="op ${classe}"${cor ? ` style="--c:${cor}"` : ''}><input type="${tipo}" name="${nome}" value="${esc(valor)}"><span class="op-in">${dentro}</span></label>`;
  const linha = ([a, b], nome) => cartao('radio', nome, a, `<b>${esc(a)}</b><small>${esc(b)}</small>`, 'simples');
  const chip = (nome, v) => `<label class="chip"><input type="checkbox" name="${nome}" value="${esc(v)}"><span>${esc(v)}</span></label>`;
  const nomes = PRODUTOS.map(p => p.nome);

  form.noValidate = true;
  form.innerHTML = `
  <ol class="etapas" aria-label="Etapas do pedido">${ETAPAS.map((t, i) => `<li><button type="button" data-ir="${i}"><i>${i + 1}</i><span>${t}</span></button></li>`).join('')}</ol>
  <div class="barra" aria-hidden="true"><i></i></div>
  <div class="mesa"><div class="etapa-caixa">
    <section class="etapa" data-etapa="0"><h3 tabindex="-1">Qual bot você quer?</h3>
      <div class="ops-bot" role="radiogroup" aria-label="Bot">
        ${PRODUTOS.map(p => cartao('radio', 'bot', p.nome, `<img src="${esc(p.arte)}" width="608" height="548" loading="lazy" alt="" style="object-position:${esc(p.foco || '50% 30%')}"><b>${esc(p.nome)}</b><small>${esc(p.resumo)}</small>`, 'com-arte', esc(p.cor))).join('')}
        ${cartao('radio', 'bot', 'Personalizado', '<img src="arquivos/v-hero-cel.webp" width="960" height="600" loading="lazy" alt="" style="object-position:38% 30%"><b>Personalizado</b><small>Um bot feito com a identidade do seu grupo.</small>', 'com-arte', 'var(--ouro)')}
        ${cartao('radio', 'bot', 'Combo', '<b>Combo de versões</b><small>Quero duas ou mais versões no mesmo pedido.</small>', 'larga')}
      </div>
      <fieldset data-se="combo" hidden><legend>Quais versões entram no combo?</legend><div class="chips">${nomes.map(n => chip('versoes', n)).join('')}</div></fieldset>
      <fieldset data-se="catalogo" hidden><legend>Comprar ou alugar?</legend><div class="duplas">
        ${cartao('radio', 'modo', 'Compra', `<b>Comprar a base</b><small class="valor">${esc(PRECOS.basePronta || 'Sob consulta')}</small><small>O ZIP completo fica com você.</small>`, 'simples')}
        ${cartao('radio', 'modo', 'Aluguel', `<b>Alugar</b><small class="valor">${esc(PRECOS.aluguel || 'Sob consulta')}</small><small>Use sem comprar a base. O período é combinado na conversa.</small>`, 'simples')}
      </div></fieldset>
    </section>
    <section class="etapa" data-etapa="1" hidden><h3 tabindex="-1">Quem vai com o seu bot?</h3>
      <p class="ajuda">Escolha quantas quiser, ou nenhuma.</p>
      <div class="ops-irma" role="group" aria-label="Personagens">${PERSONAGENS.map(p => cartao('checkbox', 'irmas', p.nome, `<span class="busto"><img src="${p.arte}" width="349" height="900" loading="lazy" alt="" style="margin-top:-${p.y}%"></span><b>${p.nome}</b><small>${p.faz}</small>`, 'irma-op', p.cor)).join('')}</div>
      <fieldset><legend>O que não pode faltar? <em id="obriga"></em></legend>
        <div class="chips">${SUGESTOES.map(s => chip('extras', s)).join('')}</div>
        <label class="rotulo" for="funcoes">Descreva do seu jeito</label>
        <textarea id="funcoes" name="funcoes" rows="4" maxlength="600" placeholder="Ex.: menu com o nome do meu grupo, boas-vindas com foto e ranking dos mais ativos"></textarea></fieldset>
    </section>
    <section class="etapa" data-etapa="2" hidden><h3 tabindex="-1">Onde ele vai rodar?</h3>
      <div class="trios" role="radiogroup" aria-label="Onde vai rodar">${ONDE.map(o => linha(o, 'onde')).join('')}</div>
      <fieldset><legend>Pra quando você precisa?</legend><div class="trios">${PRAZO.map(o => linha(o, 'prazo')).join('')}</div>
        <div data-se="data" hidden><label class="rotulo" for="data">Qual data?</label><input type="date" id="data" name="data"></div></fieldset>
    </section>
    <section class="etapa" data-etapa="3" hidden><h3 tabindex="-1">Confira antes de enviar</h3>
      <dl class="revisao" id="revisao"></dl>
      <details class="msg"><summary>Ver a mensagem que vai para o WhatsApp</summary><p class="previa" id="previa"></p></details>
      <p class="nota">Enviar o pedido não gera cobrança. O valor final é confirmado na conversa.</p>
      <p class="depois" id="depois" hidden>O WhatsApp não abriu? <button type="button" id="copiar">Copiar a mensagem</button></p>
    </section>
    <div class="andar"><p class="erro" id="erro" role="alert"></p><button class="btn" type="button" id="volta">Voltar</button><button class="btn ouro" type="submit" id="segue">Próximo</button><a class="btn zap" id="enviar" ${FORA} hidden>Abrir pedido no WhatsApp</a></div>
  </div>
  <aside class="resumo" aria-label="Seu pedido até agora"><div class="resumo-arte"><img id="resumo-img" alt=""></div><div id="resumo"></div></aside></div>`;

  let etapa = 0, maior = 0;
  const caixas = $$('.etapa', form), hoje = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  $('#data').min = hoje;

  const ler = () => {
    const d = new FormData(form), v = n => (d.get(n) || '').trim(), bot = v('bot');
    return { bot, p: PRODUTOS.find(x => x.nome === bot), modo: v('modo'), versoes: d.getAll('versoes'), irmas: d.getAll('irmas'), extras: d.getAll('extras'), funcoes: v('funcoes'), onde: v('onde'), prazo: v('prazo'), data: v('data') };
  };
  const dia = s => s.split('-').reverse().join('/');
  // Linhas do pedido: a mesma lista alimenta resumo, revisão e mensagem
  function linhas(e) {
    const aluga = e.p && e.modo === 'Aluguel';
    const valor = e.p ? (e.modo ? (aluga ? PRECOS.aluguel : PRECOS[e.p.id] || PRECOS.basePronta) || 'Sob consulta' : '') : e.bot ? PRECOS[e.bot === 'Combo' ? 'combo' : 'personalizado'] || 'Sob consulta' : '';
    return [
      ['Bot', e.bot === 'Combo' ? 'Combo: ' + (e.versoes.join(', ') || 'escolha as versões') : e.bot, 0],
      e.p && ['Modalidade', e.modo, 0],
      ['Valor no site', valor, 0],
      ['Personagens', e.irmas.join(', ') || (maior > 1 ? 'Nenhuma a mais' : ''), 1],
      ['Funções', [e.extras.join(', '), e.funcoes].filter(Boolean).join('. ') || (maior > 1 ? 'As que já vêm no bot' : ''), 1],
      ['Vai rodar em', e.onde, 2],
      ['Prazo', e.prazo === 'Tenho uma data' ? (e.data ? 'Até ' + dia(e.data) : '') : e.prazo, 2]
    ].filter(Boolean);
  }
  function falta(n, e) { // devolve [mensagem, campo] quando a etapa está incompleta
    if (n === 0) {
      if (!e.bot) return ['Escolha um bot para continuar.', '[name=bot]'];
      if (e.bot === 'Combo' && e.versoes.length < 2) return ['Escolha pelo menos duas versões para o combo.', '[name=versoes]'];
      if (e.p && !e.modo) return ['Diga se você quer comprar ou alugar.', '[name=modo]'];
    }
    if (n === 1 && e.bot === 'Personalizado' && !e.funcoes && !e.extras.length) return ['Marque ou descreva pelo menos uma função para o seu bot.', '#funcoes'];
    if (n === 2) {
      if (!e.onde) return ['Escolha onde o bot vai rodar. Se não souber, marque "Não sei".', '[name=onde]'];
      if (!e.prazo) return ['Escolha o prazo.', '[name=prazo]'];
      if (e.prazo === 'Tenho uma data' && !e.data) return ['Informe a data.', '#data'];
      if (e.prazo === 'Tenho uma data' && e.data < hoje) return ['Essa data já passou. Escolha outra.', '#data'];
    }
    return null;
  }
  function mostrarErro(f) {
    $('#erro').textContent = f ? f[0] : '';
    if (!f) return;
    const c = $(f[1], form);
    c.focus({ preventScroll: true });
    (c.closest('fieldset') || c.closest('.etapa')).scrollIntoView({ block: 'nearest' });
    c.scrollIntoView({ block: 'center' });
  }
  function atualizar() {
    const e = ler(), mostra = { combo: e.bot === 'Combo', catalogo: !!e.p, data: e.prazo === 'Tenho uma data' };
    $$('[data-se]', form).forEach(x => { x.hidden = !mostra[x.dataset.se]; });
    $('#obriga').textContent = e.bot === 'Personalizado' ? '' : '(opcional)';
    const l = linhas(e);
    $('#resumo-img').src = e.p ? e.p.arte : 'arquivos/v-hero-cel.webp';
    $('#resumo').innerHTML = `<h3>Seu pedido</h3><dl>${l.map(([a, b]) => `<div${b ? '' : ' class="vago"'}><dt>${esc(a)}</dt><dd>${esc(b || 'A escolher')}</dd></div>`).join('')}</dl>`;
    $('#revisao').innerHTML = l.map(([a, b, n]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd>${a === 'Valor no site' ? '' : `<button type="button" data-ir="${n}" aria-label="Editar ${esc(a)}">Editar</button>`}</div>`).join('');
    const texto = ['*PEDIDO | ATOMIC VERSÕES*', '', ...l.map(([a, b]) => `*${a}:* ${b}`), '', 'Pode me confirmar o valor e o prazo?'].join('\n');
    $('#previa').textContent = texto;
    $('#enviar').href = zap(texto);
    // Etapas liberadas: só até a primeira incompleta
    let livre = 0;
    while (livre < 3 && livre < maior && !falta(livre, e)) livre++;
    $$('.etapas button', form).forEach((b, i) => {
      b.disabled = i > livre; b.classList.toggle('feita', i < etapa || (i < livre && i !== etapa));
      if (i === etapa) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    $('.barra i', form).style.transform = `scaleX(${(etapa + 1) / 4})`;
    guardar();
  }
  function ir(n, foco = true) {
    const antes = etapa;
    etapa = n; maior = Math.max(maior, n);
    caixas.forEach((c, i) => { c.hidden = i !== n; });
    caixas[n].classList.remove('vem', 'volta-anim'); void caixas[n].offsetWidth; caixas[n].classList.add(n < antes ? 'volta-anim' : 'vem');
    $('#volta').hidden = n === 0; $('#segue').hidden = n === 3; $('#enviar').hidden = n !== 3;
    $('#segue').textContent = n === 2 ? 'Revisar pedido' : 'Próximo';
    mostrarErro(null); atualizar();
    if (foco) {
      $('h3', caixas[n]).focus({ preventScroll: true });
      const topo = form.getBoundingClientRect().top;
      if (topo < 70 || topo > innerHeight * .6) form.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }
  function avancar(ate) { // valida cada etapa no caminho e para na primeira incompleta
    const e = ler();
    for (let n = etapa; n < ate; n++) { const f = falta(n, e); if (f) { if (n !== etapa) ir(n); mostrarErro(f); return; } }
    ir(ate);
  }

  // Guarda o rascunho nesta aba, para não perder ao trocar de app ou de página
  function guardar() {
    try { const e = ler(); delete e.p; sessionStorage.setItem(CHAVE, JSON.stringify({ e, etapa, maior })); } catch (_) {}
  }
  function recuperar() {
    try {
      const g = JSON.parse(sessionStorage.getItem(CHAVE));
      if (!g) return 0;
      for (const [nome, v] of Object.entries(g.e)) $$(`[name=${nome}]`, form).forEach(c => { if (/radio|checkbox/.test(c.type)) c.checked = [].concat(v).includes(c.value); else c.value = v; });
      maior = g.maior || 0;
      const e = ler(); let n = 0;
      while (n < g.etapa && !falta(n, e)) n++;
      return n;
    } catch (_) { return 0; }
  }
  // Botões do site: data-bot escolhe o bot, data-modo escolhe compra ou aluguel
  function marcar(bot, modo) {
    if (bot) $$('[name=bot]', form).forEach(c => { c.checked = c.value === bot; });
    if (modo) $$('[name=modo]', form).forEach(c => { c.checked = c.value === modo; });
    ir(0, false);
  }

  form.addEventListener('input', () => { $('#erro').textContent = ''; $('#depois').hidden = true; atualizar(); });
  form.addEventListener('submit', ev => { ev.preventDefault(); if (etapa < 3) avancar(etapa + 1); });
  $('#volta').onclick = () => ir(etapa - 1);
  form.addEventListener('click', ev => {
    const b = ev.target.closest('[data-ir]');
    if (b) { const n = +b.dataset.ir; if (n < etapa) ir(n); else if (n > etapa) avancar(n); }
  });
  $('#enviar').addEventListener('click', ev => {
    const e = ler();
    for (let n = 0; n < 3; n++) { const f = falta(n, e); if (f) { ev.preventDefault(); ir(n); mostrarErro(f); return; } }
    $('#depois').hidden = false;
  });
  $('#copiar').onclick = async ev => {
    const b = ev.currentTarget;
    try { await navigator.clipboard.writeText($('#previa').textContent); b.textContent = 'Mensagem copiada'; }
    catch (_) { $('.msg', form).open = true; getSelection().selectAllChildren($('#previa')); b.textContent = 'Selecionei o texto: agora copie'; }
  };
  document.addEventListener('click', ev => { const a = ev.target.closest('[data-bot],[data-modo]'); if (a) marcar(a.dataset.bot, a.dataset.modo); });

  const veio = produto(new URLSearchParams(location.search).get('bot'));
  const n = recuperar();
  if (veio) marcar(veio.nome); else ir(n, false);
}
