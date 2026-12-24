# Atomic Versões

Loja de bots para WhatsApp da Guizh Bots. Site estático (HTML, CSS e JavaScript), publicado pelo GitHub Pages a partir da branch `main`.

## O que editar

Quase tudo fica em **`dados/loja.js`**:

| Quero mudar | Onde |
| --- | --- |
| Preços | `PRECOS` (use `null` para "Sob consulta") |
| Bots, funções, versão, capturas | `PRODUTOS` |
| Pacotes | `PACOTES` |
| Perguntas e guias de ajuda | `PERGUNTAS` e `GUIAS` |
| WhatsApp, canal, prazos | `LOJA` |

**Bot novo:** copie um bloco em `PRODUTOS`, troque os dados e o `id`. O card, a página (`produto.html?bot=ID`) e a opção no pedido aparecem sozinhos.

**Capturas de tela:** envie as imagens para `arquivos/` e liste em `capturas`.

## Estrutura

- `index.html`, `produto.html`, `ajuda.html`: páginas
- `dados/loja.js`: dados da loja
- `js/componentes.js`: cabeçalho, rodapé, cards e ícones
- `js/pedido.js`: formulário que abre o WhatsApp
- `js/inicio.js`, `js/produto.js`, `js/ajuda.js`: cada página
- `css/estilo.css`: visual
- `arquivos/`: imagens e fontes
- `previa.html` e `modelos.js`: versão colorida anterior, para consulta

Este repositório é público: não envie ZIP pago, senha ou chave.
