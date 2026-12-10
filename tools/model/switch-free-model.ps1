<#
switch-free-model.ps1
两种用法：

A) 无 -Stage（旧行为）：检测 CLI 当前模型是否可用（非 429）；可用则保留，
   不可用则扫描缓存目录里的免费模型（credits x0.00），切换到第一个真能应答的。

B) 带 -Stage mechanical|writing|vision（2026-10-17 新增，见 WORKFLOW.md 9.2）：
   按"工序 → 模型"路由表解析"对应模型"，逐档验证可用性，不可用自动降级到免费池：
     mechanical  维护段 / 发布登记 / 机械步骤  -> 免费池 (x0.00)
     writing     文稿 / 口播 / 预测 / 复盘      -> deepseek-v4.1-flash (x0.11)
     vision      章节视觉代码 / 图形 / 封面     -> glm-5.3-flash (x0.06)
   加 -ResolveOnly 时只打印 `MODEL=<id>`（供拉起方拼 `codebuddy -p -y ... --model <id>`），
   不改动 CLI 默认模型；不加则把 CLI 默认模型切到解析结果。

Usage (from Trae or any PowerShell):
  powershell -NoProfile -ExecutionPolicy Bypass -File D:\workbuddy_project\video\tools\model\switch-free-model.ps1
  ... -Force                          : 即便当前模型可用也重新挑（仅 A 模式）
  ... -Stage vision -ResolveOnly      : 只解析并打印该工序应使用的模型 id
Exit codes: 0 = 已确定/已切换可用模型；2 = 该工序全部候选都不可用。
#>
param(
  [ValidateSet('', 'mechanical', 'writing', 'vision')][string]$Stage = '',
  [switch]$ResolveOnly,
  [switch]$Force
)

$ErrorActionPreference = 'Continue'
[Console]::OutputEncoding = [Text.Encoding]::UTF8

# --- config dir: prefer env var, then D drive, then default ---
if (-not $env:CODEBUDDY_CONFIG_DIR -and (Test-Path 'D:\codebuddy-config')) {
  $env:CODEBUDDY_CONFIG_DIR = 'D:\codebuddy-config'
}
$cfg = if ($env:CODEBUDDY_CONFIG_DIR) { $env:CODEBUDDY_CONFIG_DIR } else { Join-Path $env:USERPROFILE '.codebuddy' }

# --- 1. locate the model catalog cached by the CLI ---
$catalogFile = Get-ChildItem (Join-Path $cfg 'local_storage') -Filter '*.info' -ErrorAction SilentlyContinue |
  Where-Object { $_.Length -gt 2000 } |
  Where-Object { try { [IO.File]::ReadAllText($_.FullName, [Text.Encoding]::UTF8) -match '"credits"' } catch { $false } } |
  Select-Object -First 1
if (-not $catalogFile) {
  Write-Output 'ERROR: model catalog cache not found. Run `codebuddy` once to populate it.'
  exit 2
}

$raw  = [IO.File]::ReadAllText($catalogFile.FullName, [Text.Encoding]::UTF8)
$obj  = $raw | ConvertFrom-Json
$data = $obj[0].data
$allowed = @($data.agents[0].models)

# --- 2. free models (credits x0.00), in CLI allowlist order ---
$freeIds = @()
foreach ($id in $allowed) {
  $m = $data.models | Where-Object { $_.id -eq $id } | Select-Object -First 1
  if ($m -and $m.credits -match 'x0\.00') { $freeIds += $id }
}
if ($freeIds.Count -eq 0) { Write-Output 'ERROR: no free model in catalog.'; exit 2 }
Write-Output ("Free models : " + ($freeIds -join ', '))

# --- 2b. -Stage：按 WORKFLOW.md 9.2 工序路由表解析候选链（工序首选 + 免费池兜底） ---
$routeChain = @()
if ($Stage) {
  $preferred = @()
  switch ($Stage) {
    'writing' { $preferred = @('deepseek-v4.1-flash') }
    'vision'  { $preferred = @('glm-5.3-flash') }
  }                                                # mechanical 本就用免费池，preferred 留空
  foreach ($id in (@($preferred) + @($freeIds))) {
    if (($allowed -contains $id) -and ($routeChain -notcontains $id)) { $routeChain += $id }
  }
  Write-Output ("Stage       : " + $Stage + " -> " + ($routeChain -join ' > '))
}

# --- helpers ---
function Test-Model([string]$id) {
  $out = (& codebuddy -p -y "Reply with exactly: OK" --model $id 2>&1) | Out-String
  if ($out -match '429') {
    $line = ($out -split "`r?`n" | Where-Object { $_ -match '429' } | Select-Object -First 1)
    return @{ ok = $false; reason = $line.Trim() }
  }
  if ($out -match 'OK') { return @{ ok = $true; reason = '' } }
  return @{ ok = $false; reason = ('unexpected output: ' + $out.Trim()) }
}

# --- 2c. -Stage 模式：按工序链解析并返回（不进入"保留当前模型"逻辑） ---
if ($Stage) {
  foreach ($id in $routeChain) {
    Write-Output ("Testing(" + $Stage + ") " + $id + " ...")
    $r = Test-Model $id
    if ($r.ok) {
      if ($ResolveOnly) { Write-Output ("MODEL=" + $id); exit 0 }
      & codebuddy config set model $id 2>&1 | Out-Null
      Write-Output ("SWITCHED -> " + $id + " (stage=" + $Stage + ")")
      exit 0
    }
    Write-Output ("  unavailable: " + $r.reason)
  }
  Write-Output ("RESULT: no usable model for stage " + $Stage)
  exit 2
}

# --- 3. current model; keep it if it works ---
$curLines = ((& codebuddy config get model 2>&1) | Out-String) -split "`r?`n" | ForEach-Object { $_.Trim() } | Where-Object { $_ }
$cur = $curLines | Where-Object { $allowed -contains $_ } | Select-Object -First 1
if (-not $cur) { $cur = $curLines | Select-Object -First 1 }
Write-Output ("Current     : " + $cur)

if (-not $Force -and $cur -and ($allowed -contains $cur)) {
  $r = Test-Model $cur
  if ($r.ok) { Write-Output ("KEEP " + $cur + " (working)"); exit 0 }
  Write-Output ("UNAVAILABLE : " + $r.reason)
}

# --- 4. try free models, switch to first that works ---
foreach ($id in $freeIds) {
  if (-not $Force -and $id -eq $cur) { continue }   # already known dead in non-Force mode
  Write-Output ("Testing " + $id + " ...")
  $r = Test-Model $id
  if ($r.ok) {
    & codebuddy config set model $id 2>&1 | Out-Null
    Write-Output ("SWITCHED -> " + $id)
    exit 0
  }
  Write-Output ("  unavailable: " + $r.reason)
}

Write-Output 'RESULT: all free models unavailable. Wait for the reset time shown above, or pick a paid model manually: codebuddy config set model <id>'
exit 2
