import { BarChart, DocStack, ListStack } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../d06.css";

/**
 * 02 · 第一层：词（6 步）
 * 3 给判据来源与三层结构 / 4 交代清单的边界 / 5 delve 25 倍
 * 6 一簇词 / 7 词性变了 / 8 中文对应词
 */
export default function Words({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">维基百科 · 编辑们抓机器稿用的清单</div>
          <h1 className="d06-h1">
            痕迹分<em>三层</em>
          </h1>
        </div>
        <div className="band-main">
          <div className="viz-fill">
            <ListStack
              items={[
                { label: "第一层 · 词", value: "选哪个词" },
                { label: "第二层 · 句子", value: "怎么排" },
                { label: "第三层 · 事", value: "写没写人" },
              ]}
              activeIndex={0}
            />
          </div>
        </div>
        <div className="band-foot d06-foot">
          <span>第一层就是词，但另外两层才是硬骨头</span>
          <span className="d06-src">S1 Wikipedia</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">清单自己写明的边界</div>
          <h1 className="d06-h1 sm">
            观察，<em>不是规则</em>
          </h1>
        </div>
        <div className="band-main two">
          <div className="viz-fill">
            <DocStack label="observations, not rules" />
          </div>
          <div className="d06-stack" style={{ alignSelf: "center", height: "auto" }}>
            <div className="d06-chip accent">含这些特征的，不一定就是 AI 写的</div>
            <div className="d06-note">
              <div className="b">
                它是编辑们的经验清单，不是判定器。所以下面每一层，都当成「可疑信号」看。
              </div>
            </div>
          </div>
        </div>
        <div className="band-foot d06-foot">
          <span>先把尺度说清楚，免得变成贴标签</span>
          <span className="d06-src">S1 原文</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">英文里最扎眼的一个词</div>
          <h1 className="d06-h1">
            delve · <em>钻研</em>
          </h1>
        </div>
        <div className="band-main">
          <div className="viz-fill">
            <BarChart
              bars={[
                { label: "按往年趋势该有的", value: 1 },
                { label: "2024 年实际", value: 25 },
              ]}
              activeIndex={1}
            />
          </div>
          <div className="d06-big">
            25<small>×</small>
          </div>
        </div>
        <div className="band-foot d06-foot">
          <span>1510 万篇论文摘要里数出来的</span>
          <span className="d06-src">S2 Kobak et al.</span>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">不是单个词运气不好</div>
          <h1 className="d06-h1 sm">
            是一簇词<em>一起冒头</em>
          </h1>
        </div>
        <div className="band-main">
          <div className="viz-fill">
            <BarChart
              bars={[
                { label: "delve", value: 25 },
                { label: "showcasing", value: 9.2 },
                { label: "underscores", value: 9.1 },
              ]}
              activeIndex={2}
            />
          </div>
        </div>
        <div className="band-foot d06-foot">
          <span>同一批语料、同一套算法算出的超额倍数</span>
          <span className="d06-src">S2</span>
        </div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="d06-scene stage-3band">
        <div className="band-top">
          <div className="d06-kick">更值得看的是词性</div>
          <h1 className="d06-h1 sm">
            变的是<em>腔调</em>，不是内容
          </h1>
        </div>
        <div className="band-main">
          <div className="viz-fill" style={{ height: "86%" }}>
            <BarChart
              bars={[
                { label: "以往 · 名词占比", value: 79.2 },
                { label: "2024 · 动词占比", value: 66 },
              ]}
              activeIndex={1}
            />
          </div>
          <div className="d06-mark">名词退到少数，形容词 14% 补上来</div>
        </div>
        <div className="band-foot d06-foot">
          <span>多出来的词换了词性：从"说什么"变成"怎么说"</span>
          <span className="d06-src">S2</span>
        </div>
      </div>
    );
  }

  return (
    <div className="d06-scene stage-3band">
      <div className="band-top">
        <div className="d06-kick">中文的对应词</div>
        <h1 className="d06-h1 sm">
          单看都没毛病，<em>扎堆</em>才露馅
        </h1>
      </div>
      <div className="band-main">
        <div className="viz-fill">
          <ListStack
            items={[
              { label: "深入探讨", value: "没人日常这么说" },
              { label: "赋能", value: "词没错，位置错" },
              { label: "值得注意的是", value: "一句里出现两次" },
            ]}
            activeIndex={2}
          />
        </div>
      </div>
      <div className="band-foot d06-foot">
        <span>中文社区对照整理，非统计结论</span>
        <span className="d06-src">S4</span>
      </div>
    </div>
  );
}
