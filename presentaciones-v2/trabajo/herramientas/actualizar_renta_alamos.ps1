param(
  [string]$Excel = (Join-Path $env:USERPROFILE 'zt-soma.com\Power ZLT - Documentos\CONRA-TEST\Renta y ocupación - Álamos\Evolución Renta inversor Fid de Adm.xlsx'),
  [string]$Salida = (Join-Path $PSScriptRoot '..\..\sitio\datos\alamos-renta.js')
)
# actualizar_renta_alamos.ps1 — lee el Excel «Evolución Renta inversor Fid de Adm» y escribe sitio\datos\alamos-renta.js
# con la tasa de ocupación y la renta dolarizada por mes de Álamos de Añelo. Lo corre «Abrir presentaciones.bat» antes de
# abrir la página; también se puede correr solo. No escribe nombres, CUIT ni montos en pesos: solo mes, ocupación y renta.
# Hojas que lee (por nombre):
#   Renta_Etapa1: columna B (mes de liquidación) y L (renta dolarizada), desde la fila 4 hasta la primera fila sin renta.
#   Ocupación:    la fila que empieza con «Detalle» (meses) y la que empieza con «Tasa de ocupaci» (tasas).
# Si el Excel no está en esta PC (o no se puede leer), no toca nada y deja los últimos datos que haya.
$ErrorActionPreference = 'Stop'
if (-not (Test-Path -LiteralPath $Excel)) { Write-Host "Renta Álamos: no encuentro el Excel ($Excel). Quedan los datos anteriores."; exit 0 }

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

# se copia antes de abrirlo: si alguien lo tiene abierto en Excel, igual se puede leer
$tmp = Join-Path $env:TEMP ('zlt-renta-' + [guid]::NewGuid().ToString('N') + '.xlsx')
$origen = [IO.File]::Open($Excel, 'Open', 'Read', 'ReadWrite')
try { $destino = [IO.File]::Create($tmp); try { $origen.CopyTo($destino) } finally { $destino.Close() } } finally { $origen.Close() }

function Leer-Xml($zip, [string]$ruta) {
  $e = $zip.GetEntry($ruta); if (-not $e) { return $null }
  $r = New-Object IO.StreamReader($e.Open(), [Text.Encoding]::UTF8)
  try { [xml]$x = $r.ReadToEnd(); return $x } finally { $r.Close() }
}
function Col([string]$ref) { ($ref -replace '\d', '') }
function Fila([string]$ref) { [int]($ref -replace '[A-Z]', '') }
function NumCol([string]$c) { $n = 0; foreach ($ch in $c.ToCharArray()) { $n = $n * 26 + ([int]$ch - 64) }; return $n }

$zip = [IO.Compression.ZipFile]::OpenRead($tmp)
try {
  $wb = Leer-Xml $zip 'xl/workbook.xml'
  $rels = Leer-Xml $zip 'xl/_rels/workbook.xml.rels'
  $ss = Leer-Xml $zip 'xl/sharedStrings.xml'
  $textos = @()
  if ($ss) { foreach ($si in $ss.sst.si) { $textos += $si.InnerText } }
  function Hoja([string]$nombre) {
    $h = $wb.workbook.sheets.sheet | Where-Object { $_.name -eq $nombre } | Select-Object -First 1
    if (-not $h) { throw "No está la hoja «$nombre» en el Excel." }
    $rid = $h.GetAttribute('id', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships')
    $obj = ($rels.Relationships.Relationship | Where-Object { $_.Id -eq $rid }).Target
    $ruta = if ($obj.StartsWith('/')) { $obj.TrimStart('/') } else { 'xl/' + $obj }
    $x = Leer-Xml $zip $ruta
    $celdas = @{}
    foreach ($row in $x.worksheet.sheetData.row) { foreach ($c in $row.c) {
      $v = $c.v; if ($v -is [Xml.XmlElement]) { $v = $v.'#text' }
      if ($c.t -eq 's') { $v = $textos[[int]$v] } elseif ($c.t -eq 'inlineStr') { $v = $c.is.InnerText } elseif ($c.t -eq 'str') { $v = [string]$v }
      if ($v -ne $null -and $v -ne '') { $celdas[$c.r] = $v }
    } }
    return $celdas
  }
  $MES = @('ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic')
  $inv = [Globalization.CultureInfo]::InvariantCulture
  function Mes($v) {
    $n = 0.0
    if ([double]::TryParse([string]$v, [Globalization.NumberStyles]::Float, $inv, [ref]$n) -and $n -gt 20000) {
      $f = [DateTime]::FromOADate($n); return ('{0}-{1:00}' -f $MES[$f.Month - 1], ($f.Year % 100))
    }
    $t = ([string]$v).Trim().ToLower() -replace 'sept', 'sep'
    if ($t -match '^([a-z]{3})[a-z]*[\s\-/]+(\d{2,4})$') { return ('{0}-{1}' -f $matches[1], $matches[2].Substring($matches[2].Length - 2)) }
    return $t
  }
  function Num($v) { $n = 0.0; if ([double]::TryParse([string]$v, [Globalization.NumberStyles]::Float, $inv, [ref]$n)) { return $n } return $null }

  # renta dolarizada por mes
  $r = Hoja 'Renta_Etapa1'; $renta = @()
  for ($f = 4; $f -lt 400; $f++) {
    $m = $r["B$f"]; $v = Num $r["L$f"]
    if (-not $m -or $v -eq $null) { if ($renta.Count) { break } else { continue } }
    $renta += ('{{"mes":"{0}","v":{1}}}' -f (Mes $m), [Math]::Round($v, 2).ToString($inv))
  }
  # tasa de ocupación por mes
  $o = Hoja 'Ocupación'; $fm = $null; $ft = $null
  foreach ($k in $o.Keys) { if ((Col $k) -eq 'A') { $t = ([string]$o[$k]).Trim()
    if ($t -eq 'Detalle') { $fm = Fila $k } elseif ($t -like 'Tasa de ocupaci*') { $ft = Fila $k } } }
  if (-not $fm -or -not $ft) { throw 'No encuentro las filas «Detalle» y «Tasa de ocupación» en la hoja Ocupación.' }
  $ocu = @()
  $cols = $o.Keys | Where-Object { (Fila $_) -eq $fm -and (Col $_) -ne 'A' } | Sort-Object { NumCol (Col $_) }
  foreach ($k in $cols) { $c = Col $k; $v = Num $o["$c$ft"]; if ($v -eq $null) { continue }
    if ($v -le 1.5) { $v = $v * 100 }
    $ocu += ('{{"mes":"{0}","v":{1}}}' -f (Mes $o[$k]), [Math]::Round($v, 2).ToString($inv)) }
  if (-not $renta.Count -and -not $ocu.Count) { throw 'El Excel no trajo datos de renta ni de ocupación.' }

  $hoy = (Get-Date).ToString('yyyy-MM-dd')
  $js = "/* GENERADO por trabajo/herramientas/actualizar_renta_alamos.ps1 a partir de «" + [IO.Path]::GetFileName($Excel) + "» ($hoy).`n" +
        "   No editar a mano: se pisa cada vez que se abre la herramienta. Solo meses, ocupación (%) y renta dolarizada (USD). */`n" +
        "window.ZLT_DATOS = window.ZLT_DATOS || {};`nwindow.ZLT_DATOS['alamos-de-anelo'] = {`"actualizado`":`"$hoy`",`"fuente`":`"Evolución Renta inversor Fid de Adm.xlsx`",`n  `"ocupacion`":[" + ($ocu -join ',') + "],`n  `"renta`":[" + ($renta -join ',') + "]};`n"
  $dir = Split-Path -Parent $Salida; if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Path $dir | Out-Null }
  [IO.File]::WriteAllText([IO.Path]::GetFullPath($Salida), $js, (New-Object Text.UTF8Encoding($false)))
  Write-Host ("Renta Álamos: {0} meses de ocupación y {1} de renta → {2}" -f $ocu.Count, $renta.Count, $Salida)
} catch {
  Write-Host ("Renta Álamos: no se pudo leer el Excel ({0}). Quedan los datos anteriores." -f $_.Exception.Message)
} finally { $zip.Dispose(); Remove-Item -LiteralPath $tmp -ErrorAction SilentlyContinue }
