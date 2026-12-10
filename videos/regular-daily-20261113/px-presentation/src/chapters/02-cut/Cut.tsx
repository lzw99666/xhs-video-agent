import { ListStack } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "./cut.css";

/** 瓦片示意：1000 的图被 512 的方块切成 2×2，每块 170 */
function TileGrid() {
  return (
    <svg className="viz cut-tiles" viewBox="0 0 420 460" preserveAspectRatio="xMidYMid meet">
      <rect x="10" y="10" width="400" height="400" rx="10" fill="var(--surface-3)" stroke="var(--rule)" strokeWidth="3" />
      <line className="viz-draw" x1="210" y1="10" x2="210" y2="410" stroke="var(--accent)" strokeWidth="6" />
      <line className="viz-draw" x1="10" y1="210" x2="410" y2="210" stroke="var(--accent)" strokeWidth="6" />
      {[
        [110, 120],
        [310, 120],
        [110, 320],
        [310, 320],
      ].map(([x, y], i) => (
        <text key={i} x={x} y={y} textAnchor="middle" fontSize="52" fill="var(--text-2)" fontFamily="var(--font-mono)">
          170
        </text>
      ))}
      <text x="210" y="450" textAnchor="middle" fontSize="28" fill="var(--text-mute)">
        每块 512 × 512
      </text>
    </svg>
  );
}

export default function Cut({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cut stage-3band">
        <div className="band-top cut-top">
          <div className="cut-kick">切法 ①</div>
          <h2 className="cut-h2">
            GPT：把图<em>切成方块</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <div className="cut-split">
              <TileGrid />
              <ListStack
                items={[
                  { label: "每块 512 × 512", value: "170" },
                  { label: "每张固定开销", value: "85" },
                  { label: "4 块合计", value: "765" },
                ]}
                activeIndex={2}
              />
            </div>
          </div>
        </div>

        <div className="band-foot cut-foot">
          <span>85 + 4 × 170 = 765</span>
          <span className="cut-src">OpenAI 视觉计费规则</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="cut stage-3band">
        <div className="band-top cut-top">
          <div className="cut-kick">切法 ②</div>
          <h2 className="cut-h2">
            Claude：按<em>面积</em>称重
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill">
            <div className="cut-duo">
              <div className="cut-framebox cut-framebox--wide">
                <ShotFrame
                  src={`${import.meta.env.BASE_URL}assets/hm-claude.png`}
                  url="howmanytokens.io/how-many-tokens-in-an-image"
                  alt="公开技术页原文：Claude 按 (width × height) / 750 折算 token"
                />
              </div>
              <div className="cut-num-col">
                <div className="cut-hero">1334</div>
                <div className="cut-formula">
                  <span>1000 × 1000</span>
                  <span className="cut-op">÷ 750</span>
                </div>
                <div className="cut-note">不数块，称面积</div>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot cut-foot">
          <span>每 750 平方像素 = 1 个 token</span>
          <span className="cut-src">howmanytokens.io · 11-13 截</span>
        </div>
      </div>
    );
  }

  return (
    <div className="cut stage-3band">
      <div className="band-top cut-top">
        <div className="cut-kick">切法 ③</div>
        <h2 className="cut-h2">
          千问：一格 <em>32 × 32</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="viz-fill">
          <div className="cut-duo">
            <div className="cut-framebox cut-framebox--tall">
              <ShotFrame
                src={`${import.meta.env.BASE_URL}assets/ali-formula.png`}
                url="alibabacloud.com/help/zh/model-studio"
                alt="阿里云百炼官方文档：图像 Token = h_bar * w_bar / token_pixels + 2，每 Token 对应 32×32 像素"
              />
            </div>
            <div className="cut-num-col">
              <div className="cut-hero">963</div>
              <div className="cut-formula">
                <span>992 × 992</span>
                <span className="cut-op">÷ 1024 + 2</span>
              </div>
              <div className="cut-note">宽高先取整到 32 的倍数</div>
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot cut-foot">
        <span>每格 32 × 32 像素</span>
        <span className="cut-src">阿里云百炼 · 11-13 截</span>
      </div>
    </div>
  );
}
