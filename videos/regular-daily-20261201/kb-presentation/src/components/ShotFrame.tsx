import type { CSSProperties, ReactNode } from "react";
import "./ShotFrame.css";

/**
 * 真实截图窗：自绘浏览器 chrome + <img>，用于承载本片采集的官方页面截图。
 * 只做外框，不伪造界面内容 —— 图里的一切都是 2026-11-09 实际截下来的页面。
 */
export function ShotFrame({
  src,
  url,
  alt = "",
  className = "",
  style,
  objectPosition = "top center",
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
    <div className={`sf-frame ${className}`.trim()} style={style}>
      <div className="sf-bar">
        <span className="sf-dot" />
        <span className="sf-dot" />
        <span className="sf-dot" />
        <span className="sf-url">{url}</span>
      </div>
      <div className="sf-body">
        <img src={src} alt={alt} style={{ objectPosition }} />
        {children}
      </div>
    </div>
  );
}
