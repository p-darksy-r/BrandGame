<!-- Copyright (c) 2026 p-darksy-r. BrandGame. -->
# Atualizações Windows

Coloca `update.exe` ao lado da pasta `app`. O jogo é offline; o atualizador usa a rede quando é executado. A instalação online não requer código-fonte, SDK .NET, Node.js ou SignTool.

```powershell
.\update.exe --check                  # Consultar versão autenticada
.\update.exe --no-pause               # Instalar a versão mais recente elegível
.\update.exe --launch --no-pause      # Abrir o jogo depois
.\update.exe --channel stable        # Excluir releases de desenvolvimento
.\update.exe --repair --no-pause      # Reinstalar a mesma versão
.\update.exe --recover --no-pause     # Recuperar interrupção, sem rede
```

Com `--launch`, o código de saída `2` indica que o atualizador encontrou ou instalou o jogo, mas o Windows não conseguiu abri-lo. A mensagem mostra a causa e o caminho para a cópia web, se estiver disponível.

A partir da 3.9, a secção **Atualizações** das definições Windows também consulta a versão mais recente do canal predefinido. A aplicação verifica o mesmo manifesto assinado que o lançador. Para instalar pelo ZIP, abre as versões oficiais no navegador e extrai o pacote numa nova pasta. Na edição web podes consultar a versão instalada e abrir essa mesma página.

As releases são obtidas do repositório público **p-darksy-r/BrandGame**, que também contém o código e o README no `main`. Cada versão tem uma tag `vX.Y.Z` nesse histórico, com os pacotes anexados à respetiva Release. Não é necessário outro branch nem são usados tokens dos jogadores.

O canal predefinido `preview` inclui releases estáveis e de desenvolvimento. A seleção usa a maior versão numérica `X.Y.Z`, com tag `vX.Y.Z`, ZIP Windows e ambos os ficheiros de manifesto. Drafts e releases antigas sem manifesto são ignorados. Nunca se instala uma versão inferior à instalada, mesmo com `--repair`. Se não existir uma release elegível no canal, a app instalada permanece.

O download verifica `release-manifest.json` com `release-manifest.sig` usando a chave pública embebida no lançador. A assinatura cobre versão, canal, tamanho e SHA-256 do ZIP completo. Redirecionamentos ficam limitados aos servidores HTTPS do GitHub. O pacote tem limites de tamanho/entradas, e a extração recusa travessia de pastas, caminhos Windows especiais, ligações e nomes duplicados. O CI sem chave não gera estes manifestos assinados.

Os ficheiros são preparados em `.brandgame-updates/stage-*`. Antes da troca, o jogo tem de estar fechado; não são terminados processos. A app anterior fica em `.brandgame-updates/backup-*`. O registo `pending.json` permite restaurar uma troca interrompida. Os saves em AppData e o perfil WebView2 não fazem parte da pasta substituída. Mantém os backups de que precisares; não há limpeza automática nesta versão.

O lançador em execução não é substituído. Para atualizar o próprio `update.exe`, extrai a nova cópia da release com o lançador fechado. Isto também será necessário numa futura mudança de protocolo ou chave pública. A autenticação do pacote não instala certificados nem garante que o Windows aceite um executável com assinatura de desenvolvimento.

## Atualizar quando o Windows bloqueia o lançador

Descarrega o ZIP Windows da [release oficial](https://github.com/p-darksy-r/BrandGame/releases). Podes comparar o resultado de `Get-FileHash -Algorithm SHA256` com o ficheiro `.sha256` da mesma versão. Fecha o jogo, extrai o ZIP numa pasta nova e abre `app/BrandGame.exe`. O jogo continua a usar a gravação em `%APPDATA%/BrandGame`. Conserva a instalação anterior até confirmares o resultado. Se o Windows bloquear o jogo, abre `app/web/index.html` no navegador a partir da pasta instalada. Podes importar o `save.json` da aplicação nas definições.

Os pacotes 3.10.0 e 3.11.0 atualizam a parte web da aplicação e usam os executáveis assinados distribuídos na 3.9.0. A versão do jogo aparece nas definições. As propriedades de `BrandGame.exe` no Windows continuam a identificar o anfitrião nativo como 3.9.0 e as de `update.exe` identificam o lançador como 3.8.0. Quem já tem esse lançador só precisa de fechar o jogo e executar o atualizador habitual.

## Desenvolvimento e pacote local

`update.exe --local` compila as fontes locais; `--watch` mantém esse modo em observação. Requer o ambiente de desenvolvimento documentado no README. Ambos os modos partilham um bloqueio e recusam avançar sobre uma transação interrompida do outro modo.

Um pacote já descarregado pode ser instalado sem rede, mantendo a verificação:

```powershell
.\update.exe --install-package BrandGame-3.11.0-win-x64.zip --manifest release-manifest.json --signature release-manifest.sig --no-pause
```

Não há opção para aceitar um pacote sem assinatura, trocar a chave de confiança pela linha de comandos ou forçar um downgrade.

## Migração do nome na versão 3.4.0

O repositório chama-se agora `p-darksy-r/BrandGame`. Os lançadores 3.3.0 validavam os URLs com o nome anterior, pelo que é necessário substituir o `update.exe` pela versão 3.4.0, com o processo fechado. O novo lançador usa o endereço atual. Os saves são migrados pela aplicação e os originais são preservados.
