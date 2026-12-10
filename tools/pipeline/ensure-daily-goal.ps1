# 每日生产兜底（2026-11-06 上线 / 2026-11-09 改双线）：backlog 没有待办时，自动补建当天两条内容 goal。
#   reg-daily-<day>  · 常规线（line=常规）
#   side-daily-<day> · 副线 Skill 日报（line=专题-skill日报）
# 由 tools\pipeline\heartbeat.ps1 在拉起 CLI 之前调用；同一个心跳内按「常规 → 副线」串行消费，每段一个独立会话。
# 输出（供心跳解析）：
#   CREATED <id>           仅新建时逐条打印
#   QUEUE reg=<id|-> side=<id|->   '-' 表示该线今天已完成/无任务
#   HALT                   熔断（halt=true 或连续 2 条日更 goal 都 blocked）
$ErrorActionPreference = 'Stop'
$Root = 'D:\workbuddy_project\video'
$BacklogPath = Join-Path $Root 'backlog.json'
$Day = Get-Date -Format 'yyyyMMdd'

$Data = (Get-Content -Path $BacklogPath -Raw -Encoding UTF8) | ConvertFrom-Json

# 2026-12-01：HALT 不再静默——落 ALERT 文件 + 追加 log.md，避免像 11-11/11-12 那样空转两天无人发现
function Write-Halt([string]$Reason) {
    $Stamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
    $AlertDir = Join-Path $Root 'cache\heartbeat'
    New-Item -ItemType Directory -Force -Path $AlertDir | Out-Null
    $Msg = "[$Stamp] HALT · $Reason`n处理：检查 backlog.json 的 goals（连续 2 条日更 blocked 会触发熔断），修复后把相关 goal 置 done/dropped，再手动跑一次心跳。"
    [System.IO.File]::WriteAllText((Join-Path $AlertDir 'ALERT.txt'), $Msg, (New-Object System.Text.UTF8Encoding($false)))
    $LogPath = Join-Path $Root 'log.md'
    $Entry = "`n## $Stamp · 心跳 HALT（自动告警）`n`n- 原因：$Reason`n- 处置：见 cache\heartbeat\ALERT.txt`n"
    [System.IO.File]::AppendAllText($LogPath, $Entry, (New-Object System.Text.UTF8Encoding($false)))
    'HALT'
}

if ($Data.halt) { Write-Halt 'backlog.halt = true（人工熔断）'; exit 0 }

# 连续 2 条日更 goal 都 blocked → 停止自动建新 goal（防“失败照发”的队列膨胀，2026-11-06）
$Recent = @($Data.goals | Where-Object { $_.id -like '*-daily-*' } | Sort-Object { $_.started_at } -Descending | Select-Object -First 2)
if ($Recent.Count -eq 2 -and @($Recent | Where-Object { $_.status -eq 'blocked' }).Count -eq 2) {
    Write-Halt ('连续 2 条日更 goal 均为 blocked：' + (($Recent | ForEach-Object { $_.id }) -join ' / '))
    exit 0
}

# 该线今天要跑哪条：待发布（auto） > 待产 > 今天已有（返回 '-'） > 需要新建（返回 $null）
function Resolve-QueueId([string]$Line, [string]$Gid) {
    # 2026-12-04：只认内容生产 goal（type=produce）。snap/retro 等维护项若被误写进 goals，
    # 会把整条线的队列顶掉（12-04 副线因此被 retro-side-daily-20261203 占位，side-daily 当天没建）。
    $Awaiting = @($Data.goals | Where-Object { $_.status -eq 'awaiting_publish' -and $_.publish -eq 'auto' -and $_.line -eq $Line -and $_.type -eq 'produce' } |
        Sort-Object { $_.updated_at } -Descending | Select-Object -First 1)
    if ($Awaiting.Count -gt 0) { return $Awaiting[0].id }
    $Pending = @($Data.goals | Where-Object { $_.status -eq 'pending' -and $_.line -eq $Line -and $_.type -eq 'produce' } |
        Sort-Object { $_.started_at } | Select-Object -First 1)
    if ($Pending.Count -gt 0) { return $Pending[0].id }
    if (@($Data.goals | Where-Object { $_.id -eq $Gid }).Count -gt 0) { return '-' }
    return $null
}

$Now = Get-Date -Format 'yyyy-MM-ddTHH:mm:sszzz'
$RegId = 'reg-daily-' + $Day
$SideId = 'side-daily-' + $Day

$RegSpec = '每日自动队列（心跳兜底生成）：成片 150–180s（口播 500–560 字 / 10–13 拍，按本机配音实测 3.1 字/秒折算），硬上限 180s；3:4 1080×1440，首帧即封面（不单独做封面）。内容写法以 SCRIPT-STYLE.md 四层自检为准（含第四层第 7 条「开场落题」+ 盲读 5 项），不套机械断言。选题自定，避开 log.md 近 10 条与近期已弃主题。开工前写 design-intent.md 三问（目标数字 / 参照哪篇及原因 / 规避哪个具体失误；写不出数字即 blocked）。script 定稿后写 script-selfcheck.md（含 cheat 五维自评）并跑盲读复述。按 WORKFLOW 3.x 全链路；交付前跑 delivery 闸门 + shots-review；validate.ps1 GATE-PASS 后自动发布（publish=auto）：发布后回写 log.md、cheat-publish 登记、派生 snap-<id>-24h 与 retro-<id>（T+3d）。数据回收首选 MCP get_note_stats（tools\pipeline\mcp-stats.ps1 -NoteId <id>），MCP 不可用再退回 data\metrics\latest.json。画面素材按 WORKFLOW §3.1 画面素材硬要求：≥2 张真实图像、其中 ≥1 张主角对象的真实界面截图，来源 URL + 采集日期登记在 outline 素材清单，缺图走「真实截图→OG→官方配图→纯排版」降级链并留痕，禁伪造界面。单日 ≤2 篇；同日前 2 篇可连续发布、第 3 篇起距上篇 ≥5h（2026-11-07 口径）。'

$SideSpec = '每日自动队列（心跳兜底生成 · 副线 Skill 日报）：开工前先读 gh-daily\PLAN.md（分镜 / 标题公式 / 配色 / 合规红线）。跑 `python gh-daily\fetch.py --pool-limit 30 --repos 6` 生成/更新当日选题卡，按需 `python gh-daily\shot.py <repo>` 截仓库页；只允许从当日 candidates 里选，写 selection.md（repo / score / 选它的理由 / 排除了哪些及原因；不得重复 videos\gh-skill-daily 已发过的仓库）。期号按现有 ep 目录顺延，片头保留「Skill 日报 · 第 N 期」。成片 140–170s、3:4 1080×1440、首帧即封面（不单独做封面）。视觉=github-dark（底 #0d1117 / 字 #f0f6fc / 描边 #3d444d，外层 GitHub 仓库窗口：顶栏三圆点 + owner 蓝 #2f81f7 + 橙色 tab 下划线）。8 章结构：hook / what / install / 项目结构树★（top_paths 逐行高亮 + 口播点 3 个目录）/ 技能① / 技能②③ / for-you / verdict。画面素材 ≥3 张真实图片、≥1 张真实仓库页截图（截图失败走 OG 封面，必须在素材清单写降级原因），禁伪造界面。正文不出现 GitHub 链接、只写仓库全名。script 定稿后写 script-selfcheck.md（开场三要素 + 盲读复述 + cheat 五维自评）。跑 check -Gate media + delivery + shots-review，FAIL 即停。validate.ps1 GATE-PASS 后自动发布（publish=auto）：发布后回写 log.md、cheat-publish 登记、派生 snap-<id>-24h 与 retro-<id>（T+3d）。'

# 副线期号顺延：取 videos\gh-skill-daily 下已有 epNN 目录的最大号 +1
$GhRoot = Join-Path $Root 'videos\gh-skill-daily'
$MaxEp = 0
if (Test-Path $GhRoot) {
    foreach ($d in @(Get-ChildItem -LiteralPath $GhRoot -Directory)) {
        if ($d.Name -match '^ep(\d+)') {
            $n = [int]$Matches[1]
            if ($n -gt $MaxEp) { $MaxEp = $n }
        }
    }
}
$Ep = '{0:d2}' -f ($MaxEp + 1)

$Created = @()
$New = @()

$RegQ = Resolve-QueueId '常规' $RegId
if ($null -eq $RegQ) {
    $New += [pscustomobject][ordered]@{
        id          = $RegId
        type        = 'produce'
        title       = '常规 · 每日 2 分钟 AI 主题短片（' + $Day + '，选题自定）'
        line        = '常规'
        publish     = 'auto'
        model       = 'deepseek-v4.1-flash'
        status      = 'pending'
        created_by  = 'trae-heartbeat'
        project_dir = 'videos/regular-daily-' + $Day
        notes       = $RegSpec
        started_at  = $Now
    }
    $Created += $RegId
    $RegQ = $RegId
}

$SideQ = Resolve-QueueId '专题-skill日报' $SideId
if ($null -eq $SideQ) {
    $New += [pscustomobject][ordered]@{
        id          = $SideId
        type        = 'produce'
        title       = '副线 · Skill 日报第 ' + [int]$Ep + ' 期（' + $Day + '，选题自定）'
        line        = '专题-skill日报'
        publish     = 'auto'
        model       = 'deepseek-v4.1-flash'
        status      = 'pending'
        created_by  = 'trae-heartbeat'
        project_dir = 'videos/gh-skill-daily/ep' + $Ep + '-presentation'
        notes       = $SideSpec
        started_at  = $Now
    }
    $Created += $SideId
    $SideQ = $SideId
}

if ($New.Count -gt 0) {
    $Data.goals = @($New) + @($Data.goals)
    $Data.updated_at = $Now
    $Data.updated_by = 'trae-heartbeat'
    $Json = $Data | ConvertTo-Json -Depth 12
    [System.IO.File]::WriteAllText($BacklogPath, $Json, (New-Object System.Text.UTF8Encoding($false)))
    $Created | ForEach-Object { 'CREATED ' + $_ }
}

'QUEUE reg=' + $RegQ + ' side=' + $SideQ
