# 2026-12-01：通过 MCP v2.8.0 读取单篇笔记的创作者中心数据（替代 pull.js + session.json）
# 用法：
#   powershell -File tools\pipeline\mcp-stats.ps1 -NoteId 6b0e92f4000000002c03575c
#   powershell -File tools\pipeline\mcp-stats.ps1 -NoteId <id> -Save
# 输出：stdout 打印 MCP 返回的 JSON 文本；-Save 时另存 data\metrics\note-<id>.json
param(
    [Parameter(Mandatory = $true)][string]$NoteId,
    [string]$Port = '18060',
    [switch]$Save
)
$ErrorActionPreference = 'Stop'
$Root = 'D:\workbuddy_project\video'

function Invoke-Mcp([string]$Body) {
    $resp = Invoke-WebRequest -Uri "http://localhost:$Port/mcp" -Method Post `
        -ContentType 'application/json; charset=utf-8' `
        -Headers @{ Accept = 'application/json, text/event-stream' } `
        -Body ([System.Text.Encoding]::UTF8.GetBytes($Body)) -UseBasicParsing -TimeoutSec 180
    $raw = [System.Text.Encoding]::UTF8.GetString($resp.RawContentStream.ToArray())
    $line = ($raw -split "`n" | Where-Object { $_ -match '"result"|"error"' } | Select-Object -Last 1)
    if (-not $line) { throw "MCP 返回无法解析：$($raw.Substring(0, [Math]::Min(200, $raw.Length)))" }
    return $line
}

$body = '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_note_stats","arguments":{"note_id":"' + $NoteId + '"}}}'
try {
    $line = Invoke-Mcp $body
} catch {
    throw "MCP 不可达（端口 $Port）。先运行 mcp\start-mcp.ps1，或检查 AUTH_TOKEN / 登录态。原始错误：$($_.Exception.Message)"
}

$obj = $line | ConvertFrom-Json
if ($obj.error) { throw "MCP 报错：$($obj.error.message)" }
$text = ($obj.result.content | ForEach-Object { $_.text }) -join ' '
$text | Write-Output

if ($Save) {
    $dir = Join-Path $Root 'data\metrics'
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    $out = Join-Path $dir ("note-$NoteId.json")
    [System.IO.File]::WriteAllText($out, $text, (New-Object System.Text.UTF8Encoding($false)))
    Write-Host "已保存: $out"
}
