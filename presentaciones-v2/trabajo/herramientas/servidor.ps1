param([int]$Port = 8770, [string]$Root = $PSScriptRoot)
# Servidor local de archivos estaticos (solo localhost). No necesita instalar nada.
$ErrorActionPreference = 'Stop'
$rootFull = [IO.Path]::GetFullPath($Root)
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Sirviendo $rootFull en http://localhost:$Port/"
$mime = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'; '.webp' = 'image/webp'; '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'
  '.png' = 'image/png'; '.svg' = 'image/svg+xml'; '.gif' = 'image/gif'; '.woff2' = 'font/woff2'; '.woff' = 'font/woff'
  '.pdf' = 'application/pdf'; '.gz' = 'application/gzip'; '.ico' = 'image/x-icon'; '.mp4' = 'video/mp4'; '.txt' = 'text/plain; charset=utf-8'
}
# Registro de eventos de seguridad: una linea JSON por evento, a la consola y a %TEMP% (fuera de OneDrive).
# Sin query (puede traer ?cliente=<nombre>), sin cabeceras; IP solo si no es loopback.
$logSeguridad = Join-Path $env:TEMP 'zlt-presentaciones-seguridad.log'
function Write-EventoSeguridad([string]$Evento, $Req, [int]$Codigo) {
  $ruta = $Req.Url.AbsolutePath; if ($ruta.Length -gt 200) { $ruta = $ruta.Substring(0, 200) }
  $e = [ordered]@{ fecha = (Get-Date).ToString('o'); evento = $Evento; metodo = $Req.HttpMethod; ruta = $ruta; codigo = $Codigo }
  if (-not (Test-Loopback $Req)) { $e.ip = $Req.RemoteEndPoint.Address.ToString() }
  $linea = $e | ConvertTo-Json -Compress
  Write-Host $linea
  try { [IO.File]::AppendAllText($logSeguridad, $linea + "`n") } catch {}
}
function Test-Loopback($Req) {
  $ip = $Req.RemoteEndPoint.Address
  if ($ip.IsIPv4MappedToIPv6) { $ip = $ip.MapToIPv4() }
  [Net.IPAddress]::IsLoopback($ip)
}
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $h = $ctx.Response.Headers
    $h['X-Content-Type-Options'] = 'nosniff'
    $h['Referrer-Policy'] = 'strict-origin-when-cross-origin' # no-referrer rompe YouTube
    $h['X-Frame-Options'] = 'SAMEORIGIN'
    $h['Content-Security-Policy'] = "frame-ancestors 'self'"
    $h['Permissions-Policy'] = 'camera=(), microphone=(), geolocation=(), payment=()' # Kuula usa fullscreen y sensores
    # escucha en todas las interfaces (http.sys): solo se atiende a esta misma maquina
    if (-not (Test-Loopback $ctx.Request)) {
      $ctx.Response.StatusCode = 403; Write-EventoSeguridad 'origen_no_local' $ctx.Request 403; continue
    }
    if ($ctx.Request.HttpMethod -notin 'GET', 'HEAD') {
      $ctx.Response.StatusCode = 405; $h['Allow'] = 'GET, HEAD'
      Write-EventoSeguridad 'metodo_no_permitido' $ctx.Request 405; continue
    }
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    if ($rel -eq '') { $rel = 'index.html' }
    # ':' (flujos de NTFS como ::$DATA, o 'C:') hace fallar GetFullPath: 404 como cualquier archivo inexistente
    if ($rel.Contains(':')) {
      $ctx.Response.StatusCode = 404; Write-EventoSeguridad 'ruta_invalida' $ctx.Request 404; continue
    }
    $full = [IO.Path]::GetFullPath((Join-Path $rootFull $rel))
    # dentro de la carpeta servida: la propia carpeta o algo que empieza con ella más la barra (no alcanza con el prefijo:
    # "sitio-viejo" empieza con "sitio")
    $rootSep = $rootFull.TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
    if (-not ($full -eq $rootFull -or $full.StartsWith($rootSep, [StringComparison]::OrdinalIgnoreCase))) {
      $ctx.Response.StatusCode = 403
      Write-EventoSeguridad 'fuera_de_raiz' $ctx.Request 403
    } else {
      if (Test-Path -LiteralPath $full -PathType Container) { $full = Join-Path $full 'index.html' }
      if (Test-Path -LiteralPath $full -PathType Leaf) {
        $bytes = [IO.File]::ReadAllBytes($full)
        $ext = [IO.Path]::GetExtension($full).ToLowerInvariant()
        $ct = $mime[$ext]; if (-not $ct) { $ct = 'application/octet-stream' }
        $ctx.Response.ContentType = $ct
        $ctx.Response.Headers['Cache-Control'] = 'no-store'
        $ctx.Response.ContentLength64 = $bytes.Length
        if ($ctx.Request.HttpMethod -eq 'GET') { $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length) } # HEAD: sin cuerpo (escribirlo daba 500)
      } else {
        $ctx.Response.StatusCode = 404
      }
    }
  } catch {
    try { $ctx.Response.StatusCode = 500 } catch {}
  } finally {
    try { $ctx.Response.Close() } catch {}
  }
}
