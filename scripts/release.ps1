param(
    [Parameter(Mandatory)][string]$Version,
    [Parameter(Mandatory)][string]$Notes,
    [switch]$SkipEngine
)
$ErrorActionPreference = 'Stop'
$root = Resolve-Path (Join-Path $PSScriptRoot '..')
$launcher = Join-Path $root 'launcher'
$tauri = Join-Path $launcher 'src-tauri'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$repo = 'spwebfamily-crypto/IVlime-2'
$assetName = 'IVlime-2.exe'

if ($Version -notmatch '^\d+\.\d+\.\d+$') { throw 'Use a version like 0.2.0' }
if (git -C $root status --porcelain) { throw 'Commit or stash your changes first.' }
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) { throw 'Install GitHub CLI (gh) and authenticate before releasing.' }
$origin = git -C $root remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0 -or $origin -notin @("https://github.com/$repo.git", "git@github.com:$repo.git")) {
    throw "origin must point to the IVlime 2 repository: https://github.com/$repo.git"
}
if (git -C $root tag --list "v$Version") { throw "Tag v$Version already exists." }

function Set-Version([string]$Path, [string]$Pattern, [string]$Replacement) {
    $text = [IO.File]::ReadAllText($Path)
    $new = [regex]::Replace($text, $Pattern, $Replacement, 1)
    [IO.File]::WriteAllText($Path, $new, $utf8)
}
Set-Version (Join-Path $tauri 'Cargo.toml') '(?m)^version = "[^"]+"' "version = `"$Version`""
Set-Version (Join-Path $tauri 'tauri.conf.json') '"version": "[^"]+"' "`"version`": `"$Version`""
Set-Version (Join-Path $launcher 'package.json') '"version": "[^"]+"' "`"version`": `"$Version`""

if (-not $SkipEngine) { & (Join-Path $root 'engine\build.ps1') }
$engine = Join-Path $tauri 'resources\engine'
foreach ($f in 'victory.exe', 'engine.txt') {
    if (-not (Test-Path (Join-Path $engine $f))) { throw "The engine is not built: $f is missing from $engine" }
}
$lines = @((Get-Content (Join-Path $engine 'engine.txt') -Raw) -split "`n" | Where-Object { $_.Trim() })
if ($lines.Count -lt 3) { throw 'engine.txt needs three lines: base, engine hash, translator key' }
if ((Get-FileHash (Join-Path $engine 'victory.exe') -Algorithm SHA256).Hash.ToLower() -ne $lines[1].Trim()) {
    throw 'engine.txt does not match the victory.exe beside it'
}

# Cover and hero art in launcher\src\assets\local is not ours to publish: a release is built without it
# (the launcher shows the Leila logo then) and the folder is put back afterwards.
$art = Join-Path $launcher 'src\assets\local'
$aside = Join-Path ([IO.Path]::GetTempPath()) "leila-local-art-$PID"
if (Test-Path $art) { Move-Item $art $aside }
Push-Location $launcher
try {
    npm ci
    if ($LASTEXITCODE -ne 0) { throw 'npm ci failed' }
    npm run release
    if ($LASTEXITCODE -ne 0) { throw 'build failed' }
}
finally {
    Pop-Location
    if (Test-Path $aside) { Move-Item $aside $art }
}

$exe = Join-Path $tauri 'target\release\ivlime2.exe'
# The exe's SHA-256 goes into the release notes, so anyone can check the file they downloaded.
$local = (Get-FileHash $exe -Algorithm SHA256).Hash.ToLower()
$fullNotes = "$Notes`n`n**${assetName} SHA-256:** ``$local```n`nCheck it in PowerShell: ``Get-FileHash .\$assetName -Algorithm SHA256``. If it differs, do not run the file."
git -C $root add -A
git -C $root commit -q -m "Release IVlime 2 $Version"
if ($LASTEXITCODE -ne 0) { throw 'git commit failed' }
git -C $root tag "v$Version"
if ($LASTEXITCODE -ne 0) { throw 'git tag failed' }
git -C $root push -q origin HEAD "v$Version"
if ($LASTEXITCODE -ne 0) { throw 'git push failed' }
gh release create "v$Version" "${exe}#${assetName}" --repo $repo --title "IVlime 2 $Version" --notes $fullNotes
if ($LASTEXITCODE -ne 0) { throw 'gh release create failed' }

# What the launchers check before they install it: the asset, its size and GitHub's SHA-256 of it.
$release = gh api "repos/$repo/releases/tags/v$Version" | ConvertFrom-Json
if ($LASTEXITCODE -ne 0) { throw 'Could not verify the published release' }
$asset = $release.assets | Where-Object { $_.name -eq $assetName } | Select-Object -First 1
if (-not $asset) { throw "The release has no $assetName" }
if ([int64]$asset.size -ne (Get-Item $exe).Length) { throw "The uploaded $assetName is $($asset.size) bytes, not $((Get-Item $exe).Length)" }
$digest = $asset.digest
if ($digest -ne "sha256:$local") { throw "GitHub's digest $digest is not the built exe's sha256:$local; launchers would refuse this update" }
Write-Host "Released IVlime 2 $Version (sha256 $local)"
