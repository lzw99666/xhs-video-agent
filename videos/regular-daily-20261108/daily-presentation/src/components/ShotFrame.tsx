import type { CSSProperties, ReactNode } from "react";
import "../chapters/d08.css";

/**
 * 真实截图窗：自绘浏览器 chrome + <img>，用于承载本片采集的官方页面截图。
 * 只做外框，不伪造界面内容 —— 图里的一切都是 2026-11-08 实际截下来的页面。
 */
export function ShotFrame({
  src,
  url,
  alt = "",
  className = "",
  style,
  objectPosition = "top left",
  children,
}: {
  src: string;
  url: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  objectPosition?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`d08-shot ${className}`.trim()} style={style}>
      <div className="d08-shot-bar">
        <span className="d08-dot" />
        <span className="d08-dot" />
        <span className="d08-dot" />
        <span className="d08-url">{url}</span>
      </div>
      <div className="d08-shot-body">
        <img src={src} alt={alt} style={{ objectPosition }} />
        {children}
      </div>
    </div>
  );
}
