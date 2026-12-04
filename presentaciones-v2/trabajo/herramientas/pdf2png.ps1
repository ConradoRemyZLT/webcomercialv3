# pdf2png.ps1 -Path <pdf> -Out <png> [-Page 0] [-Width 2400] [-Rect "x,y,w,h" en fracciones 0..1 de la página]
# Usa el renderizador de PDF de Windows (Windows.Data.Pdf). No instala ni baja nada.
param([string]$Path, [string]$Out, [int]$Page = 0, [int]$Width = 2400, [string]$Rect = "", [switch]$Info)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Data.Pdf.PdfDocument, Windows.Data.Pdf, ContentType = WindowsRuntime]
$null = [Windows.Data.Pdf.PdfPageRenderOptions, Windows.Data.Pdf, ContentType = WindowsRuntime]
$null = [Windows.Storage.Streams.InMemoryRandomAccessStream, Windows.Storage.Streams, ContentType = WindowsRuntime]
$gen = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Esperar($op, $tipo) { $t = $gen.MakeGenericMethod($tipo).Invoke($null, @($op)); $t.Wait(-1) | Out-Null; $t.Result }
$act = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and -not $_.IsGenericMethod -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' })[0]
function EsperarAccion($op) { $t = $act.Invoke($null, @($op)); $t.Wait(-1) | Out-Null }
$archivo = Esperar ([Windows.Storage.StorageFile]::GetFileFromPathAsync($Path)) ([Windows.Storage.StorageFile])
$pdf = Esperar ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($archivo)) ([Windows.Data.Pdf.PdfDocument])
if ($Info) { for ($i = 0; $i -lt $pdf.PageCount; $i++) { $p = $pdf.GetPage($i); "pag $i : $([math]::Round($p.Size.Width)) x $([math]::Round($p.Size.Height))" }; return }
$pag = $pdf.GetPage($Page)
$op = New-Object Windows.Data.Pdf.PdfPageRenderOptions
if ($Rect) {
  $r = $Rect.Split(',') | ForEach-Object { [double]::Parse($_, [Globalization.CultureInfo]::InvariantCulture) }
  $rw = $pag.Size.Width * $r[2]; $rh = $pag.Size.Height * $r[3]
  $op.SourceRect = New-Object Windows.Foundation.Rect(($pag.Size.Width * $r[0]), ($pag.Size.Height * $r[1]), $rw, $rh)
  $op.DestinationWidth = $Width; $op.DestinationHeight = [uint32]($Width * $rh / $rw)
} else { $op.DestinationWidth = $Width; $op.DestinationHeight = [uint32]($Width * $pag.Size.Height / $pag.Size.Width) }
$s = New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
EsperarAccion ($pag.RenderToStreamAsync($s, $op))
$ns = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($s.GetInputStreamAt(0))
$fs = [System.IO.File]::Create($Out); $ns.CopyTo($fs); $fs.Close()
"ok $Out ($($pdf.PageCount) pag; pagina $Page de $([math]::Round($pag.Size.Width)) x $([math]::Round($pag.Size.Height)))"
