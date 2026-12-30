# Expedição Bem-Estar — Livro 8 ANO

**Aula-mãe mobile-first e offline com todos os capítulos do Livro 8 ANO — Qualidade do Sono.**

Esta é a aula integrada do livro inteiro: **23 capítulos** do sumário organizados em **4 estações**. Cada missão tem objetivos, leitura ampliada em duas seções (quatro seções no capítulo 23), glossário, **três desafios** (69 no total), plano de cuidado e **BNCC em foco para o estudante**.

O material foi criado a partir de `LIVRO 8 ANO.pdf`. O conteúdo é autoral, inspirado nos 23 capítulos do livro, com atualização científica e revisão de linguagem para temas sensíveis.

## Como abrir

1. Abra `index.html` em um navegador atualizado (Chrome, Edge, Firefox ou Safari).
2. Não é necessário instalar nada, iniciar servidor ou estar conectado à internet.
3. Para levar ao celular como um arquivo, use **`Aula_Livro_8_ANO_mobile.html`** (na pasta `aulas/8ano/`) ou o ZIP de aulas.
4. O progresso fica salvo no armazenamento local do navegador usado. Não há cadastro, ranking, nota ou envio de dados.

## O que tem dentro

- **Home sempre disponível:** o botão Home fica no cabeçalho fixo, visível ao rolar qualquer missão.
- **Mapa do livro:** 23 cartões clicáveis em quatro estações — Sono e saúde; O sono em cada fase; Higiene e hábitos do sono; Sono, mente e segurança.
- **23 missões aprofundadas:** cada capítulo tem 2 objetivos, leitura ampliada, glossário, três desafios de três alternativas, feedback explicativo, frase “Para guardar”, BNCC em foco e plano de cuidado. O capítulo 23 tem quatro seções de leitura.
- **BNCC em foco:** quadro visível na área do aluno em cada missão, com o código, a origem curricular e o texto da habilidade/competência. Há também um panorama de BNCC no mapa do livro.
- **Passaporte:** lista dos capítulos visitados e uma versão para imprimir ou salvar em PDF.
- **Progresso local:** 3 acertos por capítulo; sem ranking, sem notas. O botão de reiniciar apaga apenas este percurso.
- **Plano de cuidado:** 4 sugestões por capítulo; o estudante escolhe até 2, de forma opcional e mutável, sem caráter de prescrição.
- **Guia do professor:** proposta de 8 encontros, critérios de curadoria para temas sensíveis, adaptações de acessibilidade, gabarito comentado dos 69 desafios e fontes.
- **23 podcasts:** um por capítulo, com player de áudio, capa quadrada, transcrição em 9 parágrafos e nota de curadoria. As 23 aulas em PDF de `aulas/8ano/aulas_pdf/` serviram de roteiro-base aos episódios. O pacote também está no [GitHub Releases do Livro 8 ANO](https://github.com/fernandopassoni/aula-livro-8-ano/releases/latest/download/Aulas_Livro_8_ANO_pdfs.zip).
- **Capa do livro** e identidade visual desta coleção, com fontes locais. A capa foi renderizada do PDF fornecido e recortada.

## Curadoria

O livro é o ponto de partida, não um roteiro para ensinar sem mediação. A aula adapta a linguagem e evita transformar trechos sobre ansiedade, distúrbios do sono, obesidade, cafeína, remédios ou álcool em regras ou diagnósticos. Leia a seção **Cuidados com o conteúdo** na aba Professor(a) antes de aplicar.

## Estrutura

```text
aulas/8ano/
├── Aula_Livro_8_ANO_mobile.html        # arquivo único offline
├── Aula_Livro_8_ANO_completo.pdf        # 23 aulas em PDF, 116 páginas
├── Aulas_Livro_8_ANO_pdfs.zip           # 23 PDFs individuais + 4 por estação
├── LEIA-ME_AULAS_8ANO.md                # mapa e nome dos PDFs
├── mapa_das_aulas_8ANO.csv
└── livro-8-ano/
    ├── index.html                       # aplicação web da aula
    ├── assets/
    │   ├── css/aula.css
    │   ├── js/app.js                    # dados das 23 missões, estações e BNCC
    │   ├── fonts/                       # Fredoka e Nunito Sans, com licenças
    │   └── img/capa-livro-8-ano.webp
    ├── src/
    │   ├── estilo.css
    │   └── gerar-html-unico.mjs         # gera o arquivo único
    ├── LEIA-ME.md
    ├── CREDITOS.md
    ├── mapa-do-livro.md
    └── package.json
```

## Editar e regenerar

Os dados das 23 missões ficam no início de `assets/js/app.js` (`STATIONS`, `MISSIONS` e `BNCC_CODES`). A aplicação não usa CDNs. Para regenerar o arquivo único:

```bash
node src/gerar-html-unico.mjs
```

O comando gera `../Aula_Livro_8_ANO_mobile.html`. Para recompilar o CSS (opcional; é preciso ter as dependências locais):

```bash
npm install
npm run css
```

O progresso desta versão usa a chave `expedicao-bem-estar-livro8-v1`, separada das chaves dos Livros 6 e 7 ANO.

## Publicação

**Publicado em:** <https://fernandopassoni.github.io/aula-livro-8-ano/> — repositório <https://github.com/fernandopassoni/aula-livro-8-ano>.

O site é um produto independente, em `aula-livro-8-ano`, e não altera os Livros 6 e 7 ANO. A página usa GitHub Pages a partir da branch `main`, na raiz. O arquivo único tem 153,53 MiB, com a capa e os 23 podcasts embutidos.

**Versão 1.1.0 — 30 de dezembro de 2026.** Livro 8 ANO: 23 missões, 4 estações, 69 desafios, BNCC do 8º ano e os 23 podcasts integrados, um por capítulo. Série completa.
