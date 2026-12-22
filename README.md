# Portfólio | Gabriel Muzaranho

Meu site pessoal, com trajetória, projetos, sites publicados e currículo, em português e inglês.

**[Ver o site](https://muzaranho.github.io/)** | [English version](https://muzaranho.github.io/en/) | [LinkedIn](https://www.linkedin.com/in/muzaranho/)

![Capa do portfólio](img/capa.jpg)

## Tecnologias

HTML, CSS e JavaScript puros, com Canvas 2D nas animações. Sem framework e sem etapa de build. Publicado no GitHub Pages.

## Funcionalidades

- **Caracteres que acompanham a página:** formam meu retrato, palavras e desenhos conforme a rolagem (`js/enxame.js`).
- **Robô em pixel art:** desenhado ponto a ponto por código, sem imagem (`js/robo.js`).
- **Simulações dos sistemas:** emissão de nota, loja multi-tenant e monitoramento em tempo real, com dados fictícios.
- **Dois idiomas:** cada versão tem seu currículo em PDF.
- **Acessibilidade:** navegação por teclado e respeito à preferência de movimento reduzido.

## Estrutura

```
index.html    página em português
en/           versão em inglês
css/          estilos
js/           animações e simulações
img/          imagens e ícones
fontes/       fontes usadas no site
curriculo/    currículos em PDF
```

## Como rodar

```bash
git clone https://github.com/muzaranho/muzaranho.github.io.git
cd muzaranho.github.io
python -m http.server 4820
```

Depois, abra `http://localhost:4820`.

## Padrão de commits

O projeto segue o [Conventional Commits](https://www.conventionalcommits.org/pt-br/): `feat` para novidades, `fix` para correções, `docs` para documentação, `style` para formatação e `refactor` para reorganização do código.

## Direitos

As telas de clientes aparecem como demonstração do trabalho e pertencem às respectivas empresas.
