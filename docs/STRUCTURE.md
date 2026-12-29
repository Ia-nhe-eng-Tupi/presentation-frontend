# Estrutura

| Caminho | Descrição |
|---|---|
| `index.html` | Página HTML de entrada, com título e descrição do site |
| `package.json` / `package-lock.json` | Dependências e scripts |
| `vite.config.ts` | Vite (porta 4000), Tailwind e Vitest |
| `eslint.config.js` | Regras do ESLint |
| `tsconfig*.json` | TypeScript; usa referências, então a checagem é `npx tsc -b` |
| `public/icone.svg` | Ícone provisório da aba do navegador |
| `public/images/` | Fotos dos colaboradores |
| `public/audios/` | Gravações de pronúncia, em MP3, com nomes sem acento nem apóstrofo (ex.: `kaa.mp3` para ka'a) |
| `public/logo.ico` | Logo como ícone da aba do navegador |
| `public/images/` | Logo (`logo.png`) e fotos dos colaboradores |
| `src/main.tsx` | Monta o React na página |
| `src/App.tsx` | Ordem das seções da página |
| `src/index.css` | Tailwind, fonte e tokens do tema (`fundo`, `texto`, `detalhe`, e `acerto`/`erro`, só para o resultado das atividades) |
| `src/componentes/` | Componentes da página (ver `COMPONENTS.md`) |
| `src/audio/reprodutorAudio.ts` | Reprodutor único de áudio: garante um áudio por vez e informa qual está tocando |
| `src/conteudo/conteudo.ts` | Textos e listas: nome do projeto, áudios do nome e dos seus termos, e colaboradores |
| `src/conteudo/atividade.ts` | Palavras (com o áudio de cada uma) e frases da atividade de demonstração |
| `src/interface/Conteudo.ts` | Tipos do conteúdo |
| `src/testes/` | Testes e configuração do Vitest |

## Como preencher o conteúdo pendente
Tudo fica em `src/conteudo/conteudo.ts`. Use somente conteúdo validado pelos colaboradores.
- **Palavras da atividade:** ficam em `src/conteudo/atividade.ts`. São termos em Tupi Antigo e curiosidades pesquisados em fontes públicas e já validados pelos colaboradores. O campo `fonte` registra de onde veio cada um; `audio` aponta a gravação em `public/audios/`.
- **Áudios do nome:** `audiosOrigemNome`, em `src/conteudo/conteudo.ts`, recebe o caminho da gravação de `Ia`, `Nhe'eng` e `Tupi`. Sem valor, o botão do termo não aparece.
- **Fotos:** coloque a imagem em `public/images/` e preencha `foto` em `colaboradores` (ex.: `/images/clara.jpg`). A foto é recortada para caber no card; use `enquadramento` para escolher o ponto que fica visível.

Sem foto, o card mostra uma silhueta. A explicação do nome fica em `OrigemNomeComponente`.

## Texto e contraste
A cor `texto` sobre `fundo` tem contraste de 3,57:1, suficiente só para texto grande. Por isso, textos nessa cor têm no mínimo 24px (`text-2xl`); textos menores usam `detalhe`.
