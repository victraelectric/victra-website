# Builds site/img/ from site-photos/: two widths per photo, JPEG q82.
# Re-encoding through System.Drawing drops all metadata (EXIF, GPS).
# Run from the repo root:  powershell -ExecutionPolicy Bypass -File tools\resize-photos.ps1
# Only some photos:        add  -Only svc2-splices,svc2-feeder
# (A full run re-encodes every photo; the svc2-* files come out byte-different, so prefer -Only.)
param([string[]]$Only)
$Only = @($Only | ForEach-Object { $_ -split ',' } | Where-Object { $_ })   # -File passes "a,b" as one string
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$src  = Join-Path $root 'site-photos'
$out  = Join-Path $root 'site\img'
New-Item -ItemType Directory -Force $out | Out-Null

# output name => source path (relative to site-photos)
$photos = [ordered]@{
  'svc-panel'             = 'after\panel-new-2__20260429_141150.jpg'
  'svc-heatpump'          = 'after\heat-pump-disconnect__20261009_144422.jpg'
  'svc-lighting'          = 'after\pendant-lights__20260611_100717.jpg'
  'ba-panel-after'        = 'pairs\03-panel-replacement\after__20261005_131925.jpg'
  # The commercial service room "after" shot is left out on purpose: its labels show a street address.
  'log-meter-base'        = 'after\meter-base-new-2__20261014_133852.jpg'
  'svc2-panel'            = 'after\commercial-panel-tall-hq.jpg'
  'svc2-heatpump'         = 'after\heat-pump-roof-hq.jpg'
  'svc2-shower'           = 'after\shower-reno-hq.jpg'
  'svc2-pendants'         = 'after\pendants-highceiling-hq.jpg'
  'svc2-service'          = 'after\resi-service-upgrade-hq.jpg'
  'svc2-shoplights'       = 'after\shop-highbay-lighting-hq.jpg'
  'svc2-extlights'        = 'after\exterior-wall-lighting-hq.jpg'
  'svc2-roughin'          = 'after\resi-rough-in-hq.jpg'   # converted from HEIC via Windows imaging
  'svc2-splices'          = 'before\exposed-splices-hq.jpg'
  'svc2-feeder'           = 'before\burnt-feeder-breaker-hq.jpg'
  'svc2-blower'           = 'before\blower-motor-hq.jpg'
}

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters 1
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 82L

foreach ($name in $photos.Keys) {
  if ($Only -and $Only -notcontains $name) { continue }
  $img = [System.Drawing.Image]::FromFile((Join-Path $src $photos[$name]))
  foreach ($long in 1600, 800) {
    $scale = [Math]::Min(1.0, $long / [Math]::Max($img.Width, $img.Height))
    $w = [int][Math]::Round($img.Width * $scale); $h = [int][Math]::Round($img.Height * $scale)
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = 'HighQualityBicubic'; $g.SmoothingMode = 'HighQuality'; $g.PixelOffsetMode = 'HighQuality'
    $g.DrawImage($img, 0, 0, $w, $h)
    $bmp.Save((Join-Path $out "$name-$long.jpg"), $codec, $params)
    $g.Dispose(); $bmp.Dispose()
    Write-Output ("{0}-{1}.jpg  {2}x{3}" -f $name, $long, $w, $h)
  }
  $img.Dispose()
}
