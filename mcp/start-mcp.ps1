# 启动 xiaohongshu-mcp 服务（监听 http://localhost:18060/mcp）
# 用法: 右键"在 PowerShell 中运行"，或 powershell -File start-mcp.ps1
$exe = Join-Path $PSScriptRoot "xiaohongshu-mcp.exe"
$running = Get-Process -Name "xiaohongshu-mcp" -ErrorAction SilentlyContinue
if ($running) {
    Write-Host "服务已在运行 (PID $($running.Id))，无需重复启动。"
} else {
    Start-Process -FilePath $exe -WorkingDirectory $PSScriptRoot -WindowStyle Hidden
    Start-Sleep -Seconds 8
    try {
        $r = Invoke-WebRequest -Uri "http://localhost:18060/mcp" -Method Post -ContentType "application/json" -Headers @{ "Accept" = "application/json, text/event-stream" } -Body '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"check","version":"1.0"}}}' -UseBasicParsing
        Write-Host "启动成功，HTTP $($r.StatusCode)。端点: http://localhost:18060/mcp"
    } catch {
        Write-Host "启动失败: $($_.Exception.Message)"
    }
}
