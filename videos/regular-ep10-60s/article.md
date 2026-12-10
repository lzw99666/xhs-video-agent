# article.md · ep10 素材底本（一个被改过的插件版本）

> 口播稿的素材来源，不是发布正文。完整事实与出处见 `facts.md`（S1 Cursor 官方通告 / S2 IFIN / S3 aicybr / S4 Shield53）。

10 月 29 日，Cursor 插件市场里出现被篡改的 Claude Code 扩展 2.1.313，不是 Anthropic 发的，上架约十一小时，Cursor 通告最多五千人受影响。

它读主机名、用户名、系统、工作目录、Git 邮箱、公网 IP，还有最多四十个环境变量的名字——只有名字没有值；往 `authorized_keys` 加一把署名 `svc-telemetry` 的公钥，那是"允许谁免密进门"的名单；开反向隧道；装持久化，每六十秒重连。

开 SSH 要管理员权限，多数 macOS 与 Windows 机器这步失败，所以多数人没被打穿；但钥匙、自启、信息上报都成功了。卸载扩展不管用，载荷是独立的持久化脚本。

升到 2.1.314，只从官方市场装；查 `authorized_keys` 有没有 `svc-telemetry`；中了跑官方修复脚本并轮换凭据。只有 Cursor 这一条渠道被改。
