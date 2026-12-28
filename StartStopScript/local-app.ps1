# Starts, stops and reports the local run of the release built so far.
# Run it through start-local.bat, stop-local.bat or status-local.bat.
param(
    [ValidateSet('start', 'stop', 'status')] [string]$Action = 'status',
    [int]$Port = 3200
)

$ErrorActionPreference = 'Stop'
$root     = Split-Path -Parent $PSScriptRoot
$frontend = Join-Path $root 'source-code\frontend'
$logs     = Join-Path $PSScriptRoot 'logs'
$state    = Join-Path $logs 'local-app.pid'

# The running process that an earlier start recorded, or $null.
# The start time is compared so that a reused process id is never touched.
function Get-AppProcess {
    if (-not (Test-Path $state)) { return $null }
    $saved = Get-Content $state -Raw | ConvertFrom-Json
    $p = Get-Process -Id $saved.ProcessId -ErrorAction SilentlyContinue
    if ($p -and $p.StartTime.ToFileTimeUtc() -eq $saved.StartTime) {
        return [pscustomobject]@{ Id = $p.Id; Port = $saved.Port; Log = $saved.Log }
    }
    return $null
}

function Stop-AppTree([int]$Id) {
    & taskkill.exe /PID $Id /T /F | Out-Null
}

if ($Action -eq 'status') {
    $app = Get-AppProcess
    if ($app) {
        Write-Host "Running: http://localhost:$($app.Port)  (process $($app.Id))"
        Write-Host "Log: $($app.Log)"
    } else {
        Write-Host 'Not running.'
    }
    exit 0
}

if ($Action -eq 'stop') {
    $app = Get-AppProcess
    if ($app) {
        Stop-AppTree $app.Id
        Write-Host "Stopped the web application on port $($app.Port)."
    } else {
        Write-Host 'Nothing to stop: no web application started by start-local.bat is running.'
    }
    if (Test-Path $state) { Remove-Item $state }
    exit 0
}

# --- start ---
$app = Get-AppProcess
if ($app) {
    Write-Host "Already running: http://localhost:$($app.Port)  (run stop-local.bat first to restart)"
    exit 0
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host 'Node.js is not installed. Install Node.js 22 or newer and run this again.'
    exit 1
}

if (Get-NetTCPConnection -State Listen -LocalPort $Port, ($Port + 1) -ErrorAction SilentlyContinue) {
    Write-Host "Port $Port or $($Port + 1) is used by another program. Choose another one, for example: start-local.bat 3210"
    exit 1
}

New-Item -ItemType Directory -Force $logs | Out-Null

if (-not (Test-Path (Join-Path $frontend 'node_modules\next\dist\bin\next'))) {
    Write-Host 'Installing the libraries (first run only, a few minutes)...'
    Push-Location $frontend
    try { & npm.cmd ci } finally { Pop-Location }
    if ($LASTEXITCODE -ne 0) { Write-Host 'npm ci failed.'; exit 1 }
}

$log = Join-Path $logs ('local-web-{0}.log' -f (Get-Date -Format 'dd-MMM-yyyy-HH-mm-ss').ToUpper())
$server = Join-Path $PSScriptRoot 'preview-server.mjs'
$command = 'node "{0}" {1} > "{2}" 2>&1' -f $server, $Port, $log
$process = Start-Process cmd.exe -ArgumentList "/d /s /c `"$command`"" -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -PassThru

@{ ProcessId = $process.Id; StartTime = $process.StartTime.ToFileTimeUtc(); Port = $Port; Log = $log } |
    ConvertTo-Json | Set-Content $state -Encoding UTF8

Write-Host "Starting the web application on port $Port..."
$url = "http://127.0.0.1:$Port/?dealerToken=preview"
$deadline = (Get-Date).AddSeconds(120)
$ready = $false
while (-not $ready -and (Get-Date) -lt $deadline -and -not $process.HasExited) {
    try {
        Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 60 | Out-Null
        $ready = $true
    } catch {
        Start-Sleep -Seconds 1
    }
}

if (-not $ready) {
    Write-Host 'The web application did not answer. Last lines of the log:'
    if (Test-Path $log) { Get-Content $log -Tail 20 }
    if (-not $process.HasExited) { Stop-AppTree $process.Id }
    Remove-Item $state
    exit 1
}

Write-Host ''
Write-Host "What is built: http://localhost:$Port/preview"
Write-Host "Application:   http://localhost:$Port/?dealerToken=preview"
Write-Host "Log:  $log"
Write-Host 'Stop: stop-local.bat'
Write-Host ''
Write-Host 'NOTE: the screens are real, the data is SAMPLE data. The back end has no'
Write-Host '      startable program yet, so nothing is checked or saved.'
