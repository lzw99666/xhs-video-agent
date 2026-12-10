#!/usr/bin/env bash
# 补完 scaffold.sh 在 `npm install tsx` 失败后中断的剩余步骤
# compare 项目专用：主题 swiss-ikb，比例 3:4（1080×1440）
set -euo pipefail

SKILL_DIR="/d/workbuddy_project/video/skills/web-video-presentation"
TEMPLATES="$SKILL_DIR/templates"
THEME="swiss-ikb"
THEME_TOKENS="$SKILL_DIR/themes/$THEME/tokens.css"
PROJ="/d/workbuddy_project/video/videos/personal-agent-compare/presentation"

cd "$PROJ"

echo "▸ 清理 Vite 默认 boilerplate"
rm -f src/App.tsx src/App.css src/main.tsx src/index.css \
      src/assets/react.svg public/vite.svg README.md
rmdir src/assets 2>/dev/null || true

echo "▸ 建目录"
mkdir -p src/styles src/hooks src/components src/registry \
         src/chapters/01-example public scripts/tts-providers

echo "▸ 拷模板"
cp "$TEMPLATES/vite.config.ts" .
cp "$TEMPLATES/index.html" .
cp "$TEMPLATES/src/main.tsx" src/main.tsx
cp "$TEMPLATES/src/App.tsx"  src/App.tsx
cp "$TEMPLATES/src/stage.config.ts" src/stage.config.ts

cp "$THEME_TOKENS"                          src/styles/tokens.css
cp "$TEMPLATES/src/styles/base.css"         src/styles/base.css
cp "$TEMPLATES/src/styles/animations.css"   src/styles/animations.css
cp "$TEMPLATES/src/styles/fonts.css"        src/styles/fonts.css

cp "$TEMPLATES/src/hooks/useStageScale.ts"  src/hooks/useStageScale.ts
cp "$TEMPLATES/src/hooks/useStepper.ts"     src/hooks/useStepper.ts
cp "$TEMPLATES/src/hooks/useAudioPlayer.ts" src/hooks/useAudioPlayer.ts
cp "$TEMPLATES/src/hooks/useAutoMode.ts"    src/hooks/useAutoMode.ts

cp "$TEMPLATES/src/components/Stage.tsx"         src/components/Stage.tsx
cp "$TEMPLATES/src/components/MaskReveal.tsx"    src/components/MaskReveal.tsx
cp "$TEMPLATES/src/components/ProgressBar.tsx"   src/components/ProgressBar.tsx
cp "$TEMPLATES/src/components/ProgressBar.css"   src/components/ProgressBar.css
cp "$TEMPLATES/src/components/AutoStartGate.tsx" src/components/AutoStartGate.tsx
cp "$TEMPLATES/src/components/AutoStartGate.css" src/components/AutoStartGate.css
cp "$TEMPLATES/src/components/AutoToggle.tsx"    src/components/AutoToggle.tsx
cp "$TEMPLATES/src/components/AutoToggle.css"    src/components/AutoToggle.css

cp "$TEMPLATES/src/registry/types.ts"    src/registry/types.ts
cp "$TEMPLATES/src/registry/chapters.ts" src/registry/chapters.ts

cp "$TEMPLATES/src/chapters/01-example/Example.tsx"   src/chapters/01-example/Example.tsx
cp "$TEMPLATES/src/chapters/01-example/Example.css"   src/chapters/01-example/Example.css
cp "$TEMPLATES/src/chapters/01-example/narrations.ts" src/chapters/01-example/narrations.ts

cp "$TEMPLATES/scripts/extract-narrations.ts" scripts/extract-narrations.ts
cp "$TEMPLATES/scripts/synthesize-audio.sh"   scripts/synthesize-audio.sh
chmod +x scripts/synthesize-audio.sh
cp "$TEMPLATES/scripts/tts-providers/README.md"  scripts/tts-providers/README.md
cp "$TEMPLATES/scripts/tts-providers/minimax.sh" scripts/tts-providers/minimax.sh
cp "$TEMPLATES/scripts/tts-providers/openai.sh"  scripts/tts-providers/openai.sh

echo "▸ 应用舞台尺寸 1080×1440 (3:4)"
node -e '
  const fs = require("fs");
  const f = "src/stage.config.ts";
  let s = fs.readFileSync(f, "utf8");
  s = s.replace(/export const STAGE_W = [0-9]+;/, "export const STAGE_W = 1080;");
  s = s.replace(/export const STAGE_H = [0-9]+;/, "export const STAGE_H = 1440;");
  fs.writeFileSync(f, s);
'

echo "▸ 接 npm scripts"
node -e '
const fs = require("fs");
const p = JSON.parse(fs.readFileSync("package.json", "utf8"));
p.scripts = Object.assign({}, p.scripts, {
  "extract-narrations": "tsx scripts/extract-narrations.ts",
  "synthesize-audio":   "bash scripts/synthesize-audio.sh",
});
fs.writeFileSync("package.json", JSON.stringify(p, null, 2) + "\n");
'

echo "$THEME" > .theme

echo "▸ typecheck"
npx tsc --noEmit && echo "✓ typecheck 通过" || { echo "✗ typecheck 失败"; exit 1; }

echo "✓ 脚手架补完，主题=$THEME，比例 3:4"
