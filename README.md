# Site romantico em tema dark

Este projeto foi feito em HTML, CSS e JavaScript puro.
Nao precisa de Python, servidor ou biblioteca externa para funcionar.

## Estrutura da pasta

- `index.html` -> pagina principal
- `assets/css/styles.css` -> visual do site
- `assets/js/config.js` -> textos, data, nomes dos arquivos e personalizacao
- `assets/js/script.js` -> contador automatico, galeria, coracoes e lightbox
- `assets/icons/favicon.svg` -> icone da aba
- `assets/photos/` -> pasta onde voce vai colocar as fotos do casal

## Como personalizar rapido

### 1) Edite os textos
Abra `assets/js/config.js` e troque:

- titulo da pagina
- frase principal
- data de inicio (`startDate`)
- motivos do amor (`reasons`)
- linha do tempo (`timeline`)
- carta final (`letter`)
- assinatura (`signature`)

### 2) Coloque as fotos na pasta certa
Use estes nomes por padrao:

#### Destaques do topo
- `assets/photos/destaque-01.jpg`
- `assets/photos/destaque-02.jpg`
- `assets/photos/destaque-03.jpg`
- `assets/photos/destaque-04.jpg`

#### Galeria principal
- `assets/photos/foto-01.jpg`
- `assets/photos/foto-02.jpg`
- `assets/photos/foto-03.jpg`
- `assets/photos/foto-04.jpg`
- `assets/photos/foto-05.jpg`
- `assets/photos/foto-06.jpg`
- `assets/photos/foto-07.jpg`
- `assets/photos/foto-08.jpg`
- `assets/photos/foto-09.jpg`
- `assets/photos/foto-10.jpg`
- `assets/photos/foto-11.jpg`
- `assets/photos/foto-12.jpg`

Se quiser usar `.png`, `.jpeg` ou `.webp`, basta alterar o nome do arquivo correspondente dentro de `assets/js/config.js`.

### 3) Abra o site
Clique duas vezes em `index.html` ou abra o arquivo no navegador.

## Recursos que ja estao prontos

- tema dark romantico
- responsivo para PC e iPhone
- coracoes caindo na tela
- contador automatico desde 29/11/2022
- galeria com muitos espacos predefinidos
- visualizador de fotos em tela cheia
- area para carta e linha do tempo do casal

## Publicacao facil

Voce pode publicar esse site em:

- Netlify
- Vercel
- GitHub Pages

Basta subir a pasta inteira.
