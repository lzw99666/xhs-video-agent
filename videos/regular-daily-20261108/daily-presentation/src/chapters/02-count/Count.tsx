import { DocStack, ListStack } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "../d08.css";

/**
 * 02 · 一块一块数给你看（4 步）
 * step 0 = token 是什么
 * step 1 = 切多大：14 像素 → 576 块（LLaVA 基线）
 * step 2 = 算账用粗档：784 像素/块 + 两个官方实测
 * step 3 = 2645 块 = 三到五页 A4
 */
export default function Count({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d08-scene stage-3band">
        <div className="band-top">
          <div className="d08-kick">占的是什么</div>
          <h2 className="d08-h2">
            它只认一个<em>最小单位</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="viz-fill" style={{ height: "96%", width: "86%", margin: "0 auto" }}>
            <ListStack
              items={[
                { label: "一个词", value: "1 token" },
                { label: "一个标点", value: "1 token" },
                { label: "图片里的一小块", value: "1 token" },
              ]}
              activeIndex={2}
            />
          </div>
        </div>

        <div className="band-foot d08-foot">
          <span>这一块，叫 token</span>
          <span className="d08-src">定义层</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="d08-scene stage-3band">
        <div className="band-top">
          <div className="d08-kick">切多大</div>
          <h2 className="d08-h2">
            336×336 → <em>576 块</em>
          </h2>
        </div>

        <div className="band-main">
          <div style={{ display: "grid", gridTemplateColumns: "470px 1fr", gap: 24, width: "100%", height: "100%", alignItems: "center", justifyItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
              <div className="d08-cells" style={{ width: 440, height: 440 }}>
                {Array.from({ length: 576 }).map((_, i) => (
                  <span key={i} className="d08-cell on" />
                ))}
              </div>
              <p className="d08-note" style={{ margin: 0 }}>
                24 列 × 24 行 = 576 块
              </p>
            </div>
            <div className="viz-fill" style={{ minWidth: 0, width: "100%", height: "92%" }}>
              <ShotFrame
                src="/assets/arxiv-qwen25vl.png"
                url="arxiv.org/abs/2502.13923"
              />
            </div>
          </div>
        </div>

        <div className="band-foot d08-foot">
          <span>14 像素见方 = 576 块；28 像素一块 = 784 像素</span>
          <span className="d08-src">S4 · arXiv:2502.13923</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="d08-scene stage-3band">
        <div className="band-top">
          <div className="d08-kick">算账用粗那档</div>
          <h2 className="d08-h2">
            784 个像素，换 <em>一块</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="d08-figure" style={{ height: "100%" }}>
            <div className="viz-fill" style={{ flex: "1 1 50%", minHeight: 0 }}>
              <ListStack
                items={[
                  { label: "车票 689×487", value: "427 块" },
                  { label: "论文页 1500×1734", value: "3350 块" },
                ]}
                activeIndex={-1}
              />
            </div>
            <div className="viz-fill" style={{ flex: "1 1 40%", minHeight: 0 }}>
              <ShotFrame
                src="/assets/aliyun-image-tokens.png"
                url="help.aliyun.com/zh/model-studio/qwen-vl-ocr"
              >
                <div className="d08-tag">官方响应里的 image_tokens</div>
              </ShotFrame>
            </div>
          </div>
        </div>

        <div className="band-foot d08-foot">
          <span>你的 1080×1920 ÷ 784 = 2645 块</span>
          <span className="d08-src">S1 · 阿里云百炼官方文档</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d08-scene stage-3band">
      <div className="band-top">
        <div className="d08-kick">2645 块是什么概念</div>
        <h2 className="d08-h2">
          等于<em>三到五页</em> A4
        </h2>
      </div>

      <div className="band-main">
        <div className="d08-figure" style={{ height: "100%" }}>
          <div style={{ flex: "1 1 58%", minHeight: 0, display: "flex" }}>
            <DocStack label="三到五页 A4" style={{ width: "100%", height: "100%" }} />
          </div>
          <div style={{ textAlign: "center" }}>
            <div className="d08-big">
              2,645 <em>块</em>
            </div>
            <p className="d08-note" style={{ marginTop: 10 }}>
              连发五张 → 一万三千 token
            </p>
          </div>
        </div>
      </div>

      <div className="band-foot d08-foot">
        <span>一页 A4 大约五百到八百字中文</span>
        <span className="d08-src">折算</span>
      </div>
    </div>
  );
}
