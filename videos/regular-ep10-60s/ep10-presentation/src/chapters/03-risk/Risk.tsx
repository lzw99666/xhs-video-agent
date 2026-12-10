import { ListStack, PipelineFlow } from "../../components/viz";
import type { ChapterStepProps } from "../../registry/types";
import "../x10.css";

/**
 * 03 · 为什么卸了也不干净（2 步）
 * step 0 = 好消息：三段链路里后两段断了（开 SSH 要管理员权限）
 * step 1 = 坏消息：断的是链路，不是痕迹——钥匙 / 自启 / 上报都留下了，卸载删不掉
 */
export default function Risk({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="x10-scene stage-3band">
        <div className="band-top">
          <div className="x10-kick">好消息</div>
          <h1 className="x10-h1">
            多数机器，<em>卡在这一步</em>
          </h1>
        </div>

        <div className="band-main viz-fill">
          <PipelineFlow
            activeIndex={0}
            steps={["往名单里加钥匙 ✓", "开启 SSH 服务 ×", "建立隧道 ×"]}
          />
        </div>

        <div className="band-foot">
          <span>开 SSH 要管理员权限，扩展没有</span>
          <span className="x10-src">S1 通告 · 原文 this step would fail</span>
        </div>
      </div>
    );
  }

  return (
    <div className="x10-scene stage-3band">
      <div className="band-top">
        <div className="x10-kick">坏消息</div>
        <h1 className="x10-h1">
          失败，<em>不等于干净</em>
        </h1>
      </div>

      <div className="band-main viz-fill">
        <ListStack
          activeIndex={0}
          items={[
            { label: "卸载扩展", value: "删不掉" },
            { label: "那把公钥", value: "仍在" },
            { label: "开机自启", value: "仍在" },
            { label: "主机信息", value: "已上报" },
          ]}
        />
      </div>

      <div className="band-foot">
        <span>Cursor 原文：卸载扩展可能不够</span>
        <span className="x10-src">S1 通告 · §What you should do</span>
      </div>
    </div>
  );
}
