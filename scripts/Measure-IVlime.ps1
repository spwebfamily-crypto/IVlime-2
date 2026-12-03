param(
    [Parameter(Mandatory)][string[]]$Log,
    [int]$MinDraws = 1000
)

$ErrorActionPreference = 'Stop'
foreach ($path in $Log) {
    $resolved = (Resolve-Path -LiteralPath $path).ProviderPath
    $fps = [System.Collections.Generic.List[double]]::new()
    $frameMs = [System.Collections.Generic.List[double]]::new()
    $noRoom = 0
    $shaderFailures = 0
    $requested = $null
    $effective = $null
    foreach ($line in [System.IO.File]::ReadLines($resolved)) {
        if ($line.StartsWith('ivlime2 requested ')) { $requested = $line }
        if ($line -match '^upscaling\s+(.+)$') { $effective = $Matches[1] }
        if ($line -match 'the texture queue.s room:.*no room, new textures wait') { $noRoom++ }
        if ($line -match 'failed to translate|pipeline-audit failed') { $shaderFailures++ }
        if ($line -match '([0-9]+(?:\.[0-9]+)?) fps, ([0-9]+(?:\.[0-9]+)?) ms/frame.*?, ([0-9]+) draws') {
            if ([int]$Matches[3] -ge $MinDraws) {
                $fps.Add([double]::Parse($Matches[1], [cultureinfo]::InvariantCulture))
                $frameMs.Add([double]::Parse($Matches[2], [cultureinfo]::InvariantCulture))
            }
        }
    }
    $fps.Sort(); $frameMs.Sort()
    $count = $fps.Count
    [pscustomobject]@{
        Log = $resolved
        Samples = $count
        RenderedFpsMedian = if ($count) { [math]::Round($fps[[int][math]::Floor(($count - 1) / 2)], 2) } else { $null }
        P95FrameMs = if ($count) { [math]::Round($frameMs[[int][math]::Ceiling(($count - 1) * 0.95)], 2) } else { $null }
        PresentedFps = $null # A separate presentation trace is required.
        TextureWaitEvents = $noRoom
        ShaderFailureEvents = $shaderFailures
        Requested = $requested
        EffectiveUpscaling = $effective
    }
}
