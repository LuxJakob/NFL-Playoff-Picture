$urls = @(
    "https://a.espncdn.com/i/teamlogos/nfl/500/ten.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/lac.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/mia.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/buf.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/den.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/kc.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/jax.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/pit.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/cin.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/cle.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/ne.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/hou.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/lv.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/nyj.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/bal.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/ind.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/ari.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/sf.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/chi.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/min.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/det.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/nyg.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/gb.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/sea.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/lar.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/car.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/wsh.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/dal.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/tb.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/phi.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/atl.png"
    "https://a.espncdn.com/i/teamlogos/nfl/500/no.png"
)

# Use the folder where the script is saved
$targetFolder = if ($PSScriptRoot) { $PSScriptRoot } else { Get-Location }

foreach ($url in $urls) {
    $fileName = Split-Path $url -Leaf
    $filePath = Join-Path $targetFolder $fileName
    Write-Host "Downloading $fileName..."
    Invoke-WebRequest -Uri $url -OutFile $filePath
}

Write-Host "Done! All 32 logos saved to $targetFolder" -ForegroundColor Green