# Grand Theft Galo VI — Galostar Games (Edição Belo Horizonte)

Projeto web estático com estética inspirada na **Rockstar Games / GTA VI** e temática completa de **Belo Horizonte (MG)** e da **Massa Atleticana**, pronto para hospedagem no **GitHub Pages**.

## Estrutura de Arquivos

- `index.html` — Estrutura HTML5 semântica com showcase interativo da capa, dossiê de personagens, mapa de BH e arcade.
- `style.css` — Estilização responsiva com paleta Vice City / Alvinegra (`#07070b`, `#ff2a85`, `#ff8c00`, `#f5c518`).
- `game.js` — Motor principal em JavaScript puro: leitura de `game-data.json`, sintetizador **Rádio Beagá Vice FM** e mini-game 60fps **"Fuga em Beagá: Rumo à Arena MRV"**.
- `game-data.json` — Base de dados estruturada com elenco, pontos turísticos de BH, hotspots da capa e estações de rádio.
- `manifest.json` — Configuração Web App Manifest (PWA).
- `capa-gtg6.png` — Imagem oficial da capa do jogo.

## Como Publicar no GitHub Pages

1. Crie um novo repositório público no GitHub (ex.: `grand-theft-galo-vi`).
2. Faça upload de todos os arquivos para a raiz (`main`).
3. Acesse **Settings → Pages**, selecione a branch `main` e a pasta `/ (root)` e clique em **Save**.
4. Em poucos instantes seu site estará online em `https://seu-usuario.github.io/grand-theft-galo-vi/`.
