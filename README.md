<!-- Copyright (c) 2026 p-darksy-r. BrandGame. -->
# BrandGame

Reconhece o logótipo e escreve o nome da marca antes de o tempo acabar. Joga offline com 528 entradas de marcas em cinco categorias, conquista estrelas e cria salas para desafiar outros jogadores no mesmo dispositivo.

**Versão 3.11.0 · 29 de novembro de 2026**

![Menu do BrandGame com atalhos para continuar cada categoria e abrir as salas guardadas](docs/images/brandgame.png)

## Jogar

- **Windows x64.** Extrai o pacote [BrandGame-3.11.0-win-x64.zip](https://github.com/p-darksy-r/BrandGame/releases/download/v3.11.0/BrandGame-3.11.0-win-x64.zip) e abre `app/BrandGame.exe`. Mantém `app/web` junto do executável. O runtime .NET vem incluído. A janela usa o [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/).
- **Navegador.** Extrai o pacote [BrandGame-3.11.0-web.zip](https://github.com/p-darksy-r/BrandGame/releases/download/v3.11.0/BrandGame-3.11.0-web.zip) e abre `web/index.html`. O progresso fica nesse navegador.
- **Quem tem a versão 3.3.0.** Fecha o jogo e o atualizador. Substitui o `update.exe` ao lado da tua pasta `app` pelo [lançador incluído na versão 3.11.0](https://github.com/p-darksy-r/BrandGame/releases/download/v3.11.0/update.exe) e abre-o. Esta troca é necessária uma vez porque o lançador antigo só reconhece o endereço anterior dos downloads.

O jogo e o atualizador usam o certificado de desenvolvimento **BrandGame Development, O=p-darksy-r**. O Windows pode bloquear estes executáveis. Se apenas o lançador for bloqueado, extrai o ZIP Windows numa pasta nova e abre o jogo diretamente. Se o Windows bloquear o jogo, abre `app/web/index.html` no navegador. Esta cópia offline já está no ZIP Windows. Consulta as [instruções para jogar](docs/PLAYTEST.md) e a [validação Windows](docs/VALIDATION.md).

Durante uma partida, a pista de texto custa cinco pontos e cada letra revelada custa dez. Os botões indicam quando uma pista já foi usada, quando a sala não tem pista ou quando todas as letras estão visíveis.

## Continuar a jogar

No menu principal, escolhe uma categoria em **O teu progresso** para abrir o próximo nível por concluir. Por exemplo, depois de terminares o nível 10 de Moda, esse atalho abre o nível 11. Quando completas os 100 níveis de uma categoria, o atalho abre a última página de resultados. Também podes abrir as tuas salas por este painel.

Ao ganhar uma estrela na campanha, podes avançar logo para o nível seguinte. Também podes repetir o nível para melhorar o teu recorde ou repetir uma sala personalizada com as regras que escolheste. Quando regressas à lista de níveis, voltas à página do nível que acabaste de jogar.

## Treinar as que falhei

No fim de um nível ou de uma sala, escolhe **Treinar as que falhei** para rever as marcas em que erraste ou deixaste o tempo acabar. Joga ao teu ritmo. Cada marca sai da lista quando acertas e volta ao fim da fila quando falhas. Podes regressar ao resultado a qualquer momento. O treino não altera os pontos, as estrelas, os níveis desbloqueados nem os recordes.

## Levar o progresso para outro dispositivo

Em **Definições**, exporta o progresso para um ficheiro JSON. A cópia inclui pontos, estrelas, recordes, salas e preferências. Para mudar de PC ou alternar entre o jogo Windows e o navegador, abre o BrandGame 3.11.0 no destino e importa esse ficheiro.

Antes de confirmares, o jogo mostra os pontos, as estrelas e o número de salas que vais importar. A importação substitui a gravação do destino. Podes recuperar o progresso que lá estava pelo mesmo ecrã. [Guia de progresso](docs/PROGRESS.md).

Para levar uma gravação Windows para o navegador, abre **Definições → Importar ficheiro** e seleciona `%APPDATA%\BrandGame\save.json`. A versão 3.8 reconhece as gravações das versões 3.5 a 3.8, mesmo depois de uma importação anterior no Windows. Confirma o resumo para usar o progresso no navegador. O ficheiro original fica no PC.

## Mudança de nome

O projeto e o repositório passam a chamar-se **BrandGame**. A aplicação migra o progresso para `%APPDATA%/BrandGame/save.json` e o perfil WebView2 para `%LOCALAPPDATA%/BrandGame/WebView2`, preservando os dados antigos. No navegador, a chave antiga do armazenamento é migrada na mesma origem.

O código e o README ficam no ramo `main` de [p-darksy-r/BrandGame](https://github.com/p-darksy-r/BrandGame). Cada tag `vX.Y.Z` identifica o commit usado para compilar essa versão. O lançador, o pacote Windows com manifesto assinado e o ZIP web ficam nas [Releases](https://github.com/p-darksy-r/BrandGame/releases).

## Ver se há uma versão nova

Em **Definições → Atualizações**, a edição Windows mostra a versão instalada. Quando pedes uma verificação, a aplicação consulta o GitHub e confirma a assinatura do manifesto antes de apresentar a versão disponível. A partida funciona offline e a consulta não altera a instalação nem o progresso.

Se o Windows bloquear o lançador, podes abrir a página de versões pelo jogo, extrair o ZIP Windows numa nova pasta e abrir `app/BrandGame.exe`. A edição para navegador também dá acesso aos downloads oficiais.

A versão 3.11.0 atualiza a interface e as regras de navegação na pasta `web`. Inclui o mesmo `BrandGame.exe` assinado da versão 3.9.0 e o mesmo `update.exe` da 3.8.0. Quem já tem esse lançador só precisa de fechar o jogo e executar o atualizador habitual.

## Atualizar a app instalada

Extrai o pacote Windows com `update.exe` ao lado da pasta `app`. Fecha o jogo e executa:

```powershell
.\update.exe --check
.\update.exe --no-pause
.\update.exe --launch --no-pause
```

O canal predefinido `preview` inclui releases estáveis e de desenvolvimento autenticadas. Usa `--channel stable` para aceitar apenas estáveis; as releases antigas sem manifesto assinado são ignoradas. Não há regressão automática para versões anteriores. `--repair` permite reinstalar a mesma versão e `--recover` recupera uma troca interrompida sem rede.

O atualizador verifica a assinatura do manifesto e o hash do ZIP, prepara uma pasta temporária e guarda a app anterior em `.brandgame-updates/backup-*`. Os saves em AppData são preservados. O `update.exe` que está em execução não se substitui: quando precisares de uma versão nova do próprio lançador, extrai-a da release com o lançador fechado. Consulta [atualizações](docs/UPDATES.md) e [progresso](docs/PROGRESS.md).

## Compilar e atualizar

Para desenvolver: Windows x64, PowerShell 5.1 ou superior, **.NET SDK 8 ou superior** e o SignTool do Windows SDK. Node.js 22 ou superior e `npm ci` são necessários para preparar o catálogo, CSS e testes web. O restauro de dependências e o timestamp das assinaturas requerem Internet.

Na raiz do projeto:

```powershell
# Dependências e recursos web locais
npm ci --ignore-scripts
npm run build:web

# Preparação única no PC do programador: cria a identidade local e confia
# apenas no certificado público deste projeto no perfil Windows atual.
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/setup-signing.ps1

# Primeira compilação: cria update.exe e publica a aplicação completa
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/build.ps1

# Publicar as alterações locais mais recentes
.\update.exe --local --no-pause

# Acompanhar alterações ao código e voltar a publicar automaticamente
.\update.exe --watch

# Atualizar e abrir a aplicação
.\update.exe --local --launch --no-pause
```

No modo local, o atualizador recompila quando os conteúdos das fontes mudam. Prepara a nova versão numa pasta temporária, valida os recursos web e só depois substitui `app`. Se a aplicação estiver aberta, pede para a fechar; em `--watch`, tenta novamente automaticamente. Não termina processos nem apaga o progresso. A versão anterior fica em `artifacts/backups/`, e uma troca interrompida é recuperada na execução seguinte.

**No modo `--local`, “última versão” significa o código local atual.** Este modo não faz `git pull` nem descarrega releases. O modo `--watch` deve permanecer aberto para acompanhar alterações. Para atualizar o código remoto, sincroniza primeiro o repositório, preservando as tuas alterações locais.

O script de publicação também pode ser usado diretamente no desenvolvimento:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/update.ps1
```

Apenas o modo `--local` precisa das pastas `scripts` e `src` e das ferramentas de desenvolvimento. O modo online funciona com o lançador independente. Para recompilar o próprio atualizador, executa `scripts/build.ps1`.

As compilações locais exigem assinatura e verificam o certificado esperado antes de substituir os executáveis. Se a assinatura ou o timestamp falharem, a nova publicação é rejeitada. O GitHub Actions usa explicitamente `-SigningMode None` e gera artefactos identificados como `Unsigned-CI`; não recebe a chave privada nem publica esses ficheiros como releases assinadas.

## Organização

```text
BrandGame/
├── app/                      # Gerada: aplicação pronta a usar
│   ├── BrandGame.exe
│   ├── build-info.json       # Versão, hash das fontes e data de compilação
│   └── web/                  # HTML, CSS, JavaScript e dados publicados
├── src/
│   ├── csharp/               # Janela Windows, ponte web e serviços
│   ├── cpp/                  # Motor C++ opcional
│   ├── branding/             # Originais SVG e manifesto dos ícones
│   ├── web/                  # Fontes web editáveis, organizadas por responsabilidade
│   └── updater/              # Código do update.exe
├── icons/                    # BrandGame.ico e update.ico, em várias resoluções
├── scripts/                  # Compilação, publicação, testes e empacotamento
├── tests/                    # Testes web, nativos e do atualizador
├── docs/                     # Arquitetura, desenvolvimento e melhorias
├── artifacts/                # Temporários, backups e pacotes; não versionados
├── VERSION                   # Versão da distribuição
└── update.exe                # Atualização online; --local para desenvolver
```

Edita **`src/web`**, e publica com o atualizador. `app/web` é uma cópia de distribuição e será substituída na atualização seguinte. `app`, `artifacts` e os executáveis ficam fora do histórico Git; os pacotes são publicados nas [releases deste repositório](https://github.com/p-darksy-r/BrandGame/releases).

## Testes

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/test.ps1
npx playwright install chromium
npm run test:e2e
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify-signatures.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/smoke-windows.ps1
```

Os testes verificam seleção determinística de marcas, regras de pontuação, persistência, comunicação com o anfitrião e atualização com recuperação. O teste Windows joga um nível completo, avalia respostas pela ponte nativa e verifica o save no disco, usando um perfil temporário sem abrir os saves do jogador. Os testes no navegador cobrem jogo offline, imagens em falta, cancelamento durante o carregamento, derrota e definições persistentes. A validação da 3.4.0 inclui também traduções, temas, ajuda, navegação por teclado e diferentes larguras de janela. Os resultados efetivamente executados são registados em [VALIDATION.md](docs/VALIDATION.md). A assinatura e os testes de arranque são verificações separadas. O workflow de GitHub Actions executa os testes de lógica e gera uma build Windows de CI sem assinatura.

## Dados e funcionamento web

- Progresso nativo: `%APPDATA%/BrandGame/save.json`.
- Perfil WebView2: `%LOCALAPPDATA%/BrandGame/WebView2`.
- Modo web: abre `src/web/index.html` no navegador; o progresso usa armazenamento local do navegador.
- Servidor local opcional: `node scripts/serve-web.mjs`, disponível em `http://127.0.0.1:8765`.
- **O jogo funciona offline**, com CSS compilado, fontes e logótipos incluídos. A instalação inicial de dependências de desenvolvimento e o timestamp das assinaturas continuam a precisar de Internet.
- O catálogo ativo tem **528 entradas**: tecnologia 317, automóveis 57, alimentação 40, moda 25 e media 89. As 1438 entradas sem correspondência verificada ficam preservadas nas fontes e fora das rondas; consulta a [auditoria](docs/CATALOG_AUDIT.md). Existem 100 níveis por categoria, com reutilização de marcas.
- As salas antigas são preservadas. Se usarem um logótipo que não está no catálogo offline, o jogo avisa antes de começar; o criador sugere identificadores disponíveis.
- O motor C++ é opcional. Sem `BrandEngine.dll`, a aplicação usa as mesmas regras em C#.

Consulta a [arquitetura](docs/ARCHITECTURE.md), o [guia de desenvolvimento](docs/DEVELOPMENT.md), as [melhorias propostas](docs/ROADMAP.md) e o [histórico de versões](docs/CHANGELOG.md).

Copyright (c) 2026 **p-darksy-r**. O aviso de [autoria e componentes de terceiros](COPYRIGHT.txt) identifica o âmbito do código e da identidade visual do projeto, sem alterar as licenças existentes. As marcas e logótipos apresentados no jogo pertencem aos respetivos titulares.
