<#
  Zero-dependency static server (PowerShell 5, built into Windows)

  Usage:
    powershell -ExecutionPolicy Bypass -File serve.ps1
    powershell -ExecutionPolicy Bypass -File serve.ps1 -Port 8080

  Site:  http://localhost:8000/
  Admin: http://localhost:8000/admin/
#>
param(
  [int]$Port = 8000,
  [string]$Root = $PSScriptRoot
)

$ErrorActionPreference = 'Stop'

$Root = [System.IO.Path]::GetFullPath($Root)
if (-not $Root.EndsWith([System.IO.Path]::DirectorySeparatorChar)) {
  $Root = $Root + [System.IO.Path]::DirectorySeparatorChar
}

$mime = @{
  '.html'  = 'text/html; charset=utf-8'
  '.htm'   = 'text/html; charset=utf-8'
  '.css'   = 'text/css; charset=utf-8'
  '.js'    = 'text/javascript; charset=utf-8'
  '.mjs'   = 'text/javascript; charset=utf-8'
  '.json'  = 'application/json; charset=utf-8'
  '.yml'   = 'text/yaml; charset=utf-8'
  '.yaml'  = 'text/yaml; charset=utf-8'
  '.md'    = 'text/markdown; charset=utf-8'
  '.txt'   = 'text/plain; charset=utf-8'
  '.svg'   = 'image/svg+xml'
  '.png'   = 'image/png'
  '.jpg'   = 'image/jpeg'
  '.jpeg'  = 'image/jpeg'
  '.gif'   = 'image/gif'
  '.webp'  = 'image/webp'
  '.ico'   = 'image/x-icon'
  '.woff'  = 'font/woff'
  '.woff2' = 'font/woff2'
  '.ttf'   = 'font/ttf'
  '.mp3'   = 'audio/mpeg'
  '.mp4'   = 'video/mp4'
}

function Send-Response {
  param(
    [System.IO.Stream]$Stream,
    [int]$Status,
    [string]$StatusText,
    [string]$ContentType,
    [byte[]]$Body,
    [bool]$HeadOnly = $false
  )

  if ($null -eq $Body) { $Body = New-Object byte[] 0 }

  $headerLines = @(
    "HTTP/1.1 $Status $StatusText",
    "Content-Type: $ContentType",
    "Content-Length: $($Body.Length)",
    "Cache-Control: no-cache",
    "Connection: close",
    "",
    ""
  )
  $headersText = $headerLines -join "`r`n"

  $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($headersText)
  $Stream.Write($headerBytes, 0, $headerBytes.Length)
  if (-not $HeadOnly -and $Body.Length -gt 0) {
    $Stream.Write($Body, 0, $Body.Length)
  }
  $Stream.Flush()
}

function Send-Text {
  param(
    [System.IO.Stream]$Stream,
    [int]$Status,
    [string]$StatusText,
    [string]$Text,
    [bool]$HeadOnly = $false
  )
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($Text)
  Send-Response -Stream $Stream -Status $Status -StatusText $StatusText -ContentType 'text/plain; charset=utf-8' -Body $bytes -HeadOnly $HeadOnly
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
try {
  $listener.Start()
} catch {
  Write-Host ""
  Write-Host "  Cannot start on port $Port : $($_.Exception.Message)" -ForegroundColor Red
  Write-Host "  Try another port: powershell -ExecutionPolicy Bypass -File serve.ps1 -Port 8080" -ForegroundColor Yellow
  Write-Host ""
  exit 1
}

Write-Host ""
Write-Host "  SIGNAL LAB local preview server is running" -ForegroundColor Green
Write-Host "  Site:  http://localhost:$Port/" -ForegroundColor Cyan
Write-Host "  Admin: http://localhost:$Port/admin/" -ForegroundColor Cyan
Write-Host "  Root:  $Root"
Write-Host "  Press Ctrl+C to stop" -ForegroundColor DarkGray
Write-Host ""

while ($true) {
  $client = $null
  try {
    $client = $listener.AcceptTcpClient()
    $client.ReceiveTimeout = 5000
    $client.SendTimeout = 5000
    $stream = $client.GetStream()

    # Read request headers until blank line, up to 64KB
    $buffer = New-Object byte[] 8192
    $raw = New-Object System.Text.StringBuilder
    $headerEnd = -1
    while ($headerEnd -lt 0) {
      $read = $stream.Read($buffer, 0, $buffer.Length)
      if ($read -le 0) { break }
      [void]$raw.Append([System.Text.Encoding]::ASCII.GetString($buffer, 0, $read))
      $headerEnd = $raw.ToString().IndexOf("`r`n`r`n")
      if ($raw.Length -gt 65536) { break }
    }

    $headerText = $raw.ToString()
    if ([string]::IsNullOrWhiteSpace($headerText)) { $client.Close(); continue }

    $lines = $headerText -split "`r`n"
    $requestLine = $lines[0]
    $parts = $requestLine -split ' '
    if ($parts.Length -lt 2) {
      Send-Text -Stream $stream -Status 400 -StatusText 'Bad Request' -Text 'Bad Request'
      $client.Close(); continue
    }

    $method = $parts[0].ToUpperInvariant()
    $target = $parts[1]
    $headOnly = ($method -eq 'HEAD')

    if ($method -ne 'GET' -and $method -ne 'HEAD') {
      Send-Text -Stream $stream -Status 405 -StatusText 'Method Not Allowed' -Text 'Method Not Allowed' -HeadOnly $headOnly
      $client.Close(); continue
    }

    # Strip query string and hash
    $reqPath = $target
    $q = $reqPath.IndexOf('?')
    if ($q -ge 0) { $reqPath = $reqPath.Substring(0, $q) }
    $h = $reqPath.IndexOf('#')
    if ($h -ge 0) { $reqPath = $reqPath.Substring(0, $h) }

    $reqPath = [System.Uri]::UnescapeDataString($reqPath)
    $reqPath = $reqPath.Replace('\', '/')
    if (-not $reqPath.StartsWith('/')) { $reqPath = '/' + $reqPath }

    if ($reqPath.EndsWith('/')) { $reqPath = $reqPath + 'index.html' }

    $relative = $reqPath.TrimStart('/')
    $fullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $relative))

    # Block directory traversal
    $rootNoSlash = $Root.TrimEnd([System.IO.Path]::DirectorySeparatorChar)
    $isInside = $fullPath.Equals($rootNoSlash, [System.StringComparison]::OrdinalIgnoreCase) -or
                ($fullPath + [System.IO.Path]::DirectorySeparatorChar).StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase)
    if (-not $isInside) {
      Send-Text -Stream $stream -Status 403 -StatusText 'Forbidden' -Text 'Forbidden' -HeadOnly $headOnly
      $client.Close(); continue
    }

    if (Test-Path -LiteralPath $fullPath -PathType Container) {
      $fullPath = Join-Path $fullPath 'index.html'
    }

    if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
      $safePath = $reqPath -replace '<', '&lt;'
      $body = "<!doctype html><meta charset='utf-8'><title>404</title><body style='font-family:monospace;padding:48px;background:#f3f0e7;color:#151713'><h1>404 Not Found</h1><p>$safePath</p><p><a href='/'>Back home</a></p></body>"
      Send-Response -Stream $stream -Status 404 -StatusText 'Not Found' -ContentType 'text/html; charset=utf-8' -Body ([System.Text.Encoding]::UTF8.GetBytes($body)) -HeadOnly $headOnly
      $client.Close(); continue
    }

    $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
    $type = $mime[$ext]
    if (-not $type) { $type = 'application/octet-stream' }

    $bytes = [System.IO.File]::ReadAllBytes($fullPath)
    Send-Response -Stream $stream -Status 200 -StatusText 'OK' -ContentType $type -Body $bytes -HeadOnly $headOnly

    Write-Host ("  {0} {1} -> 200" -f $method, $reqPath) -ForegroundColor DarkGray
  } catch {
    Write-Host ("  ! {0}" -f $_.Exception.Message) -ForegroundColor DarkYellow
  } finally {
    if ($client) {
      try { $client.Close() } catch { }
    }
  }
}