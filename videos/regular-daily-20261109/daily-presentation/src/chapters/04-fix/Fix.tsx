import { ListStack, Terminal } from "../../components/viz";
import { ShotFrame } from "../../components/ShotFrame";
import type { ChapterStepProps } from "../../registry/types";
import "./fix.css";

/**
 * 04 · 三个动作，把「算」拿出去（4 步）
 * step 0 = 动作一：让它写代码算（终端 + 真实仓库页）
 * step 1 = 同一个模型平均高 12%（论文摘要页）
 * step 2 = 动作二：先列算式，再给答案
 * step 3 = 动作三：大数交给计算器
 */
export default function Fix({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="f9 stage-3band">
        <div className="band-top f9-top">
          <div className="f9-kick">三个动作 · 第一个最省事</div>
          <h2 className="f9-h2">
            让它<em>写代码</em>算
          </h2>
        </div>

        <div className="band-main">
          <div className="f9-lay">
            <div className="f9-term">
              <Terminal
                title="python · 让它算给你看"
                lines={["$ python calc.py", "total = 3 * 400 * 1.06", "→ 1272.0"]}
              />
            </div>
            <div className="f9-shot">
              <ShotFrame
                src="/assets/gh-pot-crop.png"
                url="github.com/wenhuchen/Program-of-Thoughts"
                alt="Program of Thoughts 仓库页（2026-11-09 自截）"
              />
            </div>
          </div>
        </div>

        <div className="band-foot f9-foot">
          <span>算的那一步不归它 —— 它只负责把中文翻成算式</span>
          <span className="f9-src">2026-11-09 自截 · GitHub</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="f9 stage-3band">
        <div className="band-top f9-top">
          <div className="f9-kick">同一个模型，只换了做法</div>
          <h2 className="f9-h2">
            平均高了 <em>12%</em>
          </h2>
        </div>

        <div className="band-main">
          <div className="f9-lay">
            <div className="f9-shot">
              <ShotFrame
                src="/assets/arxiv-pot-crop.png"
                url="arxiv.org/abs/2211.12588"
                alt="Program of Thoughts 论文摘要页（2026-11-09 自截）"
              />
            </div>
            <div className="f9-facts">
              <div className="f9-fact">
                <span className="f9-fact-k">八套题库</span>
                <span className="f9-fact-v">数学五套 + 财务三套</span>
              </div>
              <div className="f9-fact">
                <span className="f9-fact-k">谁在算</span>
                <span className="f9-fact-v">外部机器，不是模型</span>
              </div>
              <div className="f9-fact">
                <span className="f9-fact-k">它干什么</span>
                <span className="f9-fact-v">只负责把中文翻成算式</span>
              </div>
            </div>
          </div>
        </div>

        <div className="band-foot f9-foot">
          <span>把计算交给外部机器执行，推理仍归模型</span>
          <span className="f9-src">arXiv:2211.12588 · PoT</span>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="f9 stage-3band">
        <div className="band-top f9-top">
          <div className="f9-kick">第二个动作</div>
          <h2 className="f9-h2">
            先列<em>算式</em>，再给答案
          </h2>
        </div>

        <div className="band-main">
          <div className="f9-paper">
            <div className="f9-line">
              <span className="f9-no">1</span>
              <code>单价 400 × 3 件 = 1200</code>
            </div>
            <div className="f9-line is-bad">
              <span className="f9-no">2</span>
              <code>1200 × 6% = 78.4</code>
              <span className="f9-bad">这一行错了</span>
            </div>
            <div className="f9-line">
              <span className="f9-no">3</span>
              <code>1200 + 72 = 1272</code>
            </div>
          </div>
        </div>

        <div className="band-foot f9-foot">
          <span>你核算式那三行，比核最后那个数字快得多</span>
          <span className="f9-src">错在哪一行，一眼看得见</span>
        </div>
      </div>
    );
  }

  return (
    <div className="f9 stage-3band">
      <div className="band-top f9-top">
        <div className="f9-kick">第三个动作</div>
        <h2 className="f9-h2">
          大数交给<em>计算器</em>
        </h2>
      </div>

      <div className="band-main">
        <div className="f9-stack">
          <ListStack
            items={[
              { label: "金额：报价、报销、提成", value: "计算器" },
              { label: "税：含税、不含税、税率", value: "计算器" },
              { label: "库存：件数 × 单价 × 折扣", value: "计算器" },
            ]}
            activeIndex={2}
          />
        </div>
      </div>

      <div className="band-foot f9-foot">
        <span>它的活儿是听懂你要什么，不是替你把乘除做完 —— 它翻得比算得准</span>
        <span className="f9-src">全片落点</span>
      </div>
    </div>
  );
}
