Write-Host "=== Running Phase 1 Tests ===" -ForegroundColor Yellow
powershell -ExecutionPolicy Bypass -File "$PSScriptRoot\test-phase1.ps1"
if ($LASTEXITCODE -ne 0) { exit 1 }