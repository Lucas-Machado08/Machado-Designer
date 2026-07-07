# Machado Design — Portfólio

Site pessoal e portfólio de **Machado**, designer esportivo especializado em artes para clubes, atletas e times de futebol.

🔗 Instagram: [@machado.dzgn](https://www.instagram.com/machado.dzgn?igsh=Ym5lZGZqNTBtMDJn&utm_source=qr)

## Sobre o projeto

Site estático feito em **HTML, CSS e JavaScript puro** (sem frameworks e sem build), com:

- Design responsivo (celular, tablet e desktop)
- Preloader animado, menu mobile e navbar que reage ao scroll
- Animações de entrada ao rolar a página (Intersection Observer)
- Título com efeito de texto que se monta letra por letra
- Faixa animada (marquee) com as ferramentas/skills
- Galeria de portfólio com lightbox (zoom + navegação por teclado)
- Cards com efeito 3D ao passar o mouse e brilho que segue o cursor
- Seção de serviços e preços, e rodapé com contato
- Respeita `prefers-reduced-motion` e tem estados de foco visíveis

## Estrutura de pastas

```
machado-design-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── portfolio-01.jpg … portfolio-05.jpg   (trabalhos do portfólio)
│   └── profile-01.jpg, profile-02.jpg        (fotos pessoais)
└── README.md
```

> **Nota:** as imagens que estão no projeto agora são placeholders dourado/preto gerados automaticamente. Basta substituir os 7 arquivos dentro de `images/` (mantendo exatamente os mesmos nomes) pelas fotos reais que o site já vai exibi-las corretamente.

## Como visualizar localmente

Extraia os arquivos e dê duplo clique em `index.html`, ou rode um servidor local:

```bash
python3 -m http.server
```

e acesse `http://localhost:8000`.

## Como publicar no GitHub Pages

1. Crie um repositório novo no GitHub (pode ser público).
2. Envie todos os arquivos deste projeto para o repositório — pelo site do GitHub, em **Add file > Upload files** (arraste a pasta inteira), ou via Git:
   ```bash
   git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
   git branch -M main
   git push -u origin main
   ```
   (este projeto já vem com o Git iniciado e o primeiro commit feito localmente)
3. No repositório, vá em **Settings > Pages**.
4. Em "Source", selecione a branch `main` e a pasta `/ (root)`.
5. Clique em **Save** e aguarde 1-2 minutos.
6. Seu site estará no ar em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Créditos

Todas as artes exibidas no portfólio são de autoria de Machado.
