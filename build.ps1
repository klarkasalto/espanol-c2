$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

function Find-NodeDir {
  $base = Join-Path $root '..\.tools\node'
  if (Test-Path $base) {
    return (Get-ChildItem $base -Directory | Sort-Object LastWriteTime -Descending | Select-Object -First 1).FullName
  }
  return $null
}

function Find-Jdk21 {
  foreach ($base in @((Join-Path $root '..\.tools\jdk21'), (Join-Path $root '..\.tools\jdk'))) {
    if (Test-Path $base) {
      $jdk = Get-ChildItem $base -Directory -ErrorAction SilentlyContinue |
        Where-Object { $_.Name -match '21' } | Select-Object -First 1
      if ($jdk) { return $jdk.FullName }
    }
  }
  return $null
}

$outName = 'EspanolC2.apk'

$nodeDir = Find-NodeDir
if ($nodeDir) { $env:PATH = "$nodeDir;$env:PATH" }

$jdk = Find-Jdk21
if ($jdk) { $env:JAVA_HOME = $jdk }
if (-not $env:ANDROID_HOME) { $env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk" }

Write-Host "node    : $nodeDir"
Write-Host "JAVA    : $env:JAVA_HOME"
Write-Host "android : $env:ANDROID_HOME"

Write-Host "`n==> build tts plugin bundle" -ForegroundColor Cyan
cmd /c "npx esbuild tts-entry.js --bundle --format=iife --minify --outfile=www/tts.js"
if ($LASTEXITCODE -ne 0) { throw "tts bundle failed ($LASTEXITCODE)" }

Write-Host "`n==> cap sync android" -ForegroundColor Cyan
cmd /c "npx cap sync android"
if ($LASTEXITCODE -ne 0) { throw "cap sync failed ($LASTEXITCODE)" }

Write-Host "`n==> gradle assembleDebug" -ForegroundColor Cyan
Push-Location (Join-Path $root 'android')
cmd /c "gradlew.bat :app:assembleDebug --no-daemon"
$code = $LASTEXITCODE
Pop-Location
if ($code -ne 0) { throw "gradle build failed ($code)" }

$src = Join-Path $root 'android\app\build\outputs\apk\debug\app-debug.apk'
$dst = Join-Path $root $outName

Get-ChildItem -LiteralPath $root -Filter '*.apk' | Remove-Item -Force
Copy-Item -Force -LiteralPath $src -Destination $dst

$mb = [math]::Round((Get-Item -LiteralPath $dst).Length / 1MB, 2)
$hash = (Get-FileHash -LiteralPath $dst -Algorithm MD5).Hash.Substring(0, 8)
Write-Host "`nAPK ready: $dst  ($mb MB, md5 $hash)" -ForegroundColor Green
