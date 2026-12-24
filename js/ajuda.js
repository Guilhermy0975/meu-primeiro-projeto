montar('ajuda');
$('#guias').innerHTML = GUIAS.map(g => `<section class="guia surge" id="${esc(g.id)}"><h2>${esc(g.titulo)}</h2><ol class="passos-guia">${g.passos.map(p => `<li>${esc(p)}</li>`).join('')}</ol></section>`).join('');
$('#perguntas').innerHTML = listaPerguntas(PERGUNTAS);
$('#zap-ajuda').href = zap('Olá! Preciso de ajuda com o meu bot. Versão: ');
$('#zap-manutencao').href = zap(PACOTES.find(p => p.id === 'manutencao').zap);
$('#canal-link').href = LOJA.canal;
animar();
if (location.hash.length > 1) { const s = document.getElementById(location.hash.slice(1)); if (s) requestAnimationFrame(() => s.scrollIntoView()); }
