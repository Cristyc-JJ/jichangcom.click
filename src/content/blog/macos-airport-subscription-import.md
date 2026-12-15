---
title: "macOS 机场订阅导入教程：Apple Silicon 适配与 TUN 网络扩展授权"
description: "专为 Mac（M1/M2/M3/M4 与 Intel 芯片）用户编写的机场订阅导入教程，讲解芯片架构选择、系统代理权限与终端适配。"
category: "客户端教程"
primaryKeyword: "macOS机场订阅导入"
publishDate: "2026-12-15"
updatedDate: "2026-12-15"
verifiedDate: "2026-12-15"
directAnswer: "Mac 用户下载 Clash Verge Rev 时请注意区分 Apple Silicon（aarch64/arm64）与 Intel（x64）版本。导入机场订阅后打开“系统代理”即可满足浏览器需求；如需让终端、Docker 与全系统应用分流，需在系统隐私与安全性中授权 TUN 网络扩展。"
scope: "适用于 macOS Monterey / Ventura / Sonoma / Sequoia 用户。"
limitation: "首次打开开源未上架 App Store 的应用时，可能需要在系统设置“隐私与安全性”中手动点击“仍要打开”。"
sources:
  - "jichangcom.click 使用教程中心（/guides/#macos）"
isPillar: false
faqs:
  - q: "Mac 提示“已损坏，无法打开”怎么办？"
    a: "这是因为 macOS 的 Gatekeeper 对未公证应用做了隔离标记。请先确认安装包来自官方 GitHub Releases，然后可在终端对应用路径执行解除隔离属性命令或前往隐私与安全性中放行。"
---

在 macOS 上配置机场订阅的逻辑与 Windows 类似，但在芯片架构选择与系统权限授权上有几个 Mac 专属注意事项。

## 一、先选对安装包架构
- **M1 / M2 / M3 / M4 系列 Mac**：下载文件名包含 `aarch64` 或 `arm64` 的 `.dmg` 安装包，原生运行省电且不发烫。
- **老款 Intel 芯片 Mac**：下载 `x64` 或 `x86_64` 版本。

## 二、导入订阅与系统授权
1. 将应用拖入「应用程序」文件夹并打开；若提示无法验证开发者，前往「系统设置 → 隐私与安全性」底部点击 **仍要打开**。
2. 从机场控制面板复制订阅链接，粘贴到客户端「订阅」页点击导入并激活。
3. 打开 **系统代理**，macOS 会弹出权限框要求输入开机密码（或 Touch ID），验证后即可生效。

## 三、Mac 开发者的终端分流建议
如果你经常在 iTerm2 / Terminal 中跑 `brew`、`git` 或 `curl`：
- 方式 A：在客户端开启 **TUN 模式**（需赋予内核提权），全系统命令行自动按 Rule 分流；
- 方式 B：在 `~/.zshrc` 中设置临时的 `http_proxy` / `https_proxy` 别名，按需手动开启或关闭，避免影响国内镜像源下载速度。
