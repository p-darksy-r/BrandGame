<!-- Copyright (c) 2026 p-darksy-r. BrandGame. -->
# Validação

## Versão 3.11.0

- Passaram os 33 cenários no Microsoft Edge. O ensaio offline abriu o nível 11 de Comida e bebidas pelo menu. Sair do nível, consultar uma categoria completa e abrir as salas personalizadas conservou a gravação inicial.
- Os testes dos atalhos verificam o nível 1 numa campanha nova, a passagem do 10 para o 11 após reabrir o jogo, os níveis 91–100 numa categoria concluída e o progresso importado. Também verificam o teclado, o painel a 320 píxeis e a chegada tardia da gravação no Windows.
- Neste PC passaram os 28 testes web, os 21 do atualizador local, os 5 de assinatura e os 3 de diagnóstico. O Controlo de Aplicações do Windows bloqueou o arranque dos dois conjuntos de testes .NET compilados localmente. Os resultados do CI e do ensaio dos executáveis distribuídos acompanham a [versão 3.11.0](https://github.com/p-darksy-r/BrandGame/releases/tag/v3.11.0).

## Versão 3.10.0

- Passaram os 29 testes no Edge. A campanha avança do nível 10 para o 11, regressa à página 11–20 e termina no 100. Os testes também verificam o total de gravações, a recuperação das regras da sala personalizada e a conservação do recorde depois de uma tentativa falhada.
- Com o ponteiro no último píxel do botão, a posição oscilava um píxel na versão anterior. Na 3.10.0 ficou estável nos 18 fotogramas observados.
- Num perfil de teste, o nível 11 de Alimentação foi jogado sem rede. Com três respostas certas em quatro, foi possível treinar a marca falhada e abrir o nível 12. A gravação coincidiu com a que existia no fim do nível 11.
- Neste PC passaram 28 testes web, 51 verificações nativas, 21 testes do atualizador local, 5 de assinatura e 3 de diagnóstico. O Controlo de Aplicações bloqueou a execução do conjunto .NET de testes do atualizador online. O ensaio da distribuição num segundo Windows usa os ficheiros publicados. [Validação e downloads da versão 3.10.0](https://github.com/p-darksy-r/BrandGame/releases/tag/v3.10.0).

## Versão 3.9.0

- Passaram 149 verificações locais e 25 testes no Edge. As definições mostram a versão instalada sem ligação. Os testes verificaram consulta por ação do jogador, manifestos inválidos, partilha de pedidos simultâneos, nova tentativa e comparação numérica de versões.
- Neste PC, o evento 3077 confirmou o bloqueio anterior do lançador 3.8.0. Posteriormente, o mesmo executável abriu e consultou a versão do GitHub com o Smart App Control ativo. O hash coincidiu com o do ficheiro da release 3.8.0.
- O ensaio da distribuição instala o pacote publicado e pede ao jogo Windows que confirme a versão disponível através do WebView2. [Resultados e downloads da versão 3.9.0](https://github.com/p-darksy-r/BrandGame/releases/tag/v3.9.0).

## Versão 3.8.0

- Passaram os 23 cenários no Edge. Uma sala sem pista permitiu revelar a única letra por dez pontos. Na ronda seguinte, pedir duas vezes a pista de texto descontou cinco pontos no total. O teste verificou a pontuação final, o foco e o anúncio da letra com acento.
- O navegador importou uma gravação Windows com o indicador de recuperação de outro dispositivo. Depois de reabrir o jogo, a gravação importada estava ativa e a opção de recuperação continuava a apontar para o progresso anterior do navegador.
- Neste PC passaram 28 testes web, 46 verificações nativas, 21 testes do atualizador local e 5 verificações de assinatura. O Controlo de Aplicações bloqueou a execução local do conjunto de testes .NET do atualizador online. O GitHub Actions executa esse conjunto e a instalação dos binários publicados num segundo ambiente Windows. [Validação da distribuição](https://github.com/p-darksy-r/BrandGame/releases/tag/v3.8.0).

## Versão 3.7.0

- Passaram 134 verificações locais e os 21 testes de navegador no Edge. Os casos do treino incluem resposta errada, tempo esgotado, repetição após novo erro, derrota antes da última ronda e nível perfeito.
- Após dez minutos simulados de treino, a mesma marca continuou à espera de resposta. Ao regressar ao relatório, os valores apresentados e a gravação completa coincidiam com os anteriores ao treino. O jogo não enviou pedidos de gravação durante o exercício.
- Numa sala personalizada com recorde, o treino aceitou a resposta definida pelo criador e mostrou a sua pista. Tanto a saída a meio como a conclusão conservaram o resultado original. O teste do executável também percorre o treino num perfil WebView2 isolado. [Resultados da distribuição Windows](https://github.com/p-darksy-r/BrandGame/releases/tag/v3.7.0).

## Versão 3.6.0

- Passaram 133 verificações locais (26 web, 46 nativas, 36 do atualizador online, 20 do atualizador local e 5 de assinatura) e 18 testes de navegador no Edge.
- O ensaio entre dois perfis exportou um ficheiro real, verificou a pré-visualização e o cancelamento, importou o progresso e recuperou a gravação anterior após reabrir o jogo. Foi também testado o carregamento direto de um save nativo 3.5.0 no navegador. A reposição do perfil removeu a opção de recuperar o progresso anterior. Outros testes verificaram que um ficheiro incompatível ou uma falha de escrita deixam o progresso intacto.
- O teste nativo usa um perfil isolado para completar um nível, importar uma pontuação diferente e recuperar a original através do WebView2. O resultado nos executáveis distribuídos e a verificação da instalação pelo GitHub constam da [release 3.6.0](https://github.com/p-darksy-r/BrandGame/releases/tag/v3.6.0).

## Versão 3.5.0

- Passaram 124 verificações locais (21 web, 42 nativas, 36 do atualizador online, 20 do atualizador local e 5 de assinatura) e 15 testes de navegador no Edge. A verificação de recursos confirmou 543 ficheiros gerados e traduções para as 528 entradas.
- Comparação com a tag 3.4.0 nos 99 pares de níveis consecutivos de cada categoria: moda passou de 88 pares com repetição para zero e alimentação de 83 para zero. Cada marca de moda aparece 30 vezes na campanha. Em alimentação, cada marca aparece 18 ou 19 vezes. Reabrir um nível mantém a sequência.
- A regressão de assinatura confirmou que mudar o certificado Authenticode mantém a assinatura dos manifestos com a chave esperada pelo lançador e que uma chave incorreta é rejeitada. A identidade usada nesta distribuição continua a ser de desenvolvimento. Os resultados de arranque dos binários assinados e da instalação pública acompanham a [release 3.5.0](https://github.com/p-darksy-r/BrandGame/releases/tag/v3.5.0).

## Versão 3.4.0

- Passaram 116 verificações locais (19 web, 38 nativas, 36 do atualizador online, 20 do atualizador local e 3 de assinatura). A cobertura inclui as 496 pistas em português e espanhol e a migração de progresso, cópias de segurança e perfis antigos.
- Os 15 testes de navegador passaram no Microsoft Edge. Incluem uma partida offline, persistência da língua e do tema, navegação por teclado, contraste do botão principal nos quatro temas e layouts de 375, 800 e 1600 px.
- A verificação dos recursos gerados confirmou 511 ficheiros locais. A captura do menu em português está no [README](../README.md).
- Os resultados de execução dos dois binários distribuídos, a instalação numa segunda máquina e os hashes dos pacotes acompanham a [release 3.4.0](https://github.com/p-darksy-r/BrandGame/releases/tag/v3.4.0). Os testes de navegador medem o layout em píxeis e não simulam a mudança de DPI entre monitores físicos.

## Versão 3.3.0

- 94 verificações passaram: 14 testes web, 22 verificações nativas, 36 verificações do atualizador online, 19 do atualizador local e 3 de assinatura.
- Sete testes Playwright passaram, incluindo uma partida offline com estrelas persistidas, resultados nos níveis e migração de um save 3.2.0 sem inventar resultados históricos.
- O novo atualizador foi testado contra manifesto alterado, chave errada, metadata inválida, redirecionamentos externos, limites de download, ZIP inseguro, downgrade, reparação e falha/interrupção durante a substituição.
- Antes da mudança do endereço de downloads, a build assinada completou um nível, validou as respostas pela ponte nativa e gravou três estrelas no disco, num perfil isolado.
- Essa build também passou a instalação real numa pasta sem fontes e com PATH limitado ao Windows: manifesto alterado rejeitado, pacote assinado instalado e partida completa executada na app resultante. Evidência em `artifacts/install-test-*/results.json`; teste reproduzível em `tests/online.Install.ps1`.
- O proprietário tornou `BrandGame` público; a visibilidade foi confirmada e o atualizador usa as Releases desse mesmo repositório, sem autenticação.
- Depois de recompilar para usar BrandGame, o `update.exe` final tem assinatura Authenticode válida, mas foi bloqueado neste PC pelo Smart App Control (evento 3077, política VerifiedAndReputableDesktop). O bloqueio persistiu numa segunda tentativa sem alterar o ficheiro. Não foi contornado nem foram alteradas políticas de confiança.
- O `app/BrandGame.exe` final foi testado separadamente e passou o nível completo com save nativo num perfil isolado. Evidência em `artifacts/native-final-*/results.json`.
- O workflow `Published Windows release` testa os binários publicados num runner Windows, com hashes esperados fornecidos pelo publicador, download sem autenticação e perfil isolado. Usa `tests/online.Install.ps1 -Online`; o resultado é registado nas notas da release e não substitui a aceitação pelo Windows deste PC.
- As assinaturas Authenticode continuam a usar SHA-256 com timestamp; o manifesto do pacote usa RSA/SHA-256 com chave pública fixada.

Os testes nativos foram feitos neste PC. A assinatura permanece de desenvolvimento e o atualizador não modifica a confiança ou as proteções do Windows. O próprio lançador continua a ser substituído manualmente, com ele fechado.

## Versão 3.2.0

- 10 testes web, 22 verificações C#, 19 testes do atualizador e 3 testes de assinatura passaram.
- Os 510 ficheiros gerados foram verificados contra as dependências fixadas: catálogo, SVGs, fontes, CSS, licenças e manifesto.
- Seis testes Playwright: partida completa em `file://` com a rede desligada, todos os logótipos carregados, fontes locais e progresso preservado ao reabrir; recuperação de uma imagem em falta, saída durante carregamento, derrota, definições persistentes e compatibilidade das salas personalizadas.
- Verificações do relógio monotónico, tempo de pausa, migração das definições antigas e rejeição de recursos offline alterados ou fora da pasta web.
- `update.exe --help` e `update.exe --no-pause` passaram. `BrandGame.exe --smoke-test` completou um nível no WebView2, confirmou respostas pela ponte nativa e verificou o progresso gravado no disco, num perfil isolado.
- Menu e definições revistos em capturas de ecrã. As assinaturas finais mantêm Authenticode SHA-256 e timestamp RFC 3161.

O teste nativo correu neste PC; não foi feita uma campanha completa em todos os níveis, nem validação noutras máquinas ou escalas de DPI. A assinatura continua a ser de desenvolvimento. O jogo é offline; a compilação inicial, o timestamp e a publicação de releases requerem rede.

## Versão 3.1.1

- 8 testes web, 22 verificações C#, 18 testes do atualizador e 3 testes de validação de assinatura passaram.
- Integração de assinatura: certificado esperado e timestamp verificados; assinatura de cópia adulterada corretamente rejeitada.
- `update.exe --help` e `update.exe --no-pause` executados diretamente com sucesso.
- `app/BrandGame.exe --smoke-test` executado diretamente com perfil isolado: arranque WinForms/WebView2, carregamento da interface, geração de nível e resposta nativa de carregamento do save confirmados.
- Os testes de arranque não substituem uma partida completa ou testes noutras máquinas.
- Assinaturas Authenticode SHA-256 válidas, com timestamp RFC 3161. Relatório em `artifacts/signing/signatures.json`; resultados dos processos em `artifacts/smoke-*/results.json`.

O arranque passou neste PC após a preparação da assinatura própria solicitada. Não foram desativadas proteções do Windows, nem criadas exceções no antivírus. A identidade autoassinada continua sem confiança pública; outros computadores podem avisar ou bloquear. As chaves não são enviadas para o GitHub, cujo CI executa os testes e publica artefactos de validação sem assinatura.

## Histórico: versão 3.1.0

- Testes web com Node.js: dados das cinco categorias, geração dos 500 níveis, regras partilhadas de pontuação, saves antigos, submissões repetidas, pistas, conclusão do nível 100 e ordem dos scripts.
- Verificações C#: comparação e pontuação, origem da ponte web, gravação atómica, backup de saves, recuperação de JSON danificado e escritas concorrentes.
- Testes PowerShell: caminhos, junctions, recursos em falta, manifesto, substituição completa, backups, falha real de renomeação e recuperação de interrupções.
- Compilação Release e publicação Windows x64 com runtime .NET incluído.
- Verificação no navegador: arranque, menu, categorias e abertura do primeiro nível. Não foi executada uma campanha completa de jogo.

O Windows bloqueou a execução local do `update.exe` gerado através de uma política de Controlo de Aplicações. Os scripts de compilação/publicação foram executados e testados diretamente. A execução completa do lançador e da interface nativa não está validada neste ambiente. O motor C++ opcional não foi compilado aqui; a distribuição usa o motor C#.

Os binários não têm assinatura digital. Recursos externos e logótipos continuam sujeitos à disponibilidade de rede. Consulte `ROADMAP.md` para as próximas melhorias.
