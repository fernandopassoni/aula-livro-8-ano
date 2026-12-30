# Livro 8 ANO — Expedição Bem-Estar

**Versão 1.1.0 — aula integrada de Qualidade do Sono, com 23 missões em 4 estações e os 23 podcasts (um por capítulo).**

## Publicado

**https://fernandopassoni.github.io/aula-livro-8-ano/**

Repositório: <https://github.com/fernandopassoni/aula-livro-8-ano>

Aula-mãe mobile-first e offline com **23 capítulos do LIVRO 8 ANO — Qualidade do Sono**, em quatro estações: Sono e saúde; O sono em cada fase; Higiene e hábitos do sono; Sono, mente e segurança.

## O que o site contém

- mapa clicável com os 23 capítulos e 69 desafios;
- uma missão aprofundada por capítulo: 2 objetivos, leitura ampliada, glossário, **três desafios** (69 no total), feedback, BNCC em foco e plano de cuidado;
- leitura em duas seções por missão; o capítulo 23 tem quatro seções (colchão, remédios para dormir, interações com álcool e cuidado integral);
- progresso local, sem notas, ranking ou cadastro;
- passaporte do livro, com opção de imprimir/salvar PDF;
- guia do professor com plano de 8 encontros, curadoria de temas sensíveis, acessibilidade e gabarito comentado dos 69 desafios;
- BNCC conferida no documento oficial do MEC (2018): competências gerais 2, 8 e 10, em diálogo com Ciências da Natureza, Educação Física e Língua Portuguesa;
- 23 aulas em PDF, com capa, leitura, desafios, glossário, plano de cuidado, BNCC e gabarito — **roteiro-base dos 23 podcasts**. [Baixar o pacote de PDFs (23 aulas)](https://github.com/fernandopassoni/aula-livro-8-ano/releases/latest/download/Aulas_Livro_8_ANO_pdfs.zip).

**23 podcasts integrados:** um por capítulo, com player de áudio, capa quadrada, transcrição em 9 parágrafos e nota de curadoria. O arquivo único offline também inclui os áudios e as capas. As 23 aulas em PDF foram produzidas como roteiro-base desses episódios.

A página foi testada em celular e computador, sem rede. Usa caminhos relativos, portanto funciona também em subpasta do GitHub Pages.

## Como atualizar

Edite os arquivos e envie o commit:

```bash
git add -A
git commit -m "Atualizar aula"
git push
```

O GitHub Pages refaz o deploy a cada push na branch `main`. A configuração usada é **Settings → Pages → Deploy from a branch → main → / (root)**. O arquivo `.nojekyll` evita o processamento como Jekyll.

Se for necessário recriar a publicação: crie um repositório público vazio, adicione o remoto, envie `main` e ative o Pages nessa configuração.

## Observação

A hospedagem é estática e pública: qualquer pessoa com a URL pode abrir. O progresso fica apenas no `localStorage` do navegador de cada dispositivo. O livro-base e o PDF original não são redistribuídos; consulte `CREDITOS.md`.
