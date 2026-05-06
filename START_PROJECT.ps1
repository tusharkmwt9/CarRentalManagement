# Fix Node.js Path
$env:PATH += ";C:\Program Files\nodejs"

Write-Host "----------------------------------------" -ForegroundColor Cyan
Write-Host "⚙️  SANWARIYA RENTALS: STARTING ENGINES..." -ForegroundColor Cyan
Write-Host "----------------------------------------" -ForegroundColor Cyan

# STEP 0: CLEAN UP (Kill existing processes on port 5000 and 3000)
Write-Host "🧹 Clearing old processes..." -ForegroundColor Gray
$ports = @(5000, 3000)
foreach ($port in $ports) {
    $proc = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
    if ($proc) {
        Stop-Process -Id $proc.OwningProcess -Force -ErrorAction SilentlyContinue
        Write-Host "✅ Cleared Port $port" -ForegroundColor Gray
    }
}

# Start Backend in background
Write-Host "🚀 Launching Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "`$env:PATH += ';C:\Program Files\nodejs'; cd backend; & 'C:\Program Files\nodejs\node.exe' server.js"

# Start Frontend in this window
Write-Host "🏎️  Launching Frontend (React)..." -ForegroundColor Green
cd frontend
& "C:\Program Files\nodejs\npm.cmd" start
