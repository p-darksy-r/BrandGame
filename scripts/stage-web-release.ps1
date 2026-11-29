# Copyright (c) 2026 p-darksy-r. BrandGame.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$BaseInstallRoot)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'lib/Deployment.ps1')
. (Join-Path $PSScriptRoot 'lib/Signing.ps1')
$projectRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$baselineRoot = (Resolve-Path -LiteralPath $BaseInstallRoot).Path
# Official v3.9.0 includes the original v3.8.0 launcher.
$nativeGame = [ordered]@{
    release = 'v3.9.0'; gitRevision = 'eb3336d20cbbc5a00fca307fc9fc0f801823a828'
    sha256 = '9667e4cd76c834a0b50f2dc84574704d18e820a0b678098f9fdaf9c6de5866e3'
}
$nativeUpdater = [ordered]@{
    release = 'v3.8.0'; gitRevision = '2f75059bb6e71ab0f0047edf48760f29001d4e7f'
    sha256 = 'f5e5f443d119f277a8c5f59d2d0fc88a3573fa2950e23d581b46e9a4518fc9b1'
}
$publisher = '99B9BAB066733AD6D266F88B3B0260D1E4D16841'
$nativeInputs = @('src/csharp', 'src/cpp', 'src/updater', 'src/branding', 'icons',
    'scripts/build-icons.cjs', 'scripts/build.ps1', 'scripts/update.ps1')
foreach ($scope in @('', 'src/')) {
    foreach ($name in @('Directory.Build.*', 'Directory.Packages.*', 'global.json', 'NuGet.Config')) {
        $nativeInputs += ":(top,icase,glob)$scope$name"
    }
}

function Assert-ReleaseSources([string]$revision) {
    $pending = & git -C $projectRoot status --porcelain --untracked-files=all
    if ($LASTEXITCODE -ne 0 -or $pending) { throw 'Use um checkout limpo do commit da distribuicao.' }
    & git -C $projectRoot diff --quiet $nativeGame.gitRevision $revision -- @nativeInputs
    if ($LASTEXITCODE -ne 0) { throw 'As fontes ou a configuracao nativas divergem da release 3.9.0. Compile a distribuicao completa.' }
    # Include ignored native inputs such as the optional BrandEngine.dll, apart from compiler outputs.
    $extra = & git -C $projectRoot ls-files --others -- @nativeInputs ':(exclude,glob)**/bin/**' ':(exclude,glob)**/obj/**'
    if ($LASTEXITCODE -ne 0 -or $extra) { throw 'Existem ficheiros nativos adicionais no checkout.' }
}

$lockDirectory = Get-WorkspacePath -Root $projectRoot -RelativePath '.brandgame-updates'
[IO.Directory]::CreateDirectory($lockDirectory) | Out-Null
$lockPath = Get-WorkspacePath -Root $projectRoot -RelativePath '.brandgame-updates/update.lock'
$lock = [IO.File]::Open($lockPath, 'OpenOrCreate', 'ReadWrite', 'None')
$stage = $null
try {
    $app = Get-WorkspacePath -Root $projectRoot -RelativePath 'app'
    $updater = Get-WorkspacePath -Root $projectRoot -RelativePath 'update.exe'
    if ((Test-Path -LiteralPath $app) -or (Test-Path -LiteralPath $updater)) {
        throw 'O checkout de destino ja contem app ou update.exe. Escolha um checkout vazio.'
    }
    $revision = & git -C $projectRoot rev-parse --verify HEAD
    if ($LASTEXITCODE -ne 0) { throw 'Nao foi possivel identificar o commit da distribuicao.' }
    Assert-ReleaseSources $revision
    & node (Join-Path $PSScriptRoot 'build-web.cjs') --check
    if ($LASTEXITCODE -ne 0) { throw 'Falhou a verificacao dos recursos web. Execute npm ci e npm run build:web.' }

    $stageRelative = 'artifacts/staging/web-release-' + [guid]::NewGuid().ToString('N')
    $stage = Get-WorkspacePath -Root $projectRoot -RelativePath $stageRelative
    $stagedApp = Join-Path $stage 'app'
    [IO.Directory]::CreateDirectory($stagedApp) | Out-Null
    $stagedGame = Join-Path $stagedApp 'BrandGame.exe'
    $stagedUpdater = Join-Path $stage 'update.exe'
    [IO.File]::Copy((Get-WorkspacePath -Root $baselineRoot -RelativePath 'app/BrandGame.exe'), $stagedGame)
    [IO.File]::Copy((Get-WorkspacePath -Root $baselineRoot -RelativePath 'update.exe'), $stagedUpdater)
    $gameSignature = Assert-SignedBinary -Path $stagedGame -ExpectedThumbprint $publisher
    $updaterSignature = Assert-SignedBinary -Path $stagedUpdater -ExpectedThumbprint $publisher
    if ($gameSignature.sha256 -cne $nativeGame.sha256 -or $updaterSignature.sha256 -cne $nativeUpdater.sha256) {
        throw 'Os executaveis fornecidos diferem dos ficheiros oficiais da release 3.9.0.'
    }

    # Export only the files committed under src/web, including all offline assets.
    $webArchive = Join-Path $stage 'web.zip'
    & git -C $projectRoot archive --format=zip "--output=$webArchive" $revision -- src/web
    if ($LASTEXITCODE -ne 0) { throw 'Falhou a exportacao de src/web a partir do commit.' }
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    [IO.Compression.ZipFile]::ExtractToDirectory($webArchive, $stage)
    [IO.Directory]::Move((Join-Path $stage 'src/web'), (Join-Path $stagedApp 'web'))
    $shortRevision = & git -C $projectRoot rev-parse --short $revision
    if ($LASTEXITCODE -ne 0) { throw 'Nao foi possivel identificar a revisao.' }
    [ordered]@{
        version = (Get-Content -LiteralPath (Join-Path $projectRoot 'VERSION') -Raw).Trim()
        sourceHash = Get-SourceFingerprint -Root $projectRoot
        gitRevision = $shortRevision; builtAtUtc = [DateTime]::UtcNow.ToString('o'); runtime = 'win-x64'
        source = 'web-release'; nativeGame = $nativeGame; nativeUpdater = $nativeUpdater; signing = $gameSignature
    } | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath (Join-Path $stagedApp 'build-info.json') -Encoding UTF8
    Assert-AppPayload -Path $stagedApp
    Assert-ReleaseSources $revision
    $headNow = & git -C $projectRoot rev-parse --verify HEAD
    if ($LASTEXITCODE -ne 0 -or $headNow -ne $revision) { throw 'O checkout mudou durante a preparacao.' }

    # The shared deployment lock covers both final moves. Never replace existing files.
    [IO.File]::Move($stagedUpdater, $updater)
    try { [IO.Directory]::Move($stagedApp, $app) }
    catch {
        [IO.File]::Move($updater, $stagedUpdater)
        throw
    }
    Write-Host "Distribuicao web $shortRevision preparada com o jogo $($nativeGame.release) e o lancador $($nativeUpdater.release)."
} finally {
    try {
        if ($stage -and (Test-Path -LiteralPath $stage)) {
            $checked = Get-WorkspacePath -Root $projectRoot -RelativePath $stageRelative
            if ($checked -eq $stage) { Remove-Item -LiteralPath $checked -Recurse -Force }
        }
    } finally { $lock.Dispose() }
}
