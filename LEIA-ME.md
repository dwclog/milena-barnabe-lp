# A Trilha do Audiovisual

Landing page e link da bio de Milena Barnabé. Abra o `index.html` no navegador para ver.

## Pastas

    index.html            conteúdo e textos
    css/
      tokens.css          cores, fonte, espaçamentos e cantos
      base.css            estilos gerais
      components.css      menu, botões, etiquetas, cartões, WhatsApp flutuante
      sections.css        cada bloco da página, na ordem em que aparece
      glass.css           efeito de vidro (transparência e desfoque)
      animations.css      movimento
    js/
      config.js           WhatsApp, Instagram e mensagens
      main.js             botões e contato
      animations.js       efeitos ligados à rolagem
    assets/img/           logo, fotos e ícone

## O que editar

| Quero mudar | Arquivo |
|---|---|
| Número, Instagram ou mensagem automática | `js/config.js` |
| Cores | `css/tokens.css` |
| Transparência e cores do fundo | início de `css/glass.css` |
| Textos | `index.html` |
| Foto ou logo | substitua o arquivo em `assets/img/` com o mesmo nome |
| Velocidade da faixa de temas | `.track` em `css/animations.css` |

O número exibido na tela fica no `index.html` (procure por `98179-3841`).
Se trocar o WhatsApp, altere os dois lugares.

Mantenha a ordem dos arquivos CSS no `index.html`.

## Publicar

Envie a pasta inteira para a hospedagem, mantendo a estrutura.
O endereço publicado é o que vai na bio do Instagram.
