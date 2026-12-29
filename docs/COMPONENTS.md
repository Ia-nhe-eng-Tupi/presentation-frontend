# Componentes

| Componente | Para que serve | Props |
|---|---|---|
| `CabecalhoComponente` | Símbolo e nome do projeto | — |
| `HeroComponente` | Abertura, com o nome em destaque e botão para a seção do projeto | — |
| `OrigemNomeComponente` | Nome do projeto, com botão de pronúncia do nome completo, e a explicação dos três termos que o formam, cada um com o seu botão de pronúncia | — |
| `IdeiaProjetoComponente` | Texto sobre a ideia do projeto, com a trilha de módulos ao lado | — |
| `PrimeirasPalavrasComponente` | Convite para a atividade de demonstração, com o botão "Praticar" | — |
| `ColaboradoresComponente` | Lista de cards dos colaboradores | — |
| `RodapeComponente` | Encerramento da página | — |
| `SecaoComponente` | Largura, espaçamento e título comuns às seções | `id`, `titulo`, `children` |
| `AtividadeModalComponente` | Janela da atividade: lista de palavras, exercícios e encerramento | `aoFechar` |
| `ListaPalavrasComponente` | Palavras em Tupi com ícone, tradução, botão de pronúncia e, quando houver, curiosidade | `aoAvancar` |
| `BotaoPronunciaComponente` | Botão que toca a gravação de pronúncia de um termo. Só um áudio toca por vez (ver `src/audio/reprodutorAudio.ts`); o botão mostra quando está tocando e não aparece se o termo não tem gravação | `termo`, `arquivo`, `className` |
| `IconePalavraComponente` | Desenho que representa cada palavra da atividade | `palavra`, `className` |
| `ExercicioLacunaComponente` | Frase com lacuna; no acerto, a caixa da palavra (verde) completa a frase; no erro, a lacuna fica vazia e a palavra fica vermelha | `frase`, `rotuloAvancar`, `aoAvancar` |
| `PalavraArrastavelComponente` | Opção que pode ser arrastada até a lacuna ou tocada | `texto`, `selecionada`, `acertou`, `aoEscolher`, `aoSoltar` |
| `CartaoColaboradorComponente` | Card horizontal com foto (ou silhueta) de um lado, nome e papel do outro, e efeito no hover | `colaborador` |
| `MarcaComponente` | Logo do projeto, usada no cabeçalho e no rodapé | `className` |
| `TrilhaModulosComponente` | Ilustração de um caminho de módulos, começando por saudações | `className` |
| `OndasVozComponente` | Ilustração do hero | `className` |
