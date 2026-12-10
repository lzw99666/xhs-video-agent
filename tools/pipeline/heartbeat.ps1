# 小红书每日心跳启动器（2026-10-27）
# 由 Trae Schedule 以「前台沙箱外 + WMI 派生」方式调用（避免进程随会话结束被回收）。
# 本脚本负责：补全 PATH / 解析模型 / 注入 CODEBUDDY_CONFIG_DIR / 把 CLI 输出写入 cache\heartbeat\。
# 注意：本文件必须以 UTF-8 BOM 保存，否则 PowerShell 5.1 会按 GBK 解析中文导致乱码。
# 不能用 Stop：PowerShell 5.1 会把 CLI 写到 stderr 的普通日志当成错误记录并终止脚本
$ErrorActionPreference = 'Continue'

$Root = 'D:\workbuddy_project\video'
$env:CODEBUDDY_CONFIG_DIR = 'D:\codebuddy-config'
# WMI 派生的进程只继承系统 PATH，拿不到用户级 npm 全局目录，必须显式补全
$env:PATH = "$env:APPDATA\npm;D:\Node.js;$env:PATH"
Set-Location $Root

$LogDir = Join-Path $Root 'cache\heartbeat'
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null
$Log = Join-Path $LogDir ((Get-Date -Format 'yyyyMMdd-HHmmss') + '.log')
$CodeBuddy = Join-Path $env:APPDATA 'npm\codebuddy.ps1'

function Write-Log([string]$Text) {
    $Text | Out-File -FilePath $Log -Append -Encoding UTF8
}

"=== heartbeat start $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') ===" | Out-File -FilePath $Log -Encoding UTF8

# 单实例锁：定时触发与手动触发可能同时拉起，双实例会互抢会话进程树、一起被回收。
$Mutex = New-Object System.Threading.Mutex($false, 'Local\xhs-heartbeat')
if (-not $Mutex.WaitOne(0)) {
    "=== heartbeat skip $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') reason=already-running ===" | Out-File -FilePath $Log -Append -Encoding UTF8
    exit 0
}

try {
    if (-not (Test-Path $CodeBuddy)) { throw "找不到 codebuddy.ps1：$CodeBuddy" }

    # 模型路由：与 WORKFLOW 9.2 一致——由拉起方解析后显式传给 CLI
    $Resolve = & (Join-Path $Root 'tools\model\switch-free-model.ps1') -Stage writing -ResolveOnly 2>&1 | Out-String
    $Match = [regex]::Match($Resolve, 'MODEL=(\S+)')
    if (-not $Match.Success) { throw "MODEL 解析失败：`n$Resolve" }
    $Model = $Match.Groups[1].Value
    Write-Log "model=$Model"

    # 2026-12-01：MCP 探活（发布/抓数都依赖 18060）。电脑重启后服务不会自启，不检查就会整段发布失败。
    function Test-Mcp {
        $b = '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"check_login_status","arguments":{}}}'
        try {
            $r = Invoke-WebRequest -Uri 'http://localhost:18060/mcp' -Method Post -ContentType 'application/json; charset=utf-8' `
                -Headers @{ Accept = 'application/json, text/event-stream' } `
                -Body ([System.Text.Encoding]::UTF8.GetBytes($b)) -UseBasicParsing -TimeoutSec 20
            $raw = [System.Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
            return $raw
        } catch { return $null }
    }

    $McpRaw = Test-Mcp
    if (-not $McpRaw) {
        Write-Log "mcp: 18060 无响应，尝试拉起 start-mcp.ps1"
        try { & (Join-Path $Root 'mcp\start-mcp.ps1') 2>&1 | ForEach-Object { Write-Log ("mcp-start> " + $_) } } catch { Write-Log ("mcp-start 失败: " + $_.Exception.Message) }
        for ($i = 0; $i -lt 6; $i++) { Start-Sleep -Seconds 5; $McpRaw = Test-Mcp; if ($McpRaw) { break } }
    }
    if (-not $McpRaw) {
        Write-Log "mcp: 启动后仍不可达（发布与数据回收将失败）"
    } elseif ($McpRaw -match '已登录') {
        Write-Log "mcp: 在线且已登录"
    } else {
        Write-Log "mcp: 在线但未登录（需账号所有者扫码：mcp\xiaohongshu-login.exe）"
    }

    # 每日生产兜底：补建当天两条 goal（常规 + 副线），并返回本段要跑的 goal id 队列
    $Daily = & (Join-Path $Root 'tools\pipeline\ensure-daily-goal.ps1') 2>&1
    Write-Log ("daily-goal: " + (($Daily | Out-String).Trim()))

    if ($Daily -match 'HALT') {
        Write-Log "=== heartbeat end $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') exit=0 reason=halt ==="
        $Mutex.ReleaseMutex()
        exit 0
    }

    # 队列解析：QUEUE reg=<id|-> side=<id|->
    $RegId = ''
    $SideId = ''
    $QueueLine = @($Daily | Where-Object { "$_" -match '^QUEUE ' } | Select-Object -Last 1)
    if ($QueueLine.Count -gt 0) {
        $M = [regex]::Match([string]$QueueLine[0], 'reg=(\S+)\s+side=(\S+)')
        if ($M.Success) {
            $RegId = $M.Groups[1].Value
            $SideId = $M.Groups[2].Value
        }
    }

    # 2026-11-09 用户改定：一次心跳内串行跑两段（常规 → 副线），每段一个独立 CLI 会话 = 一个 goal 边界。
    # 维护段只在第 1 段跑（§9.1 抓取 ≤2 次/天，每天 1 次即够）。
    $Segments = @()
    if ($RegId -and $RegId -ne '-') {
        $Segments += @{ Id = $RegId; Brief = '执行心跳（本段目标：' + $RegId + '）' }
    }
    if ($SideId -and $SideId -ne '-') {
        $Segments += @{ Id = $SideId; Brief = '执行心跳（第 2 段 · 副线。维护段已由第 1 段完成：不要再跑 pull.js / 快照回收 / retro / bump，直接执行本段目标：' + $SideId + '）' }
    }
    if ($Segments.Count -eq 0) {
        $Segments += @{ Id = '-'; Brief = '执行心跳（今日两条 goal 均已完成，只跑维护段，不要新建或发布）' }
    }

    $Code = 0
    $Idx = 0
    foreach ($Seg in $Segments) {
        $Idx++
        if ($Idx -gt 1 -and $Code -ne 0) {
            Write-Log ("segment skip: goal=" + $Seg.Id + " reason=prev-exit=" + $Code)
            break
        }
        Write-Log ("=== segment " + $Idx + "/" + $Segments.Count + " goal=" + $Seg.Id + " start " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + " ===")

        # 不用 `*>>` 重定向：PowerShell 5.1 会把 CLI 写到 stderr 的普通日志包成 NativeCommandError 并中断脚本。
        # 改用 Start-Process 把 stdout/stderr 分别落盘，再合并（JSON 里不留空格，避免被拼参数时拆开）。
        # 简报含空格，Start-Process 的数组参数不做引号包裹，必须自己加引号。
        $OutFile = "$Log.s$Idx.out"
        $ErrFile = "$Log.s$Idx.err"
        $Proc = Start-Process -FilePath 'powershell' `
            -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $CodeBuddy,
                            '-p', '-y', '--model', $Model,
                            '--settings', '{"enableAllProjectMcpServers":true}', ('"' + $Seg.Brief + '"')) `
            -NoNewWindow -PassThru -Wait -RedirectStandardOutput $OutFile -RedirectStandardError $ErrFile
        # 注意：PS5.1 下 WaitForExit()+Refresh() 读不到 ExitCode，必须用 -Wait 等待
        $Code = if ($null -ne $Proc.ExitCode) { $Proc.ExitCode } else { -1 }

        if (Test-Path $OutFile) { Get-Content $OutFile -Encoding UTF8 | Out-File -FilePath $Log -Append -Encoding UTF8 }
        if (Test-Path $ErrFile) { Get-Content $ErrFile -Encoding UTF8 | Out-File -FilePath $Log -Append -Encoding UTF8 }
        Write-Log ("=== segment " + $Idx + " end " + (Get-Date -Format 'yyyy-MM-dd HH:mm:ss') + " exit=" + $Code + " ===")
    }

    Write-Log "=== heartbeat end $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') exit=$Code ==="
    $Mutex.ReleaseMutex()
    exit $Code
}
catch {
    Write-Log "=== heartbeat abort $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') ==="
    Write-Log ($_.Exception.Message + "`n" + $_.ScriptStackTrace)
    $Mutex.ReleaseMutex()
    exit 1
}
