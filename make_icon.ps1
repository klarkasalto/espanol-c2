Add-Type -AssemblyName System.Drawing

$root = Join-Path (Split-Path -Parent $MyInvocation.MyCommand.Path) 'android\app\src\main\res'
$accent = [System.Drawing.Color]::FromArgb(228, 87, 46)
$accentDark = [System.Drawing.Color]::FromArgb(199, 61, 28)
$cream = [System.Drawing.Color]::FromArgb(255, 248, 238)
$bg = [System.Drawing.Color]::FromArgb(251, 247, 240)
$ink = [System.Drawing.Color]::FromArgb(35, 31, 26)
$muted = [System.Drawing.Color]::FromArgb(135, 123, 108)
$appName = [string]::Concat('Espa', [char]241, 'ol C2')
$subtitle = 'A0  -  C2'

function New-RoundedPath {
  param([float]$x, [float]$y, [float]$w, [float]$h, [float]$r)
  $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $d = $r * 2
  $path.AddArc($x, $y, $d, $d, 180, 90)
  $path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  return $path
}

function New-GradientBrush {
  param([float]$x, [float]$y, [float]$size)
  $p1 = [System.Drawing.PointF]::new($x, $y)
  $p2 = [System.Drawing.PointF]::new($x + $size, $y + $size)
  return [System.Drawing.Drawing2D.LinearGradientBrush]::new($p1, $p2, $accent, $accentDark)
}

function Draw-Brand {
  param($g, [float]$x, [float]$y, [float]$size, [bool]$circle = $false, [bool]$transparent = $false)

  if (-not $transparent) {
    if ($circle) {
      $brush = New-GradientBrush $x $y $size
      $g.FillEllipse($brush, $x, $y, $size, $size)
      $brush.Dispose()
    } else {
      $path = New-RoundedPath $x $y $size $size ($size * 0.24)
      $brush = New-GradientBrush $x $y $size
      $g.FillPath($brush, $path)
      $brush.Dispose()
      $path.Dispose()
    }
    $hl = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(28, 255, 255, 255))
    $g.FillEllipse($hl, $x - $size * 0.12, $y - $size * 0.18, $size * 0.8, $size * 0.6)
    $hl.Dispose()
  }

  $fontSize = [float]($size * 0.44)
  $font = [System.Drawing.Font]::new('Georgia', $fontSize, ([System.Drawing.FontStyle]::Italic -bor [System.Drawing.FontStyle]::Bold), [System.Drawing.GraphicsUnit]::Pixel)
  $format = [System.Drawing.StringFormat]::new()
  $format.Alignment = [System.Drawing.StringAlignment]::Center
  $format.LineAlignment = [System.Drawing.StringAlignment]::Center
  $textBrush = [System.Drawing.SolidBrush]::new($cream)
  $rect = [System.Drawing.RectangleF]::new([float]$x, [float]($y - $size * 0.025), [float]$size, [float]$size)
  $g.DrawString('es', $font, $textBrush, $rect, $format)
  $textBrush.Dispose()
  $format.Dispose()
  $font.Dispose()
}

function New-Icon {
  param([int]$size, [string]$path, [bool]$round = $false, [bool]$foreground = $false)

  $bmp = [System.Drawing.Bitmap]::new($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.Clear([System.Drawing.Color]::Transparent)

  if ($foreground) {
    $art = [float]($size * 0.62)
    Draw-Brand $g ([float](($size - $art) / 2)) ([float](($size - $art) / 2)) $art $false $true
  } else {
    Draw-Brand $g 0 0 ([float]$size) $round $false
  }

  $g.Dispose()
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

function New-Splash {
  param([int]$w, [int]$h, [string]$path)
  $bmp = [System.Drawing.Bitmap]::new($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $g.Clear($bg)

  $min = [float][Math]::Min($w, $h)
  $logo = [float]($min * 0.24)
  $lx = [float](($w - $logo) / 2)
  $ly = [float](($h - $logo) / 2 - $min * 0.075)
  Draw-Brand $g $lx $ly $logo

  $fontSize = [float]($min * 0.055)
  $font = [System.Drawing.Font]::new('Georgia', $fontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $format = [System.Drawing.StringFormat]::new()
  $format.Alignment = [System.Drawing.StringAlignment]::Center
  $format.LineAlignment = [System.Drawing.StringAlignment]::Center
  $brush = [System.Drawing.SolidBrush]::new($ink)
  $rect = [System.Drawing.RectangleF]::new(0, [float]($ly + $logo + $min * 0.035), [float]$w, [float]($fontSize * 1.5))
  $g.DrawString($appName, $font, $brush, $rect, $format)
  $brush.Dispose()
  $font.Dispose()

  $font2 = [System.Drawing.Font]::new('Segoe UI', [float]($min * 0.024), [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $brush2 = [System.Drawing.SolidBrush]::new($muted)
  $rect2 = [System.Drawing.RectangleF]::new(0, [float]($ly + $logo + $min * 0.098), [float]$w, [float]($min * 0.05))
  $g.DrawString($subtitle, $font2, $brush2, $rect2, $format)
  $brush2.Dispose()
  $font2.Dispose()
  $format.Dispose()

  $g.Dispose()
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

$densities = @{
  'mdpi'    = @{ icon = 48;  fg = 108 }
  'hdpi'    = @{ icon = 72;  fg = 162 }
  'xhdpi'   = @{ icon = 96;  fg = 216 }
  'xxhdpi'  = @{ icon = 144; fg = 324 }
  'xxxhdpi' = @{ icon = 192; fg = 432 }
}

foreach ($d in $densities.Keys) {
  $dir = Join-Path $root "mipmap-$d"
  $sizes = $densities[$d]
  New-Icon $sizes.icon (Join-Path $dir 'ic_launcher.png') $false $false
  New-Icon $sizes.icon (Join-Path $dir 'ic_launcher_round.png') $true $false
  New-Icon $sizes.fg (Join-Path $dir 'ic_launcher_foreground.png') $false $true
}

$splashes = @(
  @{ w = 480;  h = 320;  p = 'drawable\splash.png' },
  @{ w = 800;  h = 480;  p = 'drawable-land-hdpi\splash.png' },
  @{ w = 480;  h = 320;  p = 'drawable-land-mdpi\splash.png' },
  @{ w = 1280; h = 720;  p = 'drawable-land-xhdpi\splash.png' },
  @{ w = 1600; h = 960;  p = 'drawable-land-xxhdpi\splash.png' },
  @{ w = 1920; h = 1280; p = 'drawable-land-xxxhdpi\splash.png' },
  @{ w = 480;  h = 800;  p = 'drawable-port-hdpi\splash.png' },
  @{ w = 320;  h = 480;  p = 'drawable-port-mdpi\splash.png' },
  @{ w = 720;  h = 1280; p = 'drawable-port-xhdpi\splash.png' },
  @{ w = 960;  h = 1600; p = 'drawable-port-xxhdpi\splash.png' },
  @{ w = 1280; h = 1920; p = 'drawable-port-xxxhdpi\splash.png' }
)

foreach ($s in $splashes) {
  New-Splash $s.w $s.h (Join-Path $root $s.p)
}

$bgXml = @"
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#E4572E</color>
</resources>
"@
Set-Content -LiteralPath (Join-Path $root 'values\ic_launcher_background.xml') -Value $bgXml -Encoding UTF8

Write-Host 'Icons and splash generated.' -ForegroundColor Green
