<!-- Copyright (c) 2026 p-darksy-r. BrandGame. -->
# Histórico de versões

## 3.11.0 — 2026-11-29

- O painel **O teu progresso** permite começar o próximo nível de cada categoria e abrir a lista de salas personalizadas.
- A escolha de categoria em **Vamos jogar** abre a página que contém o próximo nível por concluir. Nas categorias completas, os atalhos abrem a página dos níveis 91 a 100 para rever recordes ou voltar a jogar.
- O jogo usa os níveis desbloqueados da gravação existente, incluindo o progresso importado. O formato das gravações e das preferências é o mesmo da versão 3.10.0.

## 3.10.0 — 2026-11-29

- O resultado de uma vitória na campanha permite começar o nível seguinte. Podes repetir uma partida da campanha ou uma sala personalizada diretamente do resultado.
- Os botões mantêm a posição quando o ponteiro está no seu limite, para ser mais fácil clicar em Continuar.
- Em caso de derrota, o resultado indica se as vidas acabaram ou quantas respostas certas o nível exigia.
- Ao voltar à lista da campanha, o jogo abre a página do nível em que estavas, incluindo quando passaste do nível 10 para o 11.
- O pacote atualiza os ficheiros web e conserva os executáveis assinados do jogo 3.9.0 e do atualizador 3.8.0.

## 3.9.0 — 2026-11-27

- As definições do jogo Windows permitem consultar a versão publicada no GitHub e comparar o manifesto assinado com a versão instalada. A consulta só usa a rede quando o jogador a pede.
- As duas edições permitem abrir a página oficial de versões. O jogo Windows abre essa página no navegador predefinido.
- A versão 3.9.0 distribui o lançador já publicado na versão 3.8.0, com a mesma assinatura e o mesmo SHA-256.
- Novo diagnóstico de leitura do registo de integridade do Windows para identificar bloqueios do jogo ou do atualizador pelo hash do executável.

## 3.8.0 — 2026-11-27

- Pistas com indicação de disponibilidade nas partidas. Uma sala sem pista de texto já não desconta cinco pontos. A revelação de letras indica o carácter e a posição e termina quando o nome está completo.
- Importação direta de gravações Windows compatíveis nas definições do navegador, incluindo as de perfis que já importaram progresso. A confirmação mostra os dados antes de os substituir e conserva a gravação anterior do destino.
- Ao pedir o arranque de um jogo instalado, o atualizador distingue os problemas de arranque dos erros de instalação e indica onde encontrar a cópia web local quando o controlo de aplicações do Windows bloqueia o jogo.

## 3.7.0 — 2026-11-26

- Novo modo **Treinar as que falhei** no resultado dos níveis e das salas personalizadas. Permite rever, sem cronómetro, as marcas falhadas por resposta errada ou por tempo esgotado.
- Cada acerto retira a marca do treino. As restantes voltam a aparecer até serem reconhecidas. O treino preserva a pontuação, as estrelas, os desbloqueios e os recordes da partida.

## 3.6.0 — 2026-11-26

- Exportação e importação de progresso entre perfis Windows e navegadores, num ficheiro local. A cópia inclui níveis, recordes, pontuação, salas e preferências.
- Pré-visualização antes de substituir o progresso, com opção de cancelar. Após uma importação, a gravação anterior pode ser recuperada nas definições.

## 3.5.0 — 2026-11-20

- Mais 12 marcas de moda e 20 de alimentação, com logótipos offline e pistas em português de Portugal, inglês e espanhol. O menu mostra a contagem do catálogo instalado.
- Respostas como `Zabka` e `Intermarche` recebem o mesmo crédito que as grafias com acentos. As pistas revelam as letras com a grafia original.
- Rotação de marcas nos 100 níveis de cada uma destas duas categorias. Os níveis consecutivos têm conjuntos distintos e as repetições do mesmo nível continuam determinísticas.
- A assinatura dos executáveis e a chave do manifesto podem ser configuradas separadamente. Os lançadores existentes mantêm a verificação do manifesto com a chave original. O teste de arranque regista o resultado de cada executável quando o Windows bloqueia um deles.

## 3.4.0 — 2026-11-20

- O projeto e o repositório passam a chamar-se **BrandGame**. O novo lançador procura a versão mais recente no endereço atual. Quem vem da versão 3.3.0 precisa de substituir o lançador uma vez. [Instruções de atualização](UPDATES.md).
- A aplicação copia o progresso e o perfil WebView2 antigos para as pastas BrandGame. O navegador também recupera a gravação anterior quando se abre o jogo na mesma origem.
- Menu com progresso por categoria, botões com ícones vetoriais e ajuda com as regras, custos das pistas e atalhos de teclado.
- Menus e 496 pistas em português de Portugal, inglês e espanhol. A língua e o tema ficam guardados entre partidas.
- Quatro temas à escolha (Meia-noite, Claro, Floresta e Ametista), janela Windows redimensionável e ícones próprios para o jogo e o atualizador, organizados em `icons/`.
- Autoria do código e da identidade visual atribuída a p-darksy-r. As licenças dos recursos de terceiros acompanham a distribuição.

Os resultados dos testes e da verificação dos executáveis constam do [registo de validação](VALIDATION.md).

## 3.3.0 — 2026-11-05

- Atualizador online independente, com canais preview/stable, consulta, reparação da mesma versão e recuperação sem rede.
- Código e downloads reunidos num único repositório público, com tag da versão no ramo `main` e pacotes nas Releases.
- Manifestos RSA/SHA-256 e chave pública fixada; verificação do ZIP, limites de download/extração e rejeição de caminhos inseguros.
- Substituição de app com backup, bloqueio partilhado e recuperação; compilação local mantida com --local/--watch.
- Lançador incluído no pacote Windows; substituição do próprio update.exe feita com ele fechado.
- Estrelas e recordes por nível e dificuldade, sem duplicação de estrelas em repetições ou criação de salas.
- Saves anteriores preservam pontos, níveis e salas; resultados históricos desconhecidos identificados na interface.
- Testes de assinatura do pacote, downgrade, falhas de rede, ZIP inseguro, rollback e migração do progresso.

## 3.2.0 — 2026-11-02

- Jogo offline com CSS compilado, fontes e logótipos locais; licenças e origens incluídas.
- Catálogo ativo de 496 entradas, correções de identificadores e pistas, exclusão de logótipos errados e preservação das fontes originais.
- Manifesto SHA-256 dos recursos, validado antes de substituir a app, e geração reproduzível verificada no CI.
- Cronómetro monotónico iniciado após a imagem, pausa explícita/automática e falhas de carregamento sem perda de vidas.
- Movimento reduzido; removidos os controlos de FPS/VSync sem efeito e corrigidos os nomes das definições.
- Criação de salas limitada aos logótipos locais disponíveis; salas antigas preservadas.
- Testes completos no navegador offline, falhas de imagem, derrota, persistência e migração de definições.
- Smoke test Windows ampliado para uma partida completa e confirmação do save no disco.
- Versão frontend gerada a partir de VERSION e documentação atualizada.

Mantém assinatura autoassinada de desenvolvimento; a atualização online fica para a próxima etapa.

## 3.1.1 — 2026-11-01

- Assinatura Authenticode SHA-256 nos dois executáveis com identidade própria do BrandGame e timestamp RFC 3161.
- Chave privada não exportável no Windows; preparação explícita de confiança apenas no perfil do programador.
- Compilação e empacotamento exigem assinaturas válidas; CI sem chave fica explicitamente identificado como não assinado.
- Verificação de assinatura, certificado esperado e integridade; teste de rejeição de um executável adulterado.
- Testes de arranque reais do atualizador e do jogo com perfil isolado passaram neste PC, incluindo WebView2 e comunicação nativa de saves.
- Pacote web para jogar no navegador; documentação das limitações da assinatura de desenvolvimento e da futura assinatura pública.

Esta é uma release de desenvolvimento assinada. Não garante aceitação automática por Windows noutros computadores.

## 3.1.0 — 2026-11-01

- Reorganização em fontes, distribuição, scripts, documentação e testes.
- Aplicação Windows publicada em `app/BrandGame.exe`, com recursos em `app/web`.
- `update.exe` local com atualização pontual, modo de observação e lançamento opcional.
- Compilação antes da substituição, backups, bloqueio de concorrência e recuperação de interrupções.
- Frontend dividido por responsabilidade e catálogo separado por categoria.
- Correções no gerador de níveis, submissões repetidas, custo de pistas e nomes de salas.
- Contraste dos logótipos sobre o fundo escuro e registo de conclusão do nível 100.
- Serviços nativos separados, persistência mais segura e validação da origem das mensagens.
- README atualizado com o endereço do repositório do projeto.

Limitações conhecidas: recursos visuais externos; algumas marcas sem logótipos; binários sem assinatura digital que podem ser bloqueados por políticas do Windows; atualização baseada no código local.
