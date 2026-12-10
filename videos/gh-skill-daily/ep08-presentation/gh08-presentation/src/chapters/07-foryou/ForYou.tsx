import type { ChapterStepProps } from "../../registry/types";
import "./foryou.css";

/** 07 · 谁该装（for-you） */
export default function ForYou(_props: ChapterStepProps) {
  return (
    <div className="stage-3band">
      <div className="band-top">
        <span className="g-kicker">那谁该装</span>
        <span className="g-spacer" />
        <span className="g-mono">该装 / 别装</span>
      </div>

      <div className="band-main">
        <div className="fy-stack">
          <div className="g-verdict-col is-yes fy-panel">
            <h3 className="g-verdict-h">该装</h3>
            <div className="fy-items">
              <div className="g-verdict-item">每周要交一份汇报的人</div>
              <div className="g-verdict-item">学生 · 组会 / 答辩 / 课程展示</div>
              <div className="g-verdict-item">产品 · 方案评审 / 路演</div>
              <div className="g-verdict-item">运营 · 周报 / 复盘 / 数据汇报</div>
            </div>
            <div className="fy-tail">
              只要你能接受「一个文件、双击就放」
            </div>
          </div>

          <div className="g-verdict-col is-no fy-panel">
            <h3 className="g-verdict-h">别装</h3>
            <div className="fy-items">
              <div className="g-verdict-item">必须套公司模板的 · 版式是规定动作</div>
              <div className="g-verdict-item">要几个人同时改一个文件的</div>
            </div>
            <div className="fy-tail">
              它给的是单个 HTML，改字得改代码
            </div>
          </div>
        </div>
      </div>

      <div className="band-foot">
        <p className="g-foot-note">
          <strong>单文件 HTML</strong> · 好处是发一个文件就能放 · 代价是不能多人协作
        </p>
      </div>
    </div>
  );
}
